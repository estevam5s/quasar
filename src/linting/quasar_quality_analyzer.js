/**
 * Quasar Quality Analyzer
 * Analisador de qualidade de código para a linguagem Quasar
 */

const { TokenType } = require('../lexer/tokens');
const Lexer = require('../lexer/lexer');
const Parser = require('../parser/parser');

class QuasarQualityAnalyzer {
    constructor(options = {}) {
        this.options = {
            maxLineLength: 100,
            maxFunctionLength: 50,
            maxClassLength: 300,
            maxComplexity: 10,
            enforceNamingConventions: true,
            requireDocstrings: false,
            detectCodeSmells: true,
            performanceWarnings: true,
            securityChecks: true,
            ...options
        };
        
        this.issues = [];
        this.metrics = {};
        this.warnings = [];
        this.errors = [];
        this.suggestions = [];
    }

    /**
     * Analisa a qualidade do código
     */
    analyze(code, filePath = 'input') {
        this.reset();
        this.filePath = filePath;
        
        try {
            // Análise lexical
            const lexer = new Lexer(code);
            const tokens = lexer.scanTokens();
            
            // Análise sintática
            const parser = new Parser(tokens);
            const ast = parser.parse();
            
            // Executar todas as análises
            this.analyzeTokens(tokens, code);
            this.analyzeAST(ast, code);
            this.analyzeCodeStructure(code);
            this.analyzeNaming(tokens);
            this.analyzeComplexity(ast);
            this.analyzePerformance(ast, tokens);
            this.analyzeSecurity(ast, tokens);
            
            return this.generateReport();
            
        } catch (error) {
            this.addError('PARSE_ERROR', `Erro de análise: ${error.message}`, 0, 0);
            return this.generateReport();
        }
    }

    /**
     * Reinicia o estado do analisador
     */
    reset() {
        this.issues = [];
        this.metrics = {};
        this.warnings = [];
        this.errors = [];
        this.suggestions = [];
    }

    /**
     * Análise de tokens
     */
    analyzeTokens(tokens, code) {
        const lines = code.split('\n');
        
        // Métricas básicas
        this.metrics.totalLines = lines.length;
        this.metrics.totalTokens = tokens.filter(t => t.type !== TokenType.EOF).length;
        this.metrics.emptyLines = lines.filter(line => line.trim() === '').length;
        this.metrics.commentLines = lines.filter(line => line.trim().startsWith('#')).length;
        
        // Verificar comprimento das linhas
        lines.forEach((line, index) => {
            if (line.length > this.options.maxLineLength) {
                this.addWarning(
                    'LONG_LINE',
                    `Linha muito longa (${line.length} caracteres)`,
                    index + 1,
                    0
                );
            }
        });
        
        // Verificar tokens problemáticos
        tokens.forEach(token => {
            if (token.type === TokenType.IDENTIFIER) {
                this.checkIdentifierQuality(token);
            }
        });
    }

    /**
     * Análise da AST
     */
    analyzeAST(ast, code) {
        if (!ast || !ast.statements) return;
        
        this.metrics.totalStatements = ast.statements.length;
        this.metrics.functions = 0;
        this.metrics.classes = 0;
        
        ast.statements.forEach(stmt => {
            this.analyzeStatement(stmt);
        });
    }

    /**
     * Análise de estrutura do código
     */
    analyzeCodeStructure(code) {
        const lines = code.split('\n');
        
        // Detectar blocos muito longos
        let currentBlockStart = -1;
        let indentLevel = 0;
        
        lines.forEach((line, index) => {
            const trimmed = line.trim();
            if (!trimmed) return;
            
            const currentIndent = line.length - line.trimLeft().length;
            
            if (currentIndent > indentLevel && currentBlockStart === -1) {
                currentBlockStart = index;
                indentLevel = currentIndent;
            } else if (currentIndent <= indentLevel && currentBlockStart !== -1) {
                const blockLength = index - currentBlockStart;
                if (blockLength > 20) {
                    this.addWarning(
                        'LONG_BLOCK',
                        `Bloco muito longo (${blockLength} linhas)`,
                        currentBlockStart + 1,
                        0
                    );
                }
                currentBlockStart = -1;
                indentLevel = currentIndent;
            }
        });
    }

    /**
     * Análise de convenções de nomenclatura
     */
    analyzeNaming(tokens) {
        if (!this.options.enforceNamingConventions) return;
        
        tokens.forEach(token => {
            if (token.type === TokenType.IDENTIFIER) {
                const name = token.lexeme;
                
                // Variáveis e funções devem usar snake_case
                if (!/^[a-z_][a-z0-9_]*$/.test(name)) {
                    this.addWarning(
                        'NAMING_CONVENTION',
                        `Identificador '${name}' deveria usar snake_case`,
                        token.line,
                        0
                    );
                }
                
                // Verificar nomes muito curtos
                if (name.length < 3 && !['i', 'j', 'k', 'x', 'y', 'z'].includes(name)) {
                    this.addSuggestion(
                        'SHORT_NAME',
                        `Nome '${name}' é muito curto. Considere um nome mais descritivo`,
                        token.line,
                        0
                    );
                }
                
                // Verificar nomes muito longos
                if (name.length > 50) {
                    this.addWarning(
                        'LONG_NAME',
                        `Nome '${name}' é muito longo (${name.length} caracteres)`,
                        token.line,
                        0
                    );
                }
            }
        });
    }

    /**
     * Análise de complexidade
     */
    analyzeComplexity(ast) {
        if (!ast || !ast.statements) return;
        
        ast.statements.forEach(stmt => {
            if (stmt.constructor.name === 'FunctionDeclarationNode') {
                const complexity = this.calculateCyclomaticComplexity(stmt.body);
                
                if (complexity > this.options.maxComplexity) {
                    this.addWarning(
                        'HIGH_COMPLEXITY',
                        `Função '${stmt.name?.lexeme}' tem complexidade alta (${complexity})`,
                        stmt.line || 0,
                        0
                    );
                }
            }
        });
    }

    /**
     * Análise de performance
     */
    analyzePerformance(ast, tokens) {
        if (!this.options.performanceWarnings) return;
        
        // Detectar loops aninhados
        this.detectNestedLoops(ast);
        
        // Detectar operações custosas em loops
        this.detectExpensiveOperationsInLoops(ast);
        
        // Detectar uso excessivo de concatenação de strings
        this.detectStringConcatenation(tokens);
    }

    /**
     * Análise de segurança
     */
    analyzeSecurity(ast, tokens) {
        if (!this.options.securityChecks) return;
        
        // Detectar possíveis injeções SQL
        this.detectSQLInjection(tokens);
        
        // Detectar hardcoded passwords
        this.detectHardcodedSecrets(tokens);
        
        // Detectar eval() ou similares
        this.detectDangerousFunctions(tokens);
    }

    /**
     * Calcula complexidade ciclomática
     */
    calculateCyclomaticComplexity(node) {
        if (!node) return 1;
        
        let complexity = 1; // Complexidade base
        
        const traverse = (n) => {
            if (!n) return;
            
            const nodeType = n.constructor.name;
            
            // Incrementar para estruturas de controle
            if (['IfStatementNode', 'WhileStatementNode', 'ForStatementNode', 
                 'MatchStatementNode', 'CaseNode'].includes(nodeType)) {
                complexity++;
            }
            
            // Recursão para filhos
            if (n.statements) {
                n.statements.forEach(traverse);
            }
            if (n.body) traverse(n.body);
            if (n.thenBranch) traverse(n.thenBranch);
            if (n.elseBranch) traverse(n.elseBranch);
            if (n.cases) n.cases.forEach(traverse);
        };
        
        traverse(node);
        return complexity;
    }

    /**
     * Detecta loops aninhados
     */
    detectNestedLoops(ast) {
        const findNestedLoops = (node, depth = 0) => {
            if (!node) return;
            
            const nodeType = node.constructor.name;
            const isLoop = ['WhileStatementNode', 'ForStatementNode', 'ForEachStatementNode'].includes(nodeType);
            
            if (isLoop) {
                if (depth > 0) {
                    this.addWarning(
                        'NESTED_LOOPS',
                        `Loop aninhado detectado (profundidade: ${depth + 1})`,
                        node.line || 0,
                        0
                    );
                }
                depth++;
            }
            
            // Recursão
            if (node.statements) {
                node.statements.forEach(n => findNestedLoops(n, depth));
            }
            if (node.body) findNestedLoops(node.body, depth);
        };
        
        if (ast.statements) {
            ast.statements.forEach(stmt => findNestedLoops(stmt));
        }
    }

    /**
     * Detecta operações custosas em loops
     */
    detectExpensiveOperationsInLoops(ast) {
        // Implementação simplificada
        // Em uma versão completa, analisaria operações de I/O, consultas DB, etc.
    }

    /**
     * Detecta concatenação excessiva de strings
     */
    detectStringConcatenation(tokens) {
        let stringConcatCount = 0;
        let currentLine = 0;
        
        for (let i = 0; i < tokens.length - 1; i++) {
            const token = tokens[i];
            const nextToken = tokens[i + 1];
            
            if (token.line !== currentLine) {
                if (stringConcatCount > 3) {
                    this.addSuggestion(
                        'EXCESSIVE_STRING_CONCAT',
                        `Muitas concatenações de string na linha ${currentLine}. Considere usar template strings`,
                        currentLine,
                        0
                    );
                }
                stringConcatCount = 0;
                currentLine = token.line;
            }
            
            if (token.type === TokenType.STRING && nextToken.type === TokenType.PLUS) {
                stringConcatCount++;
            }
        }
    }

    /**
     * Detecta possíveis injeções SQL
     */
    detectSQLInjection(tokens) {
        for (let i = 0; i < tokens.length - 2; i++) {
            const token = tokens[i];
            const nextToken = tokens[i + 1];
            const thirdToken = tokens[i + 2];
            
            if (token.type === TokenType.STRING && 
                nextToken.type === TokenType.PLUS &&
                thirdToken.type === TokenType.IDENTIFIER) {
                
                const sqlKeywords = ['SELECT', 'INSERT', 'UPDATE', 'DELETE'];
                const tokenValue = token.literal?.toUpperCase() || '';
                
                if (sqlKeywords.some(keyword => tokenValue.includes(keyword))) {
                    this.addError(
                        'SQL_INJECTION',
                        'Possível vulnerabilidade de injeção SQL detectada',
                        token.line,
                        0
                    );
                }
            }
        }
    }

    /**
     * Detecta segredos hardcoded
     */
    detectHardcodedSecrets(tokens) {
        const secretPatterns = [
            /password\s*=\s*["'][^"']*["']/i,
            /api_key\s*=\s*["'][^"']*["']/i,
            /secret\s*=\s*["'][^"']*["']/i,
            /token\s*=\s*["'][^"']*["']/i
        ];
        
        tokens.forEach(token => {
            if (token.type === TokenType.STRING) {
                secretPatterns.forEach(pattern => {
                    if (pattern.test(token.lexeme)) {
                        this.addError(
                            'HARDCODED_SECRET',
                            'Possível segredo hardcoded detectado',
                            token.line,
                            0
                        );
                    }
                });
            }
        });
    }

    /**
     * Detecta funções perigosas
     */
    detectDangerousFunctions(tokens) {
        const dangerousFunctions = ['eval', 'exec', 'system'];
        
        tokens.forEach(token => {
            if (token.type === TokenType.IDENTIFIER && 
                dangerousFunctions.includes(token.lexeme)) {
                this.addWarning(
                    'DANGEROUS_FUNCTION',
                    `Função perigosa '${token.lexeme}' detectada`,
                    token.line,
                    0
                );
            }
        });
    }

    /**
     * Verifica qualidade de identificador
     */
    checkIdentifierQuality(token) {
        const name = token.lexeme;
        
        // Detectar nomes não descritivos
        const genericNames = ['data', 'info', 'temp', 'tmp', 'var', 'obj'];
        if (genericNames.includes(name.toLowerCase())) {
            this.addSuggestion(
                'GENERIC_NAME',
                `Nome genérico '${name}'. Considere um nome mais específico`,
                token.line,
                0
            );
        }
        
        // Detectar abreviações excessivas
        if (name.length > 3 && name.replace(/[aeiou]/g, '').length / name.length > 0.8) {
            this.addSuggestion(
                'ABBREVIATED_NAME',
                `Nome '${name}' parece muito abreviado`,
                token.line,
                0
            );
        }
    }

    /**
     * Analisa uma declaração
     */
    analyzeStatement(stmt) {
        if (!stmt) return;
        
        const nodeType = stmt.constructor.name;
        
        switch (nodeType) {
            case 'FunctionDeclarationNode':
                this.metrics.functions++;
                this.analyzeFunctionDeclaration(stmt);
                break;
                
            case 'ClassDeclarationNode':
                this.metrics.classes++;
                this.analyzeClassDeclaration(stmt);
                break;
        }
    }

    /**
     * Analisa declaração de função
     */
    analyzeFunctionDeclaration(node) {
        // Verificar tamanho da função
        const functionLength = this.calculateNodeLength(node.body);
        if (functionLength > this.options.maxFunctionLength) {
            this.addWarning(
                'LONG_FUNCTION',
                `Função '${node.name?.lexeme}' é muito longa (${functionLength} linhas)`,
                node.line || 0,
                0
            );
        }
        
        // Verificar número de parâmetros
        if (node.params && node.params.length > 5) {
            this.addWarning(
                'TOO_MANY_PARAMS',
                `Função '${node.name?.lexeme}' tem muitos parâmetros (${node.params.length})`,
                node.line || 0,
                0
            );
        }
    }

    /**
     * Analisa declaração de classe
     */
    analyzeClassDeclaration(node) {
        const classLength = this.calculateNodeLength(node);
        if (classLength > this.options.maxClassLength) {
            this.addWarning(
                'LONG_CLASS',
                `Classe '${node.name?.lexeme}' é muito longa (${classLength} linhas)`,
                node.line || 0,
                0
            );
        }
        
        // Verificar número de métodos
        if (node.methods && node.methods.length > 20) {
            this.addWarning(
                'TOO_MANY_METHODS',
                `Classe '${node.name?.lexeme}' tem muitos métodos (${node.methods.length})`,
                node.line || 0,
                0
            );
        }
    }

    /**
     * Calcula o tamanho em linhas de um nó
     */
    calculateNodeLength(node) {
        if (!node) return 0;
        
        // Implementação simplificada
        // Em uma versão completa, calcularia baseado na posição real
        let length = 1;
        
        if (node.statements) {
            length += node.statements.length;
        }
        
        return length;
    }

    /**
     * Adiciona um erro
     */
    addError(code, message, line, column) {
        const issue = {
            type: 'error',
            code,
            message,
            line,
            column,
            file: this.filePath
        };
        
        this.errors.push(issue);
        this.issues.push(issue);
    }

    /**
     * Adiciona um warning
     */
    addWarning(code, message, line, column) {
        const issue = {
            type: 'warning',
            code,
            message,
            line,
            column,
            file: this.filePath
        };
        
        this.warnings.push(issue);
        this.issues.push(issue);
    }

    /**
     * Adiciona uma sugestão
     */
    addSuggestion(code, message, line, column) {
        const issue = {
            type: 'suggestion',
            code,
            message,
            line,
            column,
            file: this.filePath
        };
        
        this.suggestions.push(issue);
        this.issues.push(issue);
    }

    /**
     * Gera relatório final
     */
    generateReport() {
        const totalIssues = this.errors.length + this.warnings.length + this.suggestions.length;
        
        return {
            summary: {
                totalIssues,
                errors: this.errors.length,
                warnings: this.warnings.length,
                suggestions: this.suggestions.length,
                file: this.filePath
            },
            metrics: this.metrics,
            issues: this.issues,
            errors: this.errors,
            warnings: this.warnings,
            suggestions: this.suggestions,
            qualityScore: this.calculateQualityScore()
        };
    }

    /**
     * Calcula pontuação de qualidade
     */
    calculateQualityScore() {
        let score = 100;
        
        // Penalizar por erros e warnings
        score -= this.errors.length * 10;
        score -= this.warnings.length * 5;
        score -= this.suggestions.length * 1;
        
        // Bonus por métricas boas
        if (this.metrics.commentLines && this.metrics.totalLines) {
            const commentRatio = this.metrics.commentLines / this.metrics.totalLines;
            if (commentRatio > 0.1) score += 5; // Bonus por documentação
        }
        
        return Math.max(0, Math.min(100, score));
    }

    /**
     * Formata relatório para console
     */
    formatReport(report) {
        let output = [];
        
        output.push(`\n📊 Relatório de Qualidade - ${report.summary.file}`);
        output.push('━'.repeat(50));
        
        output.push(`\n📈 Resumo:`);
        output.push(`   Total de problemas: ${report.summary.totalIssues}`);
        output.push(`   Erros: ${report.summary.errors}`);
        output.push(`   Warnings: ${report.summary.warnings}`);
        output.push(`   Sugestões: ${report.summary.suggestions}`);
        output.push(`   Pontuação de qualidade: ${report.qualityScore}/100`);
        
        if (report.metrics) {
            output.push(`\n📏 Métricas:`);
            output.push(`   Total de linhas: ${report.metrics.totalLines || 0}`);
            output.push(`   Linhas de código: ${(report.metrics.totalLines || 0) - (report.metrics.emptyLines || 0)}`);
            output.push(`   Linhas de comentário: ${report.metrics.commentLines || 0}`);
            output.push(`   Funções: ${report.metrics.functions || 0}`);
            output.push(`   Classes: ${report.metrics.classes || 0}`);
        }
        
        if (report.errors.length > 0) {
            output.push(`\n❌ Erros:`);
            report.errors.forEach(error => {
                output.push(`   Linha ${error.line}: ${error.message} (${error.code})`);
            });
        }
        
        if (report.warnings.length > 0) {
            output.push(`\n⚠️  Warnings:`);
            report.warnings.forEach(warning => {
                output.push(`   Linha ${warning.line}: ${warning.message} (${warning.code})`);
            });
        }
        
        if (report.suggestions.length > 0) {
            output.push(`\n💡 Sugestões:`);
            report.suggestions.slice(0, 10).forEach(suggestion => { // Limitar a 10
                output.push(`   Linha ${suggestion.line}: ${suggestion.message} (${suggestion.code})`);
            });
            
            if (report.suggestions.length > 10) {
                output.push(`   ... e mais ${report.suggestions.length - 10} sugestões`);
            }
        }
        
        output.push('\n');
        
        return output.join('\n');
    }
}

module.exports = QuasarQualityAnalyzer;