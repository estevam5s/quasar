/**
 * Quasar Code Formatter
 * Formata código Quasar seguindo convenções de estilo
 */

const fs = require('fs');
const Lexer = require('../lexer/lexer');
const Parser = require('../parser/parser');
const QuasarAutoIndenter = require('./quasar_auto_indenter');

class QuasarFormatter {
    constructor(options = {}) {
        this.options = {
            indentSize: 4,
            indentType: 'spaces', // 'spaces' or 'tabs'
            maxLineLength: 100,
            insertFinalNewline: true,
            trimTrailingWhitespace: true,
            spaceAroundOperators: true,
            spaceAfterCommas: true,
            spaceInsideParentheses: false,
            emptyLinesBetweenFunctions: 1,
            emptyLinesBetweenClasses: 2,
            alignParameters: true,
            ...options
        };
        
        this.currentIndentLevel = 0;
        this.output = [];
        this.autoIndenter = new QuasarAutoIndenter(options);
    }

    formatFile(filepath) {
        if (!fs.existsSync(filepath)) {
            throw new Error(`File not found: ${filepath}`);
        }

        const content = fs.readFileSync(filepath, 'utf8');
        return this.formatCode(content);
    }

    formatCode(code) {
        this.output = [];
        this.currentIndentLevel = 0;

        try {
            // Primeiro aplica indentação automática
            const autoIndented = this.autoIndenter.indent(code);
            
            const lexer = new Lexer(autoIndented);
            const tokens = lexer.scanTokens();
            const parser = new Parser(tokens);
            const ast = parser.parse();

            this.formatAST(ast);
            
            let formatted = this.output.join('');
            
            // Post-processing
            formatted = this.postProcess(formatted);
            
            return formatted;
            
        } catch (error) {
            // If parsing fails, use auto indenter as fallback
            console.warn('Parsing failed, applying auto-indentation:', error.message);
            return this.autoIndenter.indent(code);
        }
    }

    formatAST(ast) {
        if (ast && ast.statements) {
            for (let i = 0; i < ast.statements.length; i++) {
                const stmt = ast.statements[i];
                const nextStmt = ast.statements[i + 1];
                
                this.formatStatement(stmt);
                
                // Add appropriate spacing between statements
                if (nextStmt) {
                    this.addStatementSpacing(stmt, nextStmt);
                }
            }
        }
    }

    formatStatement(node) {
        if (!node) return;

        const nodeType = node.constructor.name;

        switch (nodeType) {
            case 'VariableDeclarationNode':
                this.formatVariableDeclaration(node);
                break;
            case 'FunctionDeclarationNode':
                this.formatFunctionDeclaration(node);
                break;
            case 'ClassDeclarationNode':
                this.formatClassDeclaration(node);
                break;
            case 'IfStatementNode':
                this.formatIfStatement(node);
                break;
            case 'WhileStatementNode':
                this.formatWhileStatement(node);
                break;
            case 'ForStatementNode':
                this.formatForStatement(node);
                break;
            case 'ExpressionStatementNode':
                this.formatExpressionStatement(node);
                break;
            case 'BlockStatementNode':
                this.formatBlockStatement(node);
                break;
            case 'ReturnStatementNode':
                this.formatReturnStatement(node);
                break;
            case 'EmitStatementNode':
                this.formatEmitStatement(node);
                break;
            case 'TryStatementNode':
                this.formatTryStatement(node);
                break;
            default:
                this.formatGenericStatement(node);
                break;
        }
    }

    formatVariableDeclaration(node) {
        this.addIndent();
        this.addText('star ');
        this.addText(node.name?.lexeme || node.name);
        
        if (node.initializer) {
            this.addText(' = ');
            this.formatExpression(node.initializer);
        }
        
        this.addNewline();
    }

    formatFunctionDeclaration(node) {
        this.addIndent();
        this.addText('orbit ');
        this.addText(node.name?.lexeme || node.name);
        this.addText('(');
        
        if (node.params && node.params.length > 0) {
            for (let i = 0; i < node.params.length; i++) {
                if (i > 0) {
                    this.addText(', ');
                }
                this.addText(node.params[i]?.lexeme || node.params[i]);
            }
        }
        
        this.addText('):');
        this.addNewline();
        
        if (node.body) {
            this.increaseIndent();
            this.formatBlockContent(node.body);
            this.decreaseIndent();
        }
    }

    formatClassDeclaration(node) {
        this.addIndent();
        this.addText('galaxy ');
        this.addText(node.name?.lexeme || node.name);
        
        if (node.superclass) {
            this.addText(' extends ');
            this.addText(node.superclass?.lexeme || node.superclass);
        }
        
        this.addText(':');
        this.addNewline();
        
        if (node.methods && node.methods.length > 0) {
            this.increaseIndent();
            
            for (let i = 0; i < node.methods.length; i++) {
                if (i > 0) {
                    this.addEmptyLines(this.options.emptyLinesBetweenFunctions);
                }
                this.formatStatement(node.methods[i]);
            }
            
            this.decreaseIndent();
        }
    }

    formatIfStatement(node) {
        this.addIndent();
        this.addText('nebula ');
        this.formatExpression(node.condition);
        this.addText(':');
        this.addNewline();
        
        if (node.thenBranch) {
            this.increaseIndent();
            this.formatStatement(node.thenBranch);
            this.decreaseIndent();
        }
        
        if (node.elseBranch) {
            this.addIndent();
            this.addText('comet:');
            this.addNewline();
            this.increaseIndent();
            this.formatStatement(node.elseBranch);
            this.decreaseIndent();
        }
    }

    formatWhileStatement(node) {
        this.addIndent();
        this.addText('void ');
        this.formatExpression(node.condition);
        this.addText(':');
        this.addNewline();
        
        if (node.body) {
            this.increaseIndent();
            this.formatStatement(node.body);
            this.decreaseIndent();
        }
    }

    formatForStatement(node) {
        this.addIndent();
        this.addText('cosmos ');
        
        if (node.variable) {
            this.addText(node.variable?.lexeme || node.variable);
        }
        
        this.addText(' in ');
        this.formatExpression(node.iterable);
        this.addText(':');
        this.addNewline();
        
        if (node.body) {
            this.increaseIndent();
            this.formatStatement(node.body);
            this.decreaseIndent();
        }
    }

    formatExpressionStatement(node) {
        this.addIndent();
        this.formatExpression(node.expression);
        this.addNewline();
    }

    formatBlockStatement(node) {
        if (node.statements) {
            for (const stmt of node.statements) {
                this.formatStatement(stmt);
            }
        }
    }

    formatReturnStatement(node) {
        this.addIndent();
        this.addText('warp ');
        
        if (node.value) {
            this.formatExpression(node.value);
        }
        
        this.addNewline();
    }

    formatEmitStatement(node) {
        this.addIndent();
        this.addText('emit ');
        this.formatExpression(node.expression);
        this.addNewline();
    }

    formatTryStatement(node) {
        this.addIndent();
        this.addText('nova:');
        this.addNewline();
        
        if (node.tryBlock) {
            this.increaseIndent();
            this.formatStatement(node.tryBlock);
            this.decreaseIndent();
        }
        
        if (node.catchBlock) {
            this.addIndent();
            this.addText('eclipse ');
            if (node.catchVariable) {
                this.addText(node.catchVariable?.lexeme || node.catchVariable);
            }
            this.addText(':');
            this.addNewline();
            
            this.increaseIndent();
            this.formatStatement(node.catchBlock);
            this.decreaseIndent();
        }
        
        if (node.finallyBlock) {
            this.addIndent();
            this.addText('cosmos:');
            this.addNewline();
            
            this.increaseIndent();
            this.formatStatement(node.finallyBlock);
            this.decreaseIndent();
        }
    }

    formatExpression(node) {
        if (!node) return;

        const nodeType = node.constructor.name;

        switch (nodeType) {
            case 'BinaryExpressionNode':
                this.formatBinaryExpression(node);
                break;
            case 'UnaryExpressionNode':
                this.formatUnaryExpression(node);
                break;
            case 'CallExpressionNode':
                this.formatCallExpression(node);
                break;
            case 'MemberExpressionNode':
                this.formatMemberExpression(node);
                break;
            case 'LiteralNode':
                this.formatLiteral(node);
                break;
            case 'IdentifierNode':
                this.addText(node.name?.lexeme || node.name);
                break;
            case 'ListExpressionNode':
                this.formatListExpression(node);
                break;
            case 'DictionaryExpressionNode':
                this.formatDictionaryExpression(node);
                break;
            case 'LambdaExpressionNode':
                this.formatLambdaExpression(node);
                break;
            default:
                this.addText('[Expression]');
                break;
        }
    }

    formatBinaryExpression(node) {
        this.formatExpression(node.left);
        
        const operator = node.operator?.lexeme || node.operator;
        
        if (this.options.spaceAroundOperators) {
            this.addText(' ' + operator + ' ');
        } else {
            this.addText(operator);
        }
        
        this.formatExpression(node.right);
    }

    formatUnaryExpression(node) {
        const operator = node.operator?.lexeme || node.operator;
        this.addText(operator);
        this.formatExpression(node.operand);
    }

    formatCallExpression(node) {
        this.formatExpression(node.callee);
        this.addText('(');
        
        if (node.arguments && node.arguments.length > 0) {
            for (let i = 0; i < node.arguments.length; i++) {
                if (i > 0) {
                    this.addText(',');
                    if (this.options.spaceAfterCommas) {
                        this.addText(' ');
                    }
                }
                this.formatExpression(node.arguments[i]);
            }
        }
        
        this.addText(')');
    }

    formatMemberExpression(node) {
        this.formatExpression(node.object);
        this.addText('.');
        this.formatExpression(node.property);
    }

    formatLiteral(node) {
        if (typeof node.value === 'string') {
            this.addText('"' + node.value + '"');
        } else {
            this.addText(String(node.value));
        }
    }

    formatListExpression(node) {
        this.addText('[');
        
        if (node.elements && node.elements.length > 0) {
            for (let i = 0; i < node.elements.length; i++) {
                if (i > 0) {
                    this.addText(',');
                    if (this.options.spaceAfterCommas) {
                        this.addText(' ');
                    }
                }
                this.formatExpression(node.elements[i]);
            }
        }
        
        this.addText(']');
    }

    formatDictionaryExpression(node) {
        this.addText('{');
        
        if (node.pairs && node.pairs.length > 0) {
            for (let i = 0; i < node.pairs.length; i++) {
                if (i > 0) {
                    this.addText(',');
                    if (this.options.spaceAfterCommas) {
                        this.addText(' ');
                    }
                }
                
                const pair = node.pairs[i];
                this.formatExpression(pair.key);
                this.addText(': ');
                this.formatExpression(pair.value);
            }
        }
        
        this.addText('}');
    }

    formatLambdaExpression(node) {
        this.addText('(');
        
        if (node.params && node.params.length > 0) {
            for (let i = 0; i < node.params.length; i++) {
                if (i > 0) {
                    this.addText(', ');
                }
                this.addText(node.params[i]?.lexeme || node.params[i]);
            }
        }
        
        this.addText(') => ');
        this.formatExpression(node.body);
    }

    formatGenericStatement(node) {
        // Fallback for unsupported node types
        this.addIndent();
        this.addText(`# [${node.constructor.name}]`);
        this.addNewline();
    }

    formatBlockContent(block) {
        if (Array.isArray(block)) {
            for (const stmt of block) {
                this.formatStatement(stmt);
            }
        } else if (block && block.statements) {
            for (const stmt of block.statements) {
                this.formatStatement(stmt);
            }
        } else if (block) {
            this.formatStatement(block);
        }
    }

    // Utility methods for output manipulation
    addIndent() {
        const indentStr = this.options.indentType === 'tabs' 
            ? '\t'.repeat(this.currentIndentLevel)
            : ' '.repeat(this.currentIndentLevel * this.options.indentSize);
        
        this.output.push(indentStr);
    }

    addText(text) {
        this.output.push(text);
    }

    addNewline() {
        this.output.push('\n');
    }

    addEmptyLines(count) {
        for (let i = 0; i < count; i++) {
            this.addNewline();
        }
    }

    increaseIndent() {
        this.currentIndentLevel++;
    }

    decreaseIndent() {
        this.currentIndentLevel = Math.max(0, this.currentIndentLevel - 1);
    }

    addStatementSpacing(currentStmt, nextStmt) {
        const currentType = currentStmt.constructor.name;
        const nextType = nextStmt.constructor.name;

        // Add extra spacing between classes
        if (currentType === 'ClassDeclarationNode' || nextType === 'ClassDeclarationNode') {
            this.addEmptyLines(this.options.emptyLinesBetweenClasses);
        }
        // Add spacing between functions
        else if (currentType === 'FunctionDeclarationNode' || nextType === 'FunctionDeclarationNode') {
            this.addEmptyLines(this.options.emptyLinesBetweenFunctions);
        }
        // Default single newline
        else {
            this.addNewline();
        }
    }

    // Post-processing for final cleanup
    postProcess(code) {
        let processed = code;

        // Remove extra empty lines (more than 2 consecutive)
        processed = processed.replace(/\n{3,}/g, '\n\n');

        // Trim trailing whitespace
        if (this.options.trimTrailingWhitespace) {
            processed = processed.replace(/[ \t]+$/gm, '');
        }

        // Ensure final newline
        if (this.options.insertFinalNewline && !processed.endsWith('\n')) {
            processed += '\n';
        }

        return processed;
    }

    // Basic formatting when AST parsing fails
    basicFormat(code) {
        const lines = code.split('\n');
        const formatted = [];
        let indentLevel = 0;

        for (const line of lines) {
            const trimmed = line.trim();
            
            if (!trimmed || trimmed.startsWith('#')) {
                formatted.push(trimmed);
                continue;
            }

            // Decrease indent for closing keywords
            if (trimmed === 'comet:' || trimmed === 'eclipse' || trimmed === 'cosmos:') {
                indentLevel = Math.max(0, indentLevel - 1);
            }

            // Add indented line
            const indent = ' '.repeat(indentLevel * this.options.indentSize);
            formatted.push(indent + trimmed);

            // Increase indent after opening keywords
            if (trimmed.endsWith(':') && 
                (trimmed.startsWith('orbit ') || trimmed.startsWith('galaxy ') || 
                 trimmed.startsWith('nebula ') || trimmed.startsWith('void ') || 
                 trimmed.startsWith('nova:') || trimmed.includes('comet:'))) {
                indentLevel++;
            }
        }

        return formatted.join('\n') + (this.options.insertFinalNewline ? '\n' : '');
    }

    // Format and write to file
    formatAndSave(inputPath, outputPath = null) {
        const formatted = this.formatFile(inputPath);
        const targetPath = outputPath || inputPath;
        
        fs.writeFileSync(targetPath, formatted, 'utf8');
        console.log(`✨ Formatted: ${targetPath}`);
    }
}

module.exports = QuasarFormatter;