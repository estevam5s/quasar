/**
 * Otimizador de Código Quasar
 * Sistema automático de otimização de código
 */

const { TokenType } = require('../lexer/tokens');
const Lexer = require('../lexer/lexer');
const Parser = require('../parser/parser');

class QuasarCodeOptimizer {
    constructor(options = {}) {
        this.options = {
            removeDeadCode: true,
            optimizeConstants: true,
            inlineSimpleFunctions: false, // Experimental
            optimizeLoops: true,
            mergeStringConcatenations: true,
            removeRedundantConditions: true,
            optimizeVariableDeclarations: true,
            level: 'safe', // 'safe', 'aggressive'
            preserveComments: true,
            ...options
        };
        
        this.optimizations = [];
        this.constants = new Map();
        this.removedNodes = [];
    }

    /**
     * Otimiza código Quasar
     */
    optimize(code, filePath = 'input') {
        this.reset();
        this.filePath = filePath;

        try {
            const lexer = new Lexer(code);
            const tokens = lexer.scanTokens();
            
            const parser = new Parser(tokens);
            const ast = parser.parse();
            
            // Aplicar otimizações
            const optimizedAst = this.applyOptimizations(ast);
            
            // Gerar código otimizado
            const optimizedCode = this.generateCode(optimizedAst);
            
            return {
                originalCode: code,
                optimizedCode,
                optimizations: this.optimizations,
                stats: this.generateStats(code, optimizedCode),
                ast: optimizedAst
            };
            
        } catch (error) {
            return {
                originalCode: code,
                optimizedCode: code,
                error: error.message,
                optimizations: [],
                stats: { error: true }
            };
        }
    }

    /**
     * Reinicia estado do otimizador
     */
    reset() {
        this.optimizations = [];
        this.constants.clear();
        this.removedNodes = [];
    }

    /**
     * Aplica todas as otimizações
     */
    applyOptimizations(ast) {
        if (!ast || !ast.statements) return ast;

        let optimizedAst = { ...ast };
        
        // Passo 1: Análise de constantes
        if (this.options.optimizeConstants) {
            this.analyzeConstants(optimizedAst);
        }
        
        // Passo 2: Otimizações de statements
        optimizedAst.statements = this.optimizeStatements(optimizedAst.statements);
        
        // Passo 3: Otimizações específicas
        if (this.options.removeDeadCode) {
            optimizedAst = this.removeDeadCode(optimizedAst);
        }
        
        if (this.options.optimizeLoops) {
            optimizedAst = this.optimizeLoops(optimizedAst);
        }
        
        if (this.options.mergeStringConcatenations) {
            optimizedAst = this.mergeStringConcatenations(optimizedAst);
        }
        
        if (this.options.removeRedundantConditions) {
            optimizedAst = this.removeRedundantConditions(optimizedAst);
        }
        
        return optimizedAst;
    }

    /**
     * Analisa constantes no código
     */
    analyzeConstants(ast) {
        const traverse = (node) => {
            if (!node) return;
            
            // Detectar declarações de variáveis com valores constantes
            if (node.constructor.name === 'VariableDeclarationNode') {
                if (node.initializer && this.isConstantExpression(node.initializer)) {
                    const varName = node.name?.lexeme || node.name;
                    const value = this.evaluateConstantExpression(node.initializer);
                    this.constants.set(varName, value);
                }
            }
            
            // Recursão para filhos
            this.traverseNode(node, traverse);
        };
        
        if (ast.statements) {
            ast.statements.forEach(traverse);
        }
    }

    /**
     * Otimiza lista de statements
     */
    optimizeStatements(statements) {
        if (!statements) return [];
        
        const optimized = [];
        
        for (let i = 0; i < statements.length; i++) {
            const stmt = statements[i];
            const optimizedStmt = this.optimizeStatement(stmt);
            
            if (optimizedStmt) {
                // Verificar se pode mesclar com statement anterior
                const merged = this.tryMergeStatements(optimized[optimized.length - 1], optimizedStmt);
                
                if (merged) {
                    optimized[optimized.length - 1] = merged;
                    this.addOptimization('STATEMENT_MERGE', 'Statements mesclados', stmt.line);
                } else {
                    optimized.push(optimizedStmt);
                }
            }
        }
        
        return optimized;
    }

    /**
     * Otimiza statement individual
     */
    optimizeStatement(stmt) {
        if (!stmt) return null;
        
        const nodeType = stmt.constructor.name;
        
        switch (nodeType) {
            case 'VariableDeclarationNode':
                return this.optimizeVariableDeclaration(stmt);
                
            case 'ExpressionStatementNode':
                return this.optimizeExpressionStatement(stmt);
                
            case 'IfStatementNode':
                return this.optimizeIfStatement(stmt);
                
            case 'WhileStatementNode':
                return this.optimizeWhileStatement(stmt);
                
            case 'ForStatementNode':
            case 'ForEachStatementNode':
                return this.optimizeForStatement(stmt);
                
            case 'BlockStatementNode':
                return this.optimizeBlock(stmt);
                
            default:
                return stmt;
        }
    }

    /**
     * Otimiza declaração de variável
     */
    optimizeVariableDeclaration(node) {
        if (!this.options.optimizeVariableDeclarations) return node;
        
        // Otimizar inicializador
        if (node.initializer) {
            const optimizedInitializer = this.optimizeExpression(node.initializer);
            
            if (optimizedInitializer !== node.initializer) {
                this.addOptimization('CONSTANT_FOLDING', 'Expressão constante simplificada', node.line);
                return {
                    ...node,
                    initializer: optimizedInitializer
                };
            }
        }
        
        return node;
    }

    /**
     * Otimiza expression statement
     */
    optimizeExpressionStatement(node) {
        if (!node.expression) return node;
        
        const optimizedExpression = this.optimizeExpression(node.expression);
        
        // Remover statements que não têm efeito
        if (this.hasNoSideEffect(optimizedExpression)) {
            this.addOptimization('DEAD_CODE_REMOVAL', 'Statement sem efeito removido', node.line);
            return null;
        }
        
        return {
            ...node,
            expression: optimizedExpression
        };
    }

    /**
     * Otimiza if statement
     */
    optimizeIfStatement(node) {
        const optimizedCondition = this.optimizeExpression(node.condition);
        
        // Se condição é constante
        if (this.isConstantExpression(optimizedCondition)) {
            const conditionValue = this.evaluateConstantExpression(optimizedCondition);
            
            if (conditionValue) {
                this.addOptimization('CONDITION_ELIMINATION', 'Condição sempre verdadeira eliminada', node.line);
                return node.thenBranch;
            } else {
                this.addOptimization('CONDITION_ELIMINATION', 'Condição sempre falsa eliminada', node.line);
                return node.elseBranch || null;
            }
        }
        
        const optimizedThen = this.optimizeStatement(node.thenBranch);
        const optimizedElse = node.elseBranch ? this.optimizeStatement(node.elseBranch) : null;
        
        return {
            ...node,
            condition: optimizedCondition,
            thenBranch: optimizedThen,
            elseBranch: optimizedElse
        };
    }

    /**
     * Otimiza while statement
     */
    optimizeWhileStatement(node) {
        const optimizedCondition = this.optimizeExpression(node.condition);
        
        // Detectar loop infinito ou loop que nunca executa
        if (this.isConstantExpression(optimizedCondition)) {
            const conditionValue = this.evaluateConstantExpression(optimizedCondition);
            
            if (!conditionValue) {
                this.addOptimization('DEAD_LOOP_REMOVAL', 'Loop que nunca executa removido', node.line);
                return null;
            }
        }
        
        const optimizedBody = this.optimizeStatement(node.body);
        
        return {
            ...node,
            condition: optimizedCondition,
            body: optimizedBody
        };
    }

    /**
     * Otimiza for statement
     */
    optimizeForStatement(node) {
        // Detectar loops com range conhecido
        if (node.iterable && this.isConstantExpression(node.iterable)) {
            const iterableValue = this.evaluateConstantExpression(node.iterable);
            
            if (Array.isArray(iterableValue) && iterableValue.length === 0) {
                this.addOptimization('EMPTY_LOOP_REMOVAL', 'Loop vazio removido', node.line);
                return null;
            }
        }
        
        const optimizedBody = this.optimizeStatement(node.body);
        
        return {
            ...node,
            body: optimizedBody
        };
    }

    /**
     * Otimiza bloco
     */
    optimizeBlock(node) {
        if (!node.statements) return node;
        
        const optimizedStatements = this.optimizeStatements(node.statements);
        
        return {
            ...node,
            statements: optimizedStatements
        };
    }

    /**
     * Otimiza expressão
     */
    optimizeExpression(expr) {
        if (!expr) return expr;
        
        const nodeType = expr.constructor.name;
        
        switch (nodeType) {
            case 'BinaryExpressionNode':
                return this.optimizeBinaryExpression(expr);
                
            case 'UnaryExpressionNode':
                return this.optimizeUnaryExpression(expr);
                
            case 'IdentifierNode':
                return this.optimizeIdentifier(expr);
                
            case 'CallExpressionNode':
                return this.optimizeCallExpression(expr);
                
            default:
                return expr;
        }
    }

    /**
     * Otimiza expressão binária
     */
    optimizeBinaryExpression(expr) {
        const optimizedLeft = this.optimizeExpression(expr.left);
        const optimizedRight = this.optimizeExpression(expr.right);
        
        // Constant folding
        if (this.isConstantExpression(optimizedLeft) && this.isConstantExpression(optimizedRight)) {
            const leftValue = this.evaluateConstantExpression(optimizedLeft);
            const rightValue = this.evaluateConstantExpression(optimizedRight);
            
            const result = this.evaluateBinaryOperation(expr.operator, leftValue, rightValue);
            
            if (result !== undefined) {
                this.addOptimization('CONSTANT_FOLDING', 'Operação constante calculada', expr.line);
                return this.createLiteralNode(result);
            }
        }
        
        // Otimizações algébricas
        const algebraicOptimization = this.applyAlgebraicOptimizations(expr.operator, optimizedLeft, optimizedRight);
        if (algebraicOptimization) {
            return algebraicOptimization;
        }
        
        return {
            ...expr,
            left: optimizedLeft,
            right: optimizedRight
        };
    }

    /**
     * Otimiza expressão unária
     */
    optimizeUnaryExpression(expr) {
        const optimizedOperand = this.optimizeExpression(expr.operand);
        
        // Constant folding
        if (this.isConstantExpression(optimizedOperand)) {
            const operandValue = this.evaluateConstantExpression(optimizedOperand);
            const result = this.evaluateUnaryOperation(expr.operator, operandValue);
            
            if (result !== undefined) {
                this.addOptimization('CONSTANT_FOLDING', 'Operação unária constante calculada', expr.line);
                return this.createLiteralNode(result);
            }
        }
        
        return {
            ...expr,
            operand: optimizedOperand
        };
    }

    /**
     * Otimiza identificador
     */
    optimizeIdentifier(expr) {
        const name = expr.name?.lexeme || expr.name;
        
        // Substituir por constante se conhecida
        if (this.constants.has(name)) {
            const value = this.constants.get(name);
            this.addOptimization('CONSTANT_SUBSTITUTION', `Variável '${name}' substituída por constante`, expr.line);
            return this.createLiteralNode(value);
        }
        
        return expr;
    }

    /**
     * Otimiza chamada de função
     */
    optimizeCallExpression(expr) {
        // Otimizar argumentos
        const optimizedArgs = expr.arguments ? 
            expr.arguments.map(arg => this.optimizeExpression(arg)) : [];
        
        // Inlining de funções simples (experimental)
        if (this.options.inlineSimpleFunctions && this.options.level === 'aggressive') {
            // Implementar inlining aqui
        }
        
        return {
            ...expr,
            arguments: optimizedArgs
        };
    }

    /**
     * Remove código morto
     */
    removeDeadCode(ast) {
        // Implementação simplificada
        return ast;
    }

    /**
     * Otimiza loops
     */
    optimizeLoops(ast) {
        // Implementação de otimizações de loop
        return ast;
    }

    /**
     * Mescla concatenações de string
     */
    mergeStringConcatenations(ast) {
        // Implementação de otimização de strings
        return ast;
    }

    /**
     * Remove condições redundantes
     */
    removeRedundantConditions(ast) {
        // Implementação de remoção de condições redundantes
        return ast;
    }

    /**
     * Aplica otimizações algébricas
     */
    applyAlgebraicOptimizations(operator, left, right) {
        const op = operator?.lexeme || operator;
        
        // x + 0 = x, 0 + x = x
        if (op === '+') {
            if (this.isZero(right)) return left;
            if (this.isZero(left)) return right;
        }
        
        // x * 1 = x, 1 * x = x
        if (op === '*') {
            if (this.isOne(right)) return left;
            if (this.isOne(left)) return right;
            
            // x * 0 = 0, 0 * x = 0
            if (this.isZero(right) || this.isZero(left)) {
                return this.createLiteralNode(0);
            }
        }
        
        // x - 0 = x
        if (op === '-' && this.isZero(right)) {
            return left;
        }
        
        // x / 1 = x
        if (op === '/' && this.isOne(right)) {
            return left;
        }
        
        return null;
    }

    /**
     * Tenta mesclar dois statements
     */
    tryMergeStatements(stmt1, stmt2) {
        if (!stmt1 || !stmt2) return null;
        
        // Mesclar declarações de variáveis consecutivas
        if (stmt1.constructor.name === 'VariableDeclarationNode' && 
            stmt2.constructor.name === 'VariableDeclarationNode') {
            // Implementar mesclagem de declarações
        }
        
        return null;
    }

    // Utilitários
    isConstantExpression(expr) {
        if (!expr) return false;
        
        const nodeType = expr.constructor.name;
        
        if (nodeType === 'LiteralNode') return true;
        
        if (nodeType === 'IdentifierNode') {
            const name = expr.name?.lexeme || expr.name;
            return this.constants.has(name);
        }
        
        if (nodeType === 'BinaryExpressionNode') {
            return this.isConstantExpression(expr.left) && this.isConstantExpression(expr.right);
        }
        
        if (nodeType === 'UnaryExpressionNode') {
            return this.isConstantExpression(expr.operand);
        }
        
        return false;
    }

    evaluateConstantExpression(expr) {
        if (!expr) return undefined;
        
        const nodeType = expr.constructor.name;
        
        if (nodeType === 'LiteralNode') {
            return expr.value;
        }
        
        if (nodeType === 'IdentifierNode') {
            const name = expr.name?.lexeme || expr.name;
            return this.constants.get(name);
        }
        
        if (nodeType === 'BinaryExpressionNode') {
            const left = this.evaluateConstantExpression(expr.left);
            const right = this.evaluateConstantExpression(expr.right);
            return this.evaluateBinaryOperation(expr.operator, left, right);
        }
        
        if (nodeType === 'UnaryExpressionNode') {
            const operand = this.evaluateConstantExpression(expr.operand);
            return this.evaluateUnaryOperation(expr.operator, operand);
        }
        
        return undefined;
    }

    evaluateBinaryOperation(operator, left, right) {
        const op = operator?.lexeme || operator;
        
        switch (op) {
            case '+': return left + right;
            case '-': return left - right;
            case '*': return left * right;
            case '/': return right !== 0 ? left / right : undefined;
            case '%': return right !== 0 ? left % right : undefined;
            case '**': return Math.pow(left, right);
            case '==': return left === right;
            case '!=': return left !== right;
            case '<': return left < right;
            case '<=': return left <= right;
            case '>': return left > right;
            case '>=': return left >= right;
            case 'and': return left && right;
            case 'or': return left || right;
            default: return undefined;
        }
    }

    evaluateUnaryOperation(operator, operand) {
        const op = operator?.lexeme || operator;
        
        switch (op) {
            case '+': return +operand;
            case '-': return -operand;
            case 'not': return !operand;
            default: return undefined;
        }
    }

    isZero(expr) {
        return this.isConstantExpression(expr) && this.evaluateConstantExpression(expr) === 0;
    }

    isOne(expr) {
        return this.isConstantExpression(expr) && this.evaluateConstantExpression(expr) === 1;
    }

    hasNoSideEffect(expr) {
        // Implementação simplificada
        // Expressões literais e identificadores geralmente não têm efeito
        const nodeType = expr?.constructor.name;
        return ['LiteralNode', 'IdentifierNode'].includes(nodeType);
    }

    createLiteralNode(value) {
        return {
            constructor: { name: 'LiteralNode' },
            value: value
        };
    }

    traverseNode(node, callback) {
        if (!node) return;
        
        // Percorrer filhos comuns
        if (node.statements) node.statements.forEach(callback);
        if (node.body) callback(node.body);
        if (node.thenBranch) callback(node.thenBranch);
        if (node.elseBranch) callback(node.elseBranch);
        if (node.initializer) callback(node.initializer);
        if (node.condition) callback(node.condition);
        if (node.left) callback(node.left);
        if (node.right) callback(node.right);
        if (node.operand) callback(node.operand);
        if (node.arguments) node.arguments.forEach(callback);
        if (node.cases) node.cases.forEach(callback);
    }

    addOptimization(type, description, line) {
        this.optimizations.push({
            type,
            description,
            line: line || 0,
            file: this.filePath
        });
    }

    /**
     * Gera código a partir da AST
     */
    generateCode(ast) {
        // Implementação simplificada de geração de código
        // Em versão completa, usaria um code generator apropriado
        return "# Código otimizado (geração de código não implementada)";
    }

    /**
     * Gera estatísticas da otimização
     */
    generateStats(originalCode, optimizedCode) {
        const originalLines = originalCode.split('\n').length;
        const optimizedLines = optimizedCode.split('\n').length;
        
        return {
            originalSize: originalCode.length,
            optimizedSize: optimizedCode.length,
            originalLines,
            optimizedLines,
            sizereduction: originalCode.length - optimizedCode.length,
            lineReduction: originalLines - optimizedLines,
            optimizationCount: this.optimizations.length,
            optimizationTypes: [...new Set(this.optimizations.map(o => o.type))]
        };
    }
}

module.exports = QuasarCodeOptimizer;