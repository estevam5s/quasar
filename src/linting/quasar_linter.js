/**
 * Quasar Language Linter
 * Analisa código Quasar para detectar problemas e sugerir melhorias
 */

const fs = require('fs');
const path = require('path');
const Lexer = require('../lexer/lexer');
const Parser = require('../parser/parser');

class QuasarLinter {
    constructor() {
        this.rules = new Map();
        this.issues = [];
        this.currentFile = null;
        
        this.initializeRules();
    }

    initializeRules() {
        // Naming conventions
        this.addRule('variable-naming', {
            message: 'Variable names should use snake_case',
            severity: 'warning',
            check: (node) => {
                if (node.constructor.name === 'VariableDeclarationNode') {
                    const varName = node.name.lexeme || node.name;
                    if (!/^[a-z][a-z0-9_]*$/.test(varName)) {
                        return `Variable '${varName}' should use snake_case naming`;
                    }
                }
                return null;
            }
        });

        this.addRule('function-naming', {
            message: 'Function names should use snake_case',
            severity: 'warning',
            check: (node) => {
                if (node.constructor.name === 'FunctionDeclarationNode') {
                    const funcName = node.name.lexeme || node.name;
                    if (!/^[a-z][a-z0-9_]*$/.test(funcName)) {
                        return `Function '${funcName}' should use snake_case naming`;
                    }
                }
                return null;
            }
        });

        this.addRule('class-naming', {
            message: 'Class names should use PascalCase',
            severity: 'warning',
            check: (node) => {
                if (node.constructor.name === 'ClassDeclarationNode') {
                    const className = node.name.lexeme || node.name;
                    if (!/^[A-Z][a-zA-Z0-9]*$/.test(className)) {
                        return `Class '${className}' should use PascalCase naming`;
                    }
                }
                return null;
            }
        });

        // Code complexity
        this.addRule('function-length', {
            message: 'Functions should not be too long',
            severity: 'warning',
            check: (node) => {
                if (node.constructor.name === 'FunctionDeclarationNode') {
                    const bodyLength = this.countStatements(node.body);
                    if (bodyLength > 50) {
                        const funcName = node.name.lexeme || node.name;
                        return `Function '${funcName}' has ${bodyLength} statements, consider breaking it down (max: 50)`;
                    }
                }
                return null;
            }
        });

        this.addRule('cyclomatic-complexity', {
            message: 'Function complexity is too high',
            severity: 'error',
            check: (node) => {
                if (node.constructor.name === 'FunctionDeclarationNode') {
                    const complexity = this.calculateComplexity(node.body);
                    if (complexity > 10) {
                        const funcName = node.name.lexeme || node.name;
                        return `Function '${funcName}' has complexity ${complexity}, should be <= 10`;
                    }
                }
                return null;
            }
        });

        // Code quality
        this.addRule('unused-variables', {
            message: 'Variable declared but never used',
            severity: 'warning',
            check: (node, context) => {
                // This would require a full AST analysis with scope tracking
                // Simplified implementation for demonstration
                return null;
            }
        });

        this.addRule('magic-numbers', {
            message: 'Avoid magic numbers, use named constants',
            severity: 'info',
            check: (node) => {
                if (node.constructor.name === 'LiteralNode' && typeof node.value === 'number') {
                    if (node.value > 1 && node.value !== 10 && node.value !== 100 && node.value !== 1000) {
                        return `Consider using a named constant instead of magic number ${node.value}`;
                    }
                }
                return null;
            }
        });

        // Error handling
        this.addRule('try-catch-required', {
            message: 'Consider adding error handling',
            severity: 'info',
            check: (node) => {
                if (node.constructor.name === 'CallExpressionNode') {
                    const funcName = node.callee?.name || node.callee?.lexeme;
                    const riskyFunctions = ['divide', 'parse', 'open', 'connect'];
                    if (riskyFunctions.includes(funcName)) {
                        return `Consider wrapping '${funcName}' call in nova/eclipse block`;
                    }
                }
                return null;
            }
        });

        // Performance
        this.addRule('nested-loops', {
            message: 'Nested loops may cause performance issues',
            severity: 'warning',
            check: (node, context) => {
                if (node.constructor.name === 'WhileStatementNode' || node.constructor.name === 'ForStatementNode') {
                    const depth = this.getLoopNestingDepth(node, context);
                    if (depth >= 3) {
                        return `Loop nesting depth is ${depth}, consider optimization`;
                    }
                }
                return null;
            }
        });

        // Security
        this.addRule('eval-usage', {
            message: 'Avoid using eval-like functions',
            severity: 'error',
            check: (node) => {
                if (node.constructor.name === 'CallExpressionNode') {
                    const funcName = node.callee?.name || node.callee?.lexeme;
                    if (funcName === 'eval' || funcName === 'execute') {
                        return `Avoid using '${funcName}' as it can be a security risk`;
                    }
                }
                return null;
            }
        });
    }

    addRule(name, rule) {
        this.rules.set(name, rule);
    }

    removeRule(name) {
        this.rules.delete(name);
    }

    lintFile(filepath) {
        this.currentFile = filepath;
        this.issues = [];

        if (!fs.existsSync(filepath)) {
            throw new Error(`File not found: ${filepath}`);
        }

        const content = fs.readFileSync(filepath, 'utf8');
        
        try {
            const lexer = new Lexer(content);
            const tokens = lexer.scanTokens();
            const parser = new Parser(tokens);
            const ast = parser.parse();

            this.analyzeAST(ast);
            
        } catch (error) {
            this.addIssue({
                rule: 'syntax-error',
                severity: 'error',
                message: `Syntax error: ${error.message}`,
                line: error.line || 1,
                column: error.column || 1
            });
        }

        return this.getIssues();
    }

    lintCode(code, filename = 'input') {
        this.currentFile = filename;
        this.issues = [];

        try {
            const lexer = new Lexer(code);
            const tokens = lexer.scanTokens();
            const parser = new Parser(tokens);
            const ast = parser.parse();

            this.analyzeAST(ast);
            
        } catch (error) {
            this.addIssue({
                rule: 'syntax-error',
                severity: 'error',
                message: `Syntax error: ${error.message}`,
                line: error.line || 1,
                column: error.column || 1
            });
        }

        return this.getIssues();
    }

    analyzeAST(ast) {
        this.traverseNode(ast, null);
    }

    traverseNode(node, context = {}) {
        if (!node) return;

        // Apply all rules to current node
        for (const [ruleName, rule] of this.rules) {
            const issue = rule.check(node, context);
            if (issue) {
                this.addIssue({
                    rule: ruleName,
                    severity: rule.severity,
                    message: issue,
                    line: node.line || 1,
                    column: node.column || 1,
                    node: node.constructor.name
                });
            }
        }

        // Recursively traverse child nodes
        this.traverseChildren(node, context);
    }

    traverseChildren(node, context) {
        const newContext = { ...context, parent: node };

        if (node.statements) {
            for (const stmt of node.statements) {
                this.traverseNode(stmt, newContext);
            }
        }

        if (node.body) {
            if (Array.isArray(node.body)) {
                for (const stmt of node.body) {
                    this.traverseNode(stmt, newContext);
                }
            } else {
                this.traverseNode(node.body, newContext);
            }
        }

        // Handle specific node types
        if (node.constructor.name === 'IfStatementNode') {
            this.traverseNode(node.condition, newContext);
            this.traverseNode(node.thenBranch, newContext);
            if (node.elseBranch) {
                this.traverseNode(node.elseBranch, newContext);
            }
        }

        if (node.constructor.name === 'WhileStatementNode' || node.constructor.name === 'ForStatementNode') {
            this.traverseNode(node.condition, newContext);
            this.traverseNode(node.body, { ...newContext, inLoop: true });
        }

        if (node.constructor.name === 'BinaryExpressionNode') {
            this.traverseNode(node.left, newContext);
            this.traverseNode(node.right, newContext);
        }

        if (node.constructor.name === 'CallExpressionNode') {
            this.traverseNode(node.callee, newContext);
            if (node.arguments) {
                for (const arg of node.arguments) {
                    this.traverseNode(arg, newContext);
                }
            }
        }
    }

    addIssue(issue) {
        this.issues.push({
            file: this.currentFile,
            ...issue
        });
    }

    getIssues() {
        return this.issues.slice(); // Return copy
    }

    countStatements(node) {
        if (!node) return 0;
        
        if (Array.isArray(node)) {
            return node.length;
        }

        if (node.statements) {
            return node.statements.length;
        }

        return 1;
    }

    calculateComplexity(node) {
        if (!node) return 1;

        let complexity = 1; // Base complexity

        this.traverseForComplexity(node, (n) => {
            const nodeType = n.constructor.name;
            
            // Add complexity for decision points
            if (['IfStatementNode', 'WhileStatementNode', 'ForStatementNode', 'CaseNode'].includes(nodeType)) {
                complexity++;
            }
            
            // Add complexity for logical operators
            if (nodeType === 'BinaryExpressionNode') {
                const operator = n.operator?.type || n.operator;
                if (operator === 'AND' || operator === 'OR') {
                    complexity++;
                }
            }
        });

        return complexity;
    }

    traverseForComplexity(node, callback) {
        if (!node) return;

        callback(node);

        // Recursively traverse
        if (node.statements) {
            for (const stmt of node.statements) {
                this.traverseForComplexity(stmt, callback);
            }
        }

        if (node.body) {
            if (Array.isArray(node.body)) {
                for (const stmt of node.body) {
                    this.traverseForComplexity(stmt, callback);
                }
            } else {
                this.traverseForComplexity(node.body, callback);
            }
        }

        if (node.condition) {
            this.traverseForComplexity(node.condition, callback);
        }

        if (node.left) this.traverseForComplexity(node.left, callback);
        if (node.right) this.traverseForComplexity(node.right, callback);
    }

    getLoopNestingDepth(node, context) {
        let depth = 1;
        let current = context?.parent;

        while (current) {
            if (['WhileStatementNode', 'ForStatementNode'].includes(current.constructor.name)) {
                depth++;
            }
            current = current.parent;
        }

        return depth;
    }

    // Generate lint report
    generateReport(format = 'text') {
        if (format === 'json') {
            return JSON.stringify(this.issues, null, 2);
        }

        if (format === 'html') {
            return this.generateHTMLReport();
        }

        // Text format (default)
        return this.generateTextReport();
    }

    generateTextReport() {
        const issues = this.getIssues();
        
        if (issues.length === 0) {
            return '✅ No linting issues found!';
        }

        const grouped = this.groupIssuesBySeverity(issues);
        let report = '📋 Quasar Lint Report\n';
        report += '====================\n\n';

        for (const [severity, severityIssues] of Object.entries(grouped)) {
            if (severityIssues.length === 0) continue;

            const icon = severity === 'error' ? '❌' : severity === 'warning' ? '⚠️' : 'ℹ️';
            report += `${icon} ${severity.toUpperCase()} (${severityIssues.length})\n`;
            report += '─'.repeat(20) + '\n';

            for (const issue of severityIssues) {
                report += `  ${issue.file}:${issue.line}:${issue.column}\n`;
                report += `    ${issue.message}\n`;
                report += `    Rule: ${issue.rule}\n\n`;
            }
        }

        const summary = this.getSummary(issues);
        report += '📊 Summary\n';
        report += '==========\n';
        report += `Errors: ${summary.errors}\n`;
        report += `Warnings: ${summary.warnings}\n`;
        report += `Info: ${summary.info}\n`;
        report += `Total Issues: ${summary.total}\n`;

        return report;
    }

    generateHTMLReport() {
        const issues = this.getIssues();
        const summary = this.getSummary(issues);
        
        return `
<!DOCTYPE html>
<html>
<head>
    <title>Quasar Lint Report</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { background-color: #f8f9fa; padding: 20px; border-radius: 5px; }
        .summary { display: flex; gap: 20px; margin: 20px 0; }
        .metric { background-color: #e9ecef; padding: 15px; border-radius: 5px; text-align: center; }
        .issue { margin: 10px 0; padding: 15px; border-left: 4px solid; border-radius: 5px; }
        .error { border-color: #dc3545; background-color: #f8d7da; }
        .warning { border-color: #ffc107; background-color: #fff3cd; }
        .info { border-color: #17a2b8; background-color: #d1ecf1; }
        .issue-header { font-weight: bold; }
        .issue-details { color: #6c757d; font-size: 0.9em; }
    </style>
</head>
<body>
    <div class="header">
        <h1>📋 Quasar Lint Report</h1>
        <p>Generated on ${new Date().toLocaleString()}</p>
    </div>
    
    <div class="summary">
        <div class="metric">
            <h3>Errors</h3>
            <div style="font-size: 24px; color: #dc3545;">${summary.errors}</div>
        </div>
        <div class="metric">
            <h3>Warnings</h3>
            <div style="font-size: 24px; color: #ffc107;">${summary.warnings}</div>
        </div>
        <div class="metric">
            <h3>Info</h3>
            <div style="font-size: 24px; color: #17a2b8;">${summary.info}</div>
        </div>
        <div class="metric">
            <h3>Total</h3>
            <div style="font-size: 24px;">${summary.total}</div>
        </div>
    </div>
    
    <div class="issues">
        ${issues.map(issue => `
            <div class="issue ${issue.severity}">
                <div class="issue-header">${issue.message}</div>
                <div class="issue-details">
                    ${issue.file}:${issue.line}:${issue.column} | Rule: ${issue.rule}
                </div>
            </div>
        `).join('')}
    </div>
</body>
</html>`;
    }

    groupIssuesBySeverity(issues) {
        return {
            error: issues.filter(i => i.severity === 'error'),
            warning: issues.filter(i => i.severity === 'warning'),
            info: issues.filter(i => i.severity === 'info')
        };
    }

    getSummary(issues) {
        return {
            errors: issues.filter(i => i.severity === 'error').length,
            warnings: issues.filter(i => i.severity === 'warning').length,
            info: issues.filter(i => i.severity === 'info').length,
            total: issues.length
        };
    }
}

module.exports = QuasarLinter;