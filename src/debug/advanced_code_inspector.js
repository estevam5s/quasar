/**
 * Advanced Code Inspector para Quasar
 * Inspeção profunda de código com análise semântica
 */

const { TokenType } = require('../lexer/tokens');
const Lexer = require('../lexer/lexer');
const Parser = require('../parser/parser');

class AdvancedCodeInspector {
    constructor(options = {}) {
        this.options = {
            enableDeepAnalysis: true,
            trackVariableScope: true,
            detectUnusedVariables: true,
            analyzeControlFlow: true,
            checkTypeConsistency: false, // Experimental
            generateCallGraph: true,
            performanceMetrics: true,
            ...options
        };
        
        this.symbolTable = new Map();
        this.scopes = [];
        this.callGraph = new Map();
        this.controlFlowGraph = [];
        this.issues = [];
        this.metrics = {
            complexity: 0,
            depth: 0,
            functions: 0,
            classes: 0,
            variables: 0,
            loops: 0,
            conditionals: 0
        };
    }

    /**
     * Inspeciona código fonte completo
     */
    inspect(code, filePath = 'input') {
        this.reset();
        this.filePath = filePath;

        try {
            const lexer = new Lexer(code);
            const tokens = lexer.scanTokens();
            
            const parser = new Parser(tokens);
            const ast = parser.parse();
            
            if (this.options.enableDeepAnalysis) {
                this.performDeepAnalysis(ast, tokens, code);
            }
            
            return this.generateInspectionReport();
            
        } catch (error) {
            this.addIssue('PARSE_ERROR', `Erro de parsing: ${error.message}`, 0, 'error');
            return this.generateInspectionReport();
        }
    }

    /**
     * Reinicia o estado do inspetor
     */
    reset() {
        this.symbolTable.clear();
        this.scopes = [new Map()]; // Escopo global
        this.callGraph.clear();
        this.controlFlowGraph = [];
        this.issues = [];
        this.metrics = {
            complexity: 0,
            depth: 0,
            functions: 0,
            classes: 0,
            variables: 0,
            loops: 0,
            conditionals: 0
        };
    }

    /**
     * Análise profunda do código
     */
    performDeepAnalysis(ast, tokens, code) {
        // Análise de escopo e símbolos
        if (this.options.trackVariableScope) {
            this.analyzeScopes(ast);
        }
        
        // Análise do grafo de chamadas
        if (this.options.generateCallGraph) {
            this.buildCallGraph(ast);
        }
        
        // Análise de fluxo de controle
        if (this.options.analyzeControlFlow) {
            this.analyzeControlFlow(ast);
        }
        
        // Detectar variáveis não utilizadas
        if (this.options.detectUnusedVariables) {
            this.detectUnusedVariables();
        }
        
        // Métricas de complexidade
        this.calculateComplexityMetrics(ast);
        
        // Análise de performance
        if (this.options.performanceMetrics) {
            this.analyzePerformancePatterns(ast);
        }
    }

    /**
     * Análise de escopo e rastreamento de variáveis
     */
    analyzeScopes(ast) {
        if (!ast || !ast.statements) return;
        
        ast.statements.forEach(stmt => {
            this.analyzeStatement(stmt, 0);
        });
    }

    /**
     * Analisa uma declaração
     */
    analyzeStatement(node, depth) {
        if (!node) return;
        
        this.metrics.depth = Math.max(this.metrics.depth, depth);
        const nodeType = node.constructor.name;
        
        switch (nodeType) {
            case 'VariableDeclarationNode':
                this.analyzeVariableDeclaration(node, depth);
                break;
                
            case 'FunctionDeclarationNode':
                this.analyzeFunctionDeclaration(node, depth);
                break;
                
            case 'ClassDeclarationNode':
                this.analyzeClassDeclaration(node, depth);
                break;
                
            case 'IfStatementNode':
                this.analyzeIfStatement(node, depth);
                break;
                
            case 'WhileStatementNode':
            case 'ForStatementNode':
            case 'ForEachStatementNode':
                this.analyzeLoop(node, depth);
                break;
                
            case 'CallExpressionNode':
                this.analyzeCallExpression(node, depth);
                break;
                
            case 'BlockStatementNode':
                this.analyzeBlock(node, depth);
                break;
                
            case 'MatchStatementNode':
                this.analyzeMatchStatement(node, depth);
                break;
        }
    }

    /**
     * Análise de declaração de variável
     */
    analyzeVariableDeclaration(node, depth) {
        this.metrics.variables++;
        
        const varName = node.name?.lexeme || node.name;
        const currentScope = this.getCurrentScope();
        
        // Verificar redeclaração
        if (currentScope.has(varName)) {
            this.addIssue(
                'VARIABLE_REDECLARATION',
                `Variável '${varName}' redeclarada no mesmo escopo`,
                node.line || 0,
                'warning'
            );
        }
        
        // Adicionar ao escopo atual
        currentScope.set(varName, {
            type: 'variable',
            declared: true,
            used: false,
            line: node.line || 0,
            depth: depth,
            initializer: !!node.initializer
        });
        
        // Analisar inicializador
        if (node.initializer) {
            this.analyzeExpression(node.initializer, depth + 1);
        }
    }

    /**
     * Análise de declaração de função
     */
    analyzeFunctionDeclaration(node, depth) {
        this.metrics.functions++;
        
        const funcName = node.name?.lexeme || node.name;
        
        // Adicionar função ao escopo atual
        const currentScope = this.getCurrentScope();
        currentScope.set(funcName, {
            type: 'function',
            declared: true,
            used: false,
            line: node.line || 0,
            depth: depth,
            params: node.params || [],
            complexity: 1
        });
        
        // Criar novo escopo para função
        this.pushScope();
        
        // Adicionar parâmetros ao escopo da função
        if (node.params) {
            node.params.forEach(param => {
                const paramName = param?.lexeme || param;
                this.getCurrentScope().set(paramName, {
                    type: 'parameter',
                    declared: true,
                    used: false,
                    line: node.line || 0,
                    depth: depth + 1
                });
            });
        }
        
        // Analisar corpo da função
        if (node.body) {
            this.analyzeStatement(node.body, depth + 1);
        }
        
        // Calcular complexidade da função
        const funcComplexity = this.calculateFunctionComplexity(node.body);
        currentScope.get(funcName).complexity = funcComplexity;
        
        if (funcComplexity > 10) {
            this.addIssue(
                'HIGH_FUNCTION_COMPLEXITY',
                `Função '${funcName}' tem complexidade alta (${funcComplexity})`,
                node.line || 0,
                'warning'
            );
        }
        
        this.popScope();
    }

    /**
     * Análise de declaração de classe
     */
    analyzeClassDeclaration(node, depth) {
        this.metrics.classes++;
        
        const className = node.name?.lexeme || node.name;
        
        // Adicionar classe ao escopo
        const currentScope = this.getCurrentScope();
        currentScope.set(className, {
            type: 'class',
            declared: true,
            used: false,
            line: node.line || 0,
            depth: depth,
            methods: node.methods || [],
            superclass: node.superclass
        });
        
        // Criar escopo para classe
        this.pushScope();
        
        // Analisar métodos
        if (node.methods) {
            node.methods.forEach(method => {
                this.analyzeStatement(method, depth + 1);
            });
        }
        
        this.popScope();
    }

    /**
     * Análise de if statement
     */
    analyzeIfStatement(node, depth) {
        this.metrics.conditionals++;
        this.metrics.complexity++;
        
        // Analisar condição
        if (node.condition) {
            this.analyzeExpression(node.condition, depth + 1);
        }
        
        // Analisar branches
        if (node.thenBranch) {
            this.analyzeStatement(node.thenBranch, depth + 1);
        }
        
        if (node.elseBranch) {
            this.analyzeStatement(node.elseBranch, depth + 1);
        }
    }

    /**
     * Análise de loops
     */
    analyzeLoop(node, depth) {
        this.metrics.loops++;
        this.metrics.complexity++;
        
        const nodeType = node.constructor.name;
        
        if (nodeType === 'WhileStatementNode') {
            if (node.condition) {
                this.analyzeExpression(node.condition, depth + 1);
            }
        } else if (nodeType === 'ForStatementNode' || nodeType === 'ForEachStatementNode') {
            if (node.variable) {
                // Adicionar variável do loop ao escopo
                const varName = node.variable?.lexeme || node.variable;
                this.getCurrentScope().set(varName, {
                    type: 'loop_variable',
                    declared: true,
                    used: true,
                    line: node.line || 0,
                    depth: depth + 1
                });
            }
            
            if (node.iterable) {
                this.analyzeExpression(node.iterable, depth + 1);
            }
        }
        
        if (node.body) {
            this.analyzeStatement(node.body, depth + 1);
        }
    }

    /**
     * Análise de chamada de função
     */
    analyzeCallExpression(node, depth) {
        if (!node.callee) return;
        
        const funcName = this.extractFunctionName(node.callee);
        
        if (funcName) {
            // Marcar função como usada
            this.markSymbolAsUsed(funcName);
            
            // Adicionar ao grafo de chamadas
            this.addToCallGraph(this.currentFunction || 'global', funcName);
        }
        
        // Analisar argumentos
        if (node.arguments) {
            node.arguments.forEach(arg => {
                this.analyzeExpression(arg, depth + 1);
            });
        }
    }

    /**
     * Análise de bloco
     */
    analyzeBlock(node, depth) {
        if (!node.statements) return;
        
        node.statements.forEach(stmt => {
            this.analyzeStatement(stmt, depth + 1);
        });
    }

    /**
     * Análise de match statement
     */
    analyzeMatchStatement(node, depth) {
        this.metrics.complexity++;
        
        if (node.expression) {
            this.analyzeExpression(node.expression, depth + 1);
        }
        
        if (node.cases) {
            node.cases.forEach(caseNode => {
                if (caseNode.pattern) {
                    this.analyzeExpression(caseNode.pattern, depth + 1);
                }
                if (caseNode.body) {
                    this.analyzeStatement(caseNode.body, depth + 1);
                }
            });
        }
    }

    /**
     * Análise de expressão
     */
    analyzeExpression(node, depth) {
        if (!node) return;
        
        const nodeType = node.constructor.name;
        
        switch (nodeType) {
            case 'IdentifierNode':
                const name = node.name?.lexeme || node.name;
                this.markSymbolAsUsed(name);
                break;
                
            case 'BinaryExpressionNode':
                this.analyzeExpression(node.left, depth);
                this.analyzeExpression(node.right, depth);
                break;
                
            case 'UnaryExpressionNode':
                this.analyzeExpression(node.operand, depth);
                break;
                
            case 'CallExpressionNode':
                this.analyzeCallExpression(node, depth);
                break;
                
            case 'MemberExpressionNode':
                this.analyzeExpression(node.object, depth);
                if (node.computed) {
                    this.analyzeExpression(node.property, depth);
                }
                break;
                
            case 'AssignmentExpressionNode':
                this.analyzeExpression(node.left, depth);
                this.analyzeExpression(node.right, depth);
                break;
        }
    }

    /**
     * Constrói grafo de chamadas
     */
    buildCallGraph(ast) {
        // O grafo já é construído durante a análise das chamadas
    }

    /**
     * Análise de fluxo de controle
     */
    analyzeControlFlow(ast) {
        // Implementação simplificada do grafo de fluxo de controle
        if (!ast || !ast.statements) return;
        
        let currentBlock = { id: 0, statements: [], next: [] };
        let blockId = 0;
        
        ast.statements.forEach(stmt => {
            const nodeType = stmt.constructor.name;
            
            if (['IfStatementNode', 'WhileStatementNode', 'ForStatementNode', 'MatchStatementNode'].includes(nodeType)) {
                // Finalizar bloco atual
                this.controlFlowGraph.push(currentBlock);
                
                // Criar novos blocos para condicionais
                const condBlock = { id: ++blockId, type: 'conditional', statement: stmt, next: [] };
                const thenBlock = { id: ++blockId, type: 'then', statements: [], next: [] };
                const elseBlock = { id: ++blockId, type: 'else', statements: [], next: [] };
                
                condBlock.next.push(thenBlock.id, elseBlock.id);
                
                this.controlFlowGraph.push(condBlock, thenBlock, elseBlock);
                
                currentBlock = { id: ++blockId, statements: [], next: [] };
            } else {
                currentBlock.statements.push(stmt);
            }
        });
        
        if (currentBlock.statements.length > 0) {
            this.controlFlowGraph.push(currentBlock);
        }
    }

    /**
     * Detecta variáveis não utilizadas
     */
    detectUnusedVariables() {
        this.scopes.forEach((scope, scopeIndex) => {
            scope.forEach((symbol, name) => {
                if (symbol.type === 'variable' && !symbol.used) {
                    this.addIssue(
                        'UNUSED_VARIABLE',
                        `Variável '${name}' declarada mas não utilizada`,
                        symbol.line,
                        'warning'
                    );
                }
            });
        });
    }

    /**
     * Calcula métricas de complexidade
     */
    calculateComplexityMetrics(ast) {
        // Complexidade ciclomática já calculada durante análise
        
        // Calcular outras métricas
        this.metrics.statementsPerFunction = this.metrics.functions > 0 
            ? Math.round((this.metrics.variables + this.metrics.loops + this.metrics.conditionals) / this.metrics.functions)
            : 0;
    }

    /**
     * Análise de padrões de performance
     */
    analyzePerformancePatterns(ast) {
        // Detectar loops aninhados
        this.detectNestedLoops(ast, 0);
        
        // Detectar operações custosas
        this.detectExpensiveOperations(ast);
    }

    /**
     * Detecta loops aninhados
     */
    detectNestedLoops(node, loopDepth) {
        if (!node) return;
        
        const nodeType = node.constructor.name;
        
        if (['WhileStatementNode', 'ForStatementNode', 'ForEachStatementNode'].includes(nodeType)) {
            loopDepth++;
            
            if (loopDepth > 2) {
                this.addIssue(
                    'DEEPLY_NESTED_LOOPS',
                    `Loops aninhados com profundidade ${loopDepth} detectados`,
                    node.line || 0,
                    'warning'
                );
            }
        }
        
        // Recursão para filhos
        if (node.body) this.detectNestedLoops(node.body, loopDepth);
        if (node.statements) {
            node.statements.forEach(stmt => this.detectNestedLoops(stmt, loopDepth));
        }
        if (node.thenBranch) this.detectNestedLoops(node.thenBranch, loopDepth);
        if (node.elseBranch) this.detectNestedLoops(node.elseBranch, loopDepth);
    }

    /**
     * Detecta operações custosas
     */
    detectExpensiveOperations(ast) {
        // Implementação simplificada
        // Em versão completa, detectaria I/O em loops, operações de string custosas, etc.
    }

    // Utilitários de escopo
    pushScope() {
        this.scopes.push(new Map());
    }

    popScope() {
        if (this.scopes.length > 1) {
            this.scopes.pop();
        }
    }

    getCurrentScope() {
        return this.scopes[this.scopes.length - 1];
    }

    /**
     * Marca símbolo como usado
     */
    markSymbolAsUsed(name) {
        // Procurar em todos os escopos (do mais interno para o mais externo)
        for (let i = this.scopes.length - 1; i >= 0; i--) {
            if (this.scopes[i].has(name)) {
                this.scopes[i].get(name).used = true;
                break;
            }
        }
    }

    /**
     * Extrai nome de função de uma expressão de chamada
     */
    extractFunctionName(calleeNode) {
        if (!calleeNode) return null;
        
        if (calleeNode.constructor.name === 'IdentifierNode') {
            return calleeNode.name?.lexeme || calleeNode.name;
        }
        
        if (calleeNode.constructor.name === 'MemberExpressionNode') {
            const propertyName = calleeNode.property?.lexeme || calleeNode.property?.name;
            return propertyName;
        }
        
        return null;
    }

    /**
     * Adiciona ao grafo de chamadas
     */
    addToCallGraph(caller, callee) {
        if (!this.callGraph.has(caller)) {
            this.callGraph.set(caller, new Set());
        }
        this.callGraph.get(caller).add(callee);
    }

    /**
     * Calcula complexidade de função
     */
    calculateFunctionComplexity(body) {
        if (!body) return 1;
        
        let complexity = 1;
        
        const traverse = (node) => {
            if (!node) return;
            
            const nodeType = node.constructor.name;
            
            if (['IfStatementNode', 'WhileStatementNode', 'ForStatementNode', 
                 'ForEachStatementNode', 'MatchStatementNode'].includes(nodeType)) {
                complexity++;
            }
            
            // Recursão
            if (node.statements) node.statements.forEach(traverse);
            if (node.body) traverse(node.body);
            if (node.thenBranch) traverse(node.thenBranch);
            if (node.elseBranch) traverse(node.elseBranch);
            if (node.cases) node.cases.forEach(traverse);
        };
        
        traverse(body);
        return complexity;
    }

    /**
     * Adiciona issue
     */
    addIssue(code, message, line, severity) {
        this.issues.push({
            code,
            message,
            line,
            severity,
            file: this.filePath
        });
    }

    /**
     * Gera relatório de inspeção
     */
    generateInspectionReport() {
        // Converter callGraph para formato serializável
        const callGraphObj = {};
        this.callGraph.forEach((callees, caller) => {
            callGraphObj[caller] = Array.from(callees);
        });
        
        return {
            file: this.filePath,
            timestamp: new Date().toISOString(),
            metrics: this.metrics,
            issues: this.issues,
            symbolTable: this.convertSymbolTableToObject(),
            callGraph: callGraphObj,
            controlFlowGraph: this.controlFlowGraph,
            summary: {
                totalIssues: this.issues.length,
                errors: this.issues.filter(i => i.severity === 'error').length,
                warnings: this.issues.filter(i => i.severity === 'warning').length,
                suggestions: this.issues.filter(i => i.severity === 'suggestion').length
            }
        };
    }

    /**
     * Converte symbol table para objeto
     */
    convertSymbolTableToObject() {
        return this.scopes.map((scope, index) => {
            const scopeObj = {};
            scope.forEach((symbol, name) => {
                scopeObj[name] = symbol;
            });
            return { scopeLevel: index, symbols: scopeObj };
        });
    }

    /**
     * Formata relatório para console
     */
    formatReport(report) {
        const lines = [];
        
        lines.push(`\n🔍 Inspeção Avançada de Código - ${report.file}`);
        lines.push('═'.repeat(60));
        
        // Métricas
        lines.push(`\n📊 Métricas:`);
        lines.push(`   Complexidade total: ${report.metrics.complexity}`);
        lines.push(`   Profundidade máxima: ${report.metrics.depth}`);
        lines.push(`   Funções: ${report.metrics.functions}`);
        lines.push(`   Classes: ${report.metrics.classes}`);
        lines.push(`   Variáveis: ${report.metrics.variables}`);
        lines.push(`   Loops: ${report.metrics.loops}`);
        lines.push(`   Condicionais: ${report.metrics.conditionals}`);
        
        // Issues
        if (report.issues.length > 0) {
            lines.push(`\n⚠️  Issues encontrados:`);
            report.issues.forEach(issue => {
                const icon = issue.severity === 'error' ? '❌' : 
                           issue.severity === 'warning' ? '⚠️' : '💡';
                lines.push(`   ${icon} Linha ${issue.line}: ${issue.message} (${issue.code})`);
            });
        }
        
        // Call Graph
        if (Object.keys(report.callGraph).length > 0) {
            lines.push(`\n📞 Grafo de Chamadas:`);
            Object.entries(report.callGraph).forEach(([caller, callees]) => {
                if (callees.length > 0) {
                    lines.push(`   ${caller} → ${callees.join(', ')}`);
                }
            });
        }
        
        lines.push('');
        return lines.join('\n');
    }
}

module.exports = AdvancedCodeInspector;