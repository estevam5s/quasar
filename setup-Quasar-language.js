#!/usr/bin/env node

/**
 * Quasar Language Setup Script
 * Cria toda a estrutura da linguagem de programação Quasar
 * Linguagem baseada em indentação com sintaxe cósmica
 */

const fs = require('fs');
const path = require('path');

console.log('🌌 Iniciando criação da linguagem Quasar...');
console.log('==============================================');

// Função para criar diretórios
function createDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`📁 Criado: ${dirPath}`);
    }
}

// Função para criar arquivos
function createFile(filePath, content) {
    fs.writeFileSync(filePath, content);
    console.log(`📄 Criado: ${filePath}`);
}

// Criar estrutura de diretórios
const dirs = [
    'src',
    'src/lexer',
    'src/parser',
    'src/interpreter',
    'src/runtime',
    'src/stdlib',
    'src/modules',
    'examples',
    'tests',
    'docs',
    'tools',
    'bin'
];

dirs.forEach(createDir);

// =============================================================================
// TOKENS E LEXER
// =============================================================================

const tokensContent = `/**
 * Quasar Language Tokens
 * Definições de tokens para a linguagem Quasar
 */

const TokenType = {
    // Literais
    NUMBER: 'NUMBER',
    STRING: 'STRING',
    BOOLEAN: 'BOOLEAN',
    NULL: 'NULL',
    IDENTIFIER: 'IDENTIFIER',

    // Keywords principais (cósmicos)
    STAR: 'STAR',           // Declarar variáveis (como let/var)
    ORBIT: 'ORBIT',         // Função
    GALAXY: 'GALAXY',       // Classe
    NEBULA: 'NEBULA',       // If
    COMET: 'COMET',         // Else
    VOID: 'VOID',           // While
    SPIN: 'SPIN',           // For
    WARP: 'WARP',           // Return
    EMIT: 'EMIT',           // Print
    NOVA: 'NOVA',           // Try
    ECLIPSE: 'ECLIPSE',     // Except
    COSMOS: 'COSMOS',       // Finally
    QUANTUM: 'QUANTUM',     // Import
    DIMENSION: 'DIMENSION', // From
    ENERGY: 'ENERGY',       // True
    MATTER: 'MATTER',       // False
    SPACE: 'SPACE',         // None/null
    SELF: 'SELF',          // Self
    SUPER: 'SUPER',        // Super

    // Operadores
    PLUS: 'PLUS',
    MINUS: 'MINUS',
    STAR_OP: 'STAR_OP',     // * (operador, não keyword)
    SLASH: 'SLASH',
    POWER: 'POWER',         // **
    MODULO: 'MODULO',       // %

    // Comparação
    EQUAL: 'EQUAL',         // ==
    NOT_EQUAL: 'NOT_EQUAL', // !=
    LESS: 'LESS',           // 
    LESS_EQUAL: 'LESS_EQUAL', // <=
    GREATER: 'GREATER',     // >
    GREATER_EQUAL: 'GREATER_EQUAL', // >=

    // Lógicos
    AND: 'AND',
    OR: 'OR',
    NOT: 'NOT',

    // Atribuição
    ASSIGN: 'ASSIGN',       // =
    PLUS_ASSIGN: 'PLUS_ASSIGN',     // +=
    MINUS_ASSIGN: 'MINUS_ASSIGN',   // -=

    // Delimitadores
    LEFT_PAREN: 'LEFT_PAREN',       // (
    RIGHT_PAREN: 'RIGHT_PAREN',     // )
    LEFT_BRACKET: 'LEFT_BRACKET',   // [
    RIGHT_BRACKET: 'RIGHT_BRACKET', // ]
    LEFT_BRACE: 'LEFT_BRACE',       // {
    RIGHT_BRACE: 'RIGHT_BRACE',     // }
    COMMA: 'COMMA',
    DOT: 'DOT',
    COLON: 'COLON',
    ARROW: 'ARROW',         // ->

    // Especiais
    NEWLINE: 'NEWLINE',
    INDENT: 'INDENT',
    DEDENT: 'DEDENT',
    EOF: 'EOF'
};

class Token {
    constructor(type, lexeme, literal, line) {
        this.type = type;
        this.lexeme = lexeme;
        this.literal = literal;
        this.line = line;
    }

    toString() {
        return \`Token(\${this.type}, \${this.lexeme}, \${this.literal})\`;
    }
}

module.exports = { TokenType, Token };
`;

createFile('src/lexer/tokens.js', tokensContent);

// =============================================================================
// LEXER
// =============================================================================

const lexerContent = `/**
 * Quasar Language Lexer
 * Análise lexical da linguagem Quasar
 */

const { TokenType, Token } = require('./tokens');

class Lexer {
    constructor(source) {
        this.source = source;
        this.tokens = [];
        this.start = 0;
        this.current = 0;
        this.line = 1;
        this.indentStack = [0]; // Stack de indentação
        this.atLineStart = true;

        // Keywords da linguagem Quasar (cósmicas)
        this.keywords = new Map([
            ['star', TokenType.STAR],
            ['orbit', TokenType.ORBIT],
            ['galaxy', TokenType.GALAXY],
            ['nebula', TokenType.NEBULA],
            ['comet', TokenType.COMET],
            ['void', TokenType.VOID],
            ['spin', TokenType.SPIN],
            ['warp', TokenType.WARP],
            ['emit', TokenType.EMIT],
            ['nova', TokenType.NOVA],
            ['eclipse', TokenType.ECLIPSE],
            ['cosmos', TokenType.COSMOS],
            ['quantum', TokenType.QUANTUM],
            ['dimension', TokenType.DIMENSION],
            ['energy', TokenType.ENERGY],
            ['matter', TokenType.MATTER],
            ['space', TokenType.SPACE],
            ['self', TokenType.SELF],
            ['super', TokenType.SUPER],
            ['and', TokenType.AND],
            ['or', TokenType.OR],
            ['not', TokenType.NOT]
        ]);
    }

    scanTokens() {
        while (!this.isAtEnd()) {
            this.start = this.current;
            this.scanToken();
        }

        // Adicionar DEDENT para todos os níveis restantes
        while (this.indentStack.length > 1) {
            this.indentStack.pop();
            this.tokens.push(new Token(TokenType.DEDENT, '', null, this.line));
        }

        this.tokens.push(new Token(TokenType.EOF, '', null, this.line));
        return this.tokens;
    }

    isAtEnd() {
        return this.current >= this.source.length;
    }

    scanToken() {
        const c = this.advance();

        // Tratar indentação no início de linha
        if (this.atLineStart) {
            this.handleIndentation();
            return;
        }

        switch (c) {
            case ' ':
            case '\\r':
            case '\\t':
                // Ignorar whitespace (exceto no início da linha)
                break;
            case '\\n':
                this.addToken(TokenType.NEWLINE);
                this.line++;
                this.atLineStart = true;
                break;
            case '#':
                // Comentário - pular até o final da linha
                while (this.peek() != '\\n' && !this.isAtEnd()) this.advance();
                break;
            case '(':
                this.addToken(TokenType.LEFT_PAREN);
                break;
            case ')':
                this.addToken(TokenType.RIGHT_PAREN);
                break;
            case '[':
                this.addToken(TokenType.LEFT_BRACKET);
                break;
            case ']':
                this.addToken(TokenType.RIGHT_BRACKET);
                break;
            case '{':
                this.addToken(TokenType.LEFT_BRACE);
                break;
            case '}':
                this.addToken(TokenType.RIGHT_BRACE);
                break;
            case ',':
                this.addToken(TokenType.COMMA);
                break;
            case '.':
                this.addToken(TokenType.DOT);
                break;
            case ':':
                this.addToken(TokenType.COLON);
                break;
            case '+':
                this.addToken(this.match('=') ? TokenType.PLUS_ASSIGN : TokenType.PLUS);
                break;
            case '-':
                if (this.match('=')) {
                    this.addToken(TokenType.MINUS_ASSIGN);
                } else if (this.match('>')) {
                    this.addToken(TokenType.ARROW);
                } else {
                    this.addToken(TokenType.MINUS);
                }
                break;
            case '/':
                this.addToken(TokenType.SLASH);
                break;
            case '%':
                this.addToken(TokenType.MODULO);
                break;
            case '*':
                if (this.match('*')) {
                    this.addToken(TokenType.POWER);
                } else {
                    this.addToken(TokenType.STAR_OP);
                }
                break;
            case '!':
                this.addToken(this.match('=') ? TokenType.NOT_EQUAL : TokenType.NOT);
                break;
            case '=':
                this.addToken(this.match('=') ? TokenType.EQUAL : TokenType.ASSIGN);
                break;
            case '<':
                this.addToken(this.match('=') ? TokenType.LESS_EQUAL : TokenType.LESS);
                break;
            case '>':
                this.addToken(this.match('=') ? TokenType.GREATER_EQUAL : TokenType.GREATER);
                break;
            case '"':
            case "'":
                this.string(c);
                break;
            default:
                if (this.isDigit(c)) {
                    this.number();
                } else if (this.isAlpha(c)) {
                    this.identifier();
                } else {
                    throw new Error(\`Unexpected character: \${c} at line \${this.line}\`);
                }
                break;
        }
    }

    handleIndentation() {
        let indent = 0;
        
        // Contar espaços/tabs no início da linha
        while (!this.isAtEnd() && (this.peek() === ' ' || this.peek() === '\\t')) {
            if (this.peek() === ' ') {
                indent++;
            } else {
                indent += 4; // Tab = 4 espaços
            }
            this.advance();
        }

        // Se linha vazia ou comentário, ignorar indentação
        if (this.isAtEnd() || this.peek() === '\\n' || this.peek() === '#') {
            this.atLineStart = false;
            return;
        }

        const currentIndent = this.indentStack[this.indentStack.length - 1];

        if (indent > currentIndent) {
            // Maior indentação - INDENT
            this.indentStack.push(indent);
            this.addToken(TokenType.INDENT);
        } else if (indent < currentIndent) {
            // Menor indentação - DEDENT(s)
            while (this.indentStack.length > 1 && this.indentStack[this.indentStack.length - 1] > indent) {
                this.indentStack.pop();
                this.addToken(TokenType.DEDENT);
            }
            
            if (this.indentStack[this.indentStack.length - 1] !== indent) {
                throw new Error(\`Indentation error at line \${this.line}\`);
            }
        }

        this.atLineStart = false;
    }

    advance() {
        return this.source.charAt(this.current++);
    }

    match(expected) {
        if (this.isAtEnd()) return false;
        if (this.source.charAt(this.current) !== expected) return false;

        this.current++;
        return true;
    }

    peek() {
        if (this.isAtEnd()) return '\\0';
        return this.source.charAt(this.current);
    }

    peekNext() {
        if (this.current + 1 >= this.source.length) return '\\0';
        return this.source.charAt(this.current + 1);
    }

    string(quote) {
        while (this.peek() !== quote && !this.isAtEnd()) {
            if (this.peek() === '\\n') this.line++;
            this.advance();
        }

        if (this.isAtEnd()) {
            throw new Error(\`Unterminated string at line \${this.line}\`);
        }

        // Closing quote
        this.advance();

        // Trim quotes
        const value = this.source.substring(this.start + 1, this.current - 1);
        this.addToken(TokenType.STRING, value);
    }

    number() {
        while (this.isDigit(this.peek())) this.advance();

        // Look for decimal part
        if (this.peek() === '.' && this.isDigit(this.peekNext())) {
            this.advance(); // Consume the '.'
            while (this.isDigit(this.peek())) this.advance();
        }

        const value = parseFloat(this.source.substring(this.start, this.current));
        this.addToken(TokenType.NUMBER, value);
    }

    identifier() {
        while (this.isAlphaNumeric(this.peek())) this.advance();

        const text = this.source.substring(this.start, this.current);
        const type = this.keywords.get(text) || TokenType.IDENTIFIER;
        
        let literal = null;
        if (type === TokenType.ENERGY) literal = true;
        if (type === TokenType.MATTER) literal = false;
        if (type === TokenType.SPACE) literal = null;

        this.addToken(type, literal);
    }

    isDigit(c) {
        return c >= '0' && c <= '9';
    }

    isAlpha(c) {
        return (c >= 'a' && c <= 'z') ||
               (c >= 'A' && c <= 'Z') ||
               c === '_';
    }

    isAlphaNumeric(c) {
        return this.isAlpha(c) || this.isDigit(c);
    }

    addToken(type, literal = null) {
        const text = this.source.substring(this.start, this.current);
        this.tokens.push(new Token(type, text, literal, this.line));
    }
}

module.exports = Lexer;
`;

createFile('src/lexer/lexer.js', lexerContent);

// =============================================================================
// AST NODES
// =============================================================================

const astContent = `/**
 * Quasar Language AST Nodes
 * Abstract Syntax Tree node definitions
 */

// Base class for all AST nodes
class ASTNode {
    accept(visitor) {
        const methodName = \`visit\${this.constructor.name}\`;
        return visitor[methodName](this);
    }
}

// Program root
class ProgramNode extends ASTNode {
    constructor(statements) {
        super();
        this.statements = statements;
    }
}

// Statements
class ExpressionStatementNode extends ASTNode {
    constructor(expression) {
        super();
        this.expression = expression;
    }
}

class VariableDeclarationNode extends ASTNode {
    constructor(name, initializer) {
        super();
        this.name = name;
        this.initializer = initializer;
    }
}

class FunctionDeclarationNode extends ASTNode {
    constructor(name, params, body) {
        super();
        this.name = name;
        this.params = params;
        this.body = body;
    }
}

class ClassDeclarationNode extends ASTNode {
    constructor(name, superclass, methods) {
        super();
        this.name = name;
        this.superclass = superclass;
        this.methods = methods;
    }
}

class IfStatementNode extends ASTNode {
    constructor(condition, thenBranch, elseBranch) {
        super();
        this.condition = condition;
        this.thenBranch = thenBranch;
        this.elseBranch = elseBranch;
    }
}

class WhileStatementNode extends ASTNode {
    constructor(condition, body) {
        super();
        this.condition = condition;
        this.body = body;
    }
}

class ForStatementNode extends ASTNode {
    constructor(initializer, condition, increment, body) {
        super();
        this.initializer = initializer;
        this.condition = condition;
        this.increment = increment;
        this.body = body;
    }
}

class ReturnStatementNode extends ASTNode {
    constructor(value) {
        super();
        this.value = value;
    }
}

class EmitStatementNode extends ASTNode {
    constructor(expression) {
        super();
        this.expression = expression;
    }
}

class BlockStatementNode extends ASTNode {
    constructor(statements) {
        super();
        this.statements = statements;
    }
}

class ImportStatementNode extends ASTNode {
    constructor(module, names, alias) {
        super();
        this.module = module;
        this.names = names; // Array of imported names
        this.alias = alias;
    }
}

class TryStatementNode extends ASTNode {
    constructor(tryBlock, catchBlock, catchVariable, finallyBlock) {
        super();
        this.tryBlock = tryBlock;
        this.catchBlock = catchBlock;
        this.catchVariable = catchVariable;
        this.finallyBlock = finallyBlock;
    }
}

// Expressions
class BinaryExpressionNode extends ASTNode {
    constructor(left, operator, right) {
        super();
        this.left = left;
        this.operator = operator;
        this.right = right;
    }
}

class UnaryExpressionNode extends ASTNode {
    constructor(operator, right) {
        super();
        this.operator = operator;
        this.right = right;
    }
}

class CallExpressionNode extends ASTNode {
    constructor(callee, args) {
        super();
        this.callee = callee;
        this.args = args;
    }
}

class MemberExpressionNode extends ASTNode {
    constructor(object, property, computed) {
        super();
        this.object = object;
        this.property = property;
        this.computed = computed; // true for obj[prop], false for obj.prop
    }
}

class AssignmentExpressionNode extends ASTNode {
    constructor(name, operator, value) {
        super();
        this.name = name;
        this.operator = operator;
        this.value = value;
    }
}

class LiteralNode extends ASTNode {
    constructor(value) {
        super();
        this.value = value;
    }
}

class IdentifierNode extends ASTNode {
    constructor(name) {
        super();
        this.name = name;
    }
}

class ListExpressionNode extends ASTNode {
    constructor(elements) {
        super();
        this.elements = elements;
    }
}

class DictionaryExpressionNode extends ASTNode {
    constructor(pairs) {
        super();
        this.pairs = pairs; // Array of {key, value}
    }
}

class LambdaExpressionNode extends ASTNode {
    constructor(params, body) {
        super();
        this.params = params;
        this.body = body;
    }
}

class ComprehensionExpressionNode extends ASTNode {
    constructor(expression, variable, iterable, condition) {
        super();
        this.expression = expression;
        this.variable = variable;
        this.iterable = iterable;
        this.condition = condition; // optional
    }
}

module.exports = {
    ASTNode,
    ProgramNode,
    ExpressionStatementNode,
    VariableDeclarationNode,
    FunctionDeclarationNode,
    ClassDeclarationNode,
    IfStatementNode,
    WhileStatementNode,
    ForStatementNode,
    ReturnStatementNode,
    EmitStatementNode,
    BlockStatementNode,
    ImportStatementNode,
    TryStatementNode,
    BinaryExpressionNode,
    UnaryExpressionNode,
    CallExpressionNode,
    MemberExpressionNode,
    AssignmentExpressionNode,
    LiteralNode,
    IdentifierNode,
    ListExpressionNode,
    DictionaryExpressionNode,
    LambdaExpressionNode,
    ComprehensionExpressionNode
};
`;

createFile('src/parser/ast.js', astContent);

// =============================================================================
// PARSER
// =============================================================================

const parserContent = `/**
 * Quasar Language Parser
 * Recursive descent parser for Quasar language
 */

const { TokenType } = require('../lexer/tokens');
const {
    ProgramNode,
    ExpressionStatementNode,
    VariableDeclarationNode,
    FunctionDeclarationNode,
    ClassDeclarationNode,
    IfStatementNode,
    WhileStatementNode,
    ForStatementNode,
    ReturnStatementNode,
    EmitStatementNode,
    BlockStatementNode,
    ImportStatementNode,
    TryStatementNode,
    BinaryExpressionNode,
    UnaryExpressionNode,
    CallExpressionNode,
    MemberExpressionNode,
    AssignmentExpressionNode,
    LiteralNode,
    IdentifierNode,
    ListExpressionNode,
    DictionaryExpressionNode,
    LambdaExpressionNode,
    ComprehensionExpressionNode
} = require('./ast');

class Parser {
    constructor(tokens) {
        this.tokens = tokens;
        this.current = 0;
    }

    parse() {
        const statements = [];
        
        // Skip initial newlines
        this.skipNewlines();
        
        while (!this.isAtEnd()) {
            try {
                const stmt = this.statement();
                if (stmt) statements.push(stmt);
                this.skipNewlines();
            } catch (error) {
                this.synchronize();
                throw error;
            }
        }
        
        return new ProgramNode(statements);
    }

    // Statements
    statement() {
        if (this.match(TokenType.STAR)) return this.variableDeclaration();
        if (this.match(TokenType.ORBIT)) return this.functionDeclaration();
        if (this.match(TokenType.GALAXY)) return this.classDeclaration();
        if (this.match(TokenType.NEBULA)) return this.ifStatement();
        if (this.match(TokenType.VOID)) return this.whileStatement();
        if (this.match(TokenType.SPIN)) return this.forStatement();
        if (this.match(TokenType.WARP)) return this.returnStatement();
        if (this.match(TokenType.EMIT)) return this.emitStatement();
        if (this.match(TokenType.QUANTUM)) return this.importStatement();
        if (this.match(TokenType.NOVA)) return this.tryStatement();

        return this.expressionStatement();
    }

    variableDeclaration() {
        const name = this.consume(TokenType.IDENTIFIER, "Expected variable name");
        
        let initializer = null;
        if (this.match(TokenType.ASSIGN)) {
            initializer = this.expression();
        }
        
        return new VariableDeclarationNode(name, initializer);
    }

    functionDeclaration() {
        const name = this.consume(TokenType.IDENTIFIER, "Expected function name");
        
        this.consume(TokenType.LEFT_PAREN, "Expected '(' after function name");
        
        const params = [];
        if (!this.check(TokenType.RIGHT_PAREN)) {
            do {
                params.push(this.consume(TokenType.IDENTIFIER, "Expected parameter name"));
            } while (this.match(TokenType.COMMA));
        }
        
        this.consume(TokenType.RIGHT_PAREN, "Expected ')' after parameters");
        this.consume(TokenType.COLON, "Expected ':' after function signature");
        
        const body = this.block();
        
        return new FunctionDeclarationNode(name, params, body);
    }

    classDeclaration() {
        const name = this.consume(TokenType.IDENTIFIER, "Expected class name");
        
        let superclass = null;
        if (this.match(TokenType.LEFT_PAREN)) {
            superclass = new IdentifierNode(this.consume(TokenType.IDENTIFIER, "Expected superclass name"));
            this.consume(TokenType.RIGHT_PAREN, "Expected ')' after superclass");
        }
        
        this.consume(TokenType.COLON, "Expected ':' after class name");
        
        this.consume(TokenType.INDENT, "Expected indented block after class declaration");
        
        const methods = [];
        while (!this.check(TokenType.DEDENT) && !this.isAtEnd()) {
            if (this.match(TokenType.ORBIT)) {
                methods.push(this.functionDeclaration());
            } else {
                throw new Error("Expected method declaration in class");
            }
            this.skipNewlines();
        }
        
        this.consume(TokenType.DEDENT, "Expected dedent after class body");
        
        return new ClassDeclarationNode(name, superclass, methods);
    }

    ifStatement() {
        const condition = this.expression();
        this.consume(TokenType.COLON, "Expected ':' after if condition");
        
        const thenBranch = this.block();
        
        let elseBranch = null;
        if (this.match(TokenType.COMET)) {
            if (this.check(TokenType.NEBULA)) {
                // elif -> else if
                elseBranch = this.ifStatement();
            } else {
                this.consume(TokenType.COLON, "Expected ':' after else");
                elseBranch = this.block();
            }
        }
        
        return new IfStatementNode(condition, thenBranch, elseBranch);
    }

    whileStatement() {
        const condition = this.expression();
        this.consume(TokenType.COLON, "Expected ':' after while condition");
        const body = this.block();
        
        return new WhileStatementNode(condition, body);
    }

    forStatement() {
        const variable = this.consume(TokenType.IDENTIFIER, "Expected variable name");
        this.consume(TokenType.IN, "Expected 'in' in for loop"); // Assumindo que IN foi adicionado aos tokens
        const iterable = this.expression();
        this.consume(TokenType.COLON, "Expected ':' after for clause");
        const body = this.block();
        
        // Converter for-in em while loop equivalente
        // Isso é uma simplificação, implementação real seria mais complexa
        return new ForStatementNode(null, null, null, body);
    }

    returnStatement() {
        let value = null;
        if (!this.checkNewlineOrEnd()) {
            value = this.expression();
        }
        return new ReturnStatementNode(value);
    }

    emitStatement() {
        const expression = this.expression();
        return new EmitStatementNode(expression);
    }

    importStatement() {
        const module = this.consume(TokenType.IDENTIFIER, "Expected module name");
        
        let names = [];
        let alias = null;
        
        if (this.match(TokenType.DIMENSION)) { // from module import ...
            if (this.match(TokenType.STAR_OP)) { // import *
                names.push('*');
            } else {
                do {
                    names.push(this.consume(TokenType.IDENTIFIER, "Expected import name"));
                } while (this.match(TokenType.COMMA));
            }
        }
        
        return new ImportStatementNode(module, names, alias);
    }

    tryStatement() {
        this.consume(TokenType.COLON, "Expected ':' after try");
        const tryBlock = this.block();
        
        let catchBlock = null;
        let catchVariable = null;
        let finallyBlock = null;
        
        if (this.match(TokenType.ECLIPSE)) { // except
            catchVariable = this.consume(TokenType.IDENTIFIER, "Expected exception variable");
            this.consume(TokenType.COLON, "Expected ':' after except");
            catchBlock = this.block();
        }
        
        if (this.match(TokenType.COSMOS)) { // finally
            this.consume(TokenType.COLON, "Expected ':' after finally");
            finallyBlock = this.block();
        }
        
        return new TryStatementNode(tryBlock, catchBlock, catchVariable, finallyBlock);
    }

    block() {
        this.consume(TokenType.INDENT, "Expected indented block");
        
        const statements = [];
        this.skipNewlines();
        
        while (!this.check(TokenType.DEDENT) && !this.isAtEnd()) {
            const stmt = this.statement();
            if (stmt) statements.push(stmt);
            this.skipNewlines();
        }
        
        this.consume(TokenType.DEDENT, "Expected dedent");
        
        return new BlockStatementNode(statements);
    }

    expressionStatement() {
        const expr = this.expression();
        return new ExpressionStatementNode(expr);
    }

    // Expressions (precedence climbing)
    expression() {
        return this.assignment();
    }

    assignment() {
        const expr = this.logicalOr();
        
        if (this.match(TokenType.ASSIGN, TokenType.PLUS_ASSIGN, TokenType.MINUS_ASSIGN)) {
            const operator = this.previous();
            const value = this.assignment();
            
            if (expr instanceof IdentifierNode || expr instanceof MemberExpressionNode) {
                return new AssignmentExpressionNode(expr, operator, value);
            }
            
            throw new Error("Invalid assignment target");
        }
        
        return expr;
    }

    logicalOr() {
        let expr = this.logicalAnd();
        
        while (this.match(TokenType.OR)) {
            const operator = this.previous();
            const right = this.logicalAnd();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    logicalAnd() {
        let expr = this.equality();
        
        while (this.match(TokenType.AND)) {
            const operator = this.previous();
            const right = this.equality();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    equality() {
        let expr = this.comparison();
        
        while (this.match(TokenType.NOT_EQUAL, TokenType.EQUAL)) {
            const operator = this.previous();
            const right = this.comparison();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    comparison() {
        let expr = this.term();
        
        while (this.match(TokenType.GREATER, TokenType.GREATER_EQUAL, TokenType.LESS, TokenType.LESS_EQUAL)) {
            const operator = this.previous();
            const right = this.term();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    term() {
        let expr = this.factor();
        
        while (this.match(TokenType.MINUS, TokenType.PLUS)) {
            const operator = this.previous();
            const right = this.factor();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    factor() {
        let expr = this.power();
        
        while (this.match(TokenType.SLASH, TokenType.STAR_OP, TokenType.MODULO)) {
            const operator = this.previous();
            const right = this.power();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    power() {
        let expr = this.unary();
        
        if (this.match(TokenType.POWER)) {
            const operator = this.previous();
            const right = this.power(); // Right associative
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    unary() {
        if (this.match(TokenType.NOT, TokenType.MINUS, TokenType.PLUS)) {
            const operator = this.previous();
            const right = this.unary();
            return new UnaryExpressionNode(operator, right);
        }
        
        return this.call();
    }

    call() {
        let expr = this.primary();
        
        while (true) {
            if (this.match(TokenType.LEFT_PAREN)) {
                expr = this.finishCall(expr);
            } else if (this.match(TokenType.DOT)) {
                const name = this.consume(TokenType.IDENTIFIER, "Expected property name after '.'");
                expr = new MemberExpressionNode(expr, name, false);
            } else if (this.match(TokenType.LEFT_BRACKET)) {
                const index = this.expression();
                this.consume(TokenType.RIGHT_BRACKET, "Expected ']' after index");
                expr = new MemberExpressionNode(expr, index, true);
            } else {
                break;
            }
        }
        
        return expr;
    }

    finishCall(callee) {
        const args = [];
        
        if (!this.check(TokenType.RIGHT_PAREN)) {
            do {
                args.push(this.expression());
            } while (this.match(TokenType.COMMA));
        }
        
        this.consume(TokenType.RIGHT_PAREN, "Expected ')' after arguments");
        
        return new CallExpressionNode(callee, args);
    }

    primary() {
        if (this.match(TokenType.ENERGY)) return new LiteralNode(true);
        if (this.match(TokenType.MATTER)) return new LiteralNode(false);
        if (this.match(TokenType.SPACE)) return new LiteralNode(null);
        
        if (this.match(TokenType.NUMBER, TokenType.STRING)) {
            return new LiteralNode(this.previous().literal);
        }
        
        if (this.match(TokenType.SELF)) {
            return new IdentifierNode(this.previous());
        }
        
        if (this.match(TokenType.IDENTIFIER)) {
            return new IdentifierNode(this.previous());
        }
        
        if (this.match(TokenType.LEFT_PAREN)) {
            const expr = this.expression();
            this.consume(TokenType.RIGHT_PAREN, "Expected ')' after expression");
            return expr;
        }
        
        if (this.match(TokenType.LEFT_BRACKET)) {
            return this.listExpression();
        }
        
        if (this.match(TokenType.LEFT_BRACE)) {
            return this.dictionaryExpression();
        }
        
        throw new Error(\`Unexpected token: \${this.peek().lexeme}\`);
    }

    listExpression() {
        const elements = [];
        
        if (!this.check(TokenType.RIGHT_BRACKET)) {
            do {
                elements.push(this.expression());
            } while (this.match(TokenType.COMMA));
        }
        
        this.consume(TokenType.RIGHT_BRACKET, "Expected ']' after list elements");
        
        return new ListExpressionNode(elements);
    }

    dictionaryExpression() {
        const pairs = [];
        
        if (!this.check(TokenType.RIGHT_BRACE)) {
            do {
                const key = this.expression();
                this.consume(TokenType.COLON, "Expected ':' after dictionary key");
                const value = this.expression();
                pairs.push({ key, value });
            } while (this.match(TokenType.COMMA));
        }
        
        this.consume(TokenType.RIGHT_BRACE, "Expected '}' after dictionary pairs");
        
        return new DictionaryExpressionNode(pairs);
    }

    // Utility methods
    match(...types) {
        for (const type of types) {
            if (this.check(type)) {
                this.advance();
                return true;
            }
        }
        return false;
    }

    check(type) {
        if (this.isAtEnd()) return false;
        return this.peek().type === type;
    }

    advance() {
        if (!this.isAtEnd()) this.current++;
        return this.previous();
    }

    isAtEnd() {
        return this.peek().type === TokenType.EOF;
    }

    peek() {
        return this.tokens[this.current];
    }

    previous() {
        return this.tokens[this.current - 1];
    }

    consume(type, message) {
        if (this.check(type)) return this.advance();
        throw new Error(\`\${message}. Got: \${this.peek().lexeme}\`);
    }

    skipNewlines() {
        while (this.match(TokenType.NEWLINE)) {
            // Skip newlines
        }
    }

    checkNewlineOrEnd() {
        return this.check(TokenType.NEWLINE) || this.isAtEnd();
    }

    synchronize() {
        this.advance();

        while (!this.isAtEnd()) {
            if (this.previous().type === TokenType.NEWLINE) return;

            switch (this.peek().type) {
                case TokenType.GALAXY:
                case TokenType.ORBIT:
                case TokenType.STAR:
                case TokenType.SPIN:
                case TokenType.NEBULA:
                case TokenType.VOID:
                case TokenType.EMIT:
                case TokenType.WARP:
                    return;
            }

            this.advance();
        }
    }
}

module.exports = Parser;
`;

createFile('src/parser/parser.js', parserContent);

// =============================================================================
// ENVIRONMENT (Scoping)
// =============================================================================

const environmentContent = `/**
 * Quasar Language Environment
 * Manages variable scoping and binding
 */

class Environment {
    constructor(enclosing = null) {
        this.enclosing = enclosing;
        this.values = new Map();
    }

    define(name, value) {
        const varName = typeof name === 'string' ? name : name.lexeme;
        this.values.set(varName, value);
    }

    get(name) {
        const varName = typeof name === 'string' ? name : name.lexeme;
        
        if (this.values.has(varName)) {
            return this.values.get(varName);
        }

        if (this.enclosing !== null) {
            return this.enclosing.get(varName);
        }

        throw new Error(\`Undefined variable '\${varName}'.\`);
    }

    assign(name, value) {
        const varName = typeof name === 'string' ? name : name.lexeme;
        
        if (this.values.has(varName)) {
            this.values.set(varName, value);
            return;
        }

        if (this.enclosing !== null) {
            this.enclosing.assign(varName, value);
            return;
        }

        throw new Error(\`Undefined variable '\${varName}'.\`);
    }

    ancestor(distance) {
        let environment = this;
        for (let i = 0; i < distance; i++) {
            environment = environment.enclosing;
        }
        return environment;
    }

    getAt(distance, name) {
        const varName = typeof name === 'string' ? name : name.lexeme;
        return this.ancestor(distance).values.get(varName);
    }

    assignAt(distance, name, value) {
        const varName = typeof name === 'string' ? name : name.lexeme;
        this.ancestor(distance).values.set(varName, value);
    }
}

module.exports = Environment;
`;

createFile('src/interpreter/environment.js', environmentContent);

// =============================================================================
// RUNTIME CLASSES
// =============================================================================

const runtimeContent = `/**
 * Quasar Language Runtime Classes
 * Callable objects and built-in types
 */

class QuasarCallable {
    arity() {
        throw new Error("Subclass must implement arity()");
    }

    call(interpreter, args) {
        throw new Error("Subclass must implement call()");
    }
}

class QuasarFunction extends QuasarCallable {
    constructor(declaration, closure, isInitializer = false) {
        super();
        this.declaration = declaration;
        this.closure = closure;
        this.isInitializer = isInitializer;
    }

    arity() {
        return this.declaration.params.length;
    }

    call(interpreter, args) {
        const Environment = require('../interpreter/environment');
        const environment = new Environment(this.closure);
        
        for (let i = 0; i < this.declaration.params.length; i++) {
            const paramName = this.declaration.params[i].lexeme;
            const argValue = args[i];
            environment.define(paramName, argValue);
        }

        try {
            interpreter.executeBlock(this.declaration.body, environment);
        } catch (returnValue) {
            if (returnValue instanceof ReturnException) {
                if (this.isInitializer) {
                    return this.closure.getAt(0, 'self');
                }
                return returnValue.value;
            }
            throw returnValue;
        }

        if (this.isInitializer) {
            return this.closure.getAt(0, 'self');
        }
        
        return null; // Quasar functions return null by default
    }

    bind(instance) {
        const Environment = require('../interpreter/environment');
        const environment = new Environment(this.closure);
        environment.define('self', instance);
        return new QuasarFunction(this.declaration, environment, this.isInitializer);
    }

    toString() {
        return \`<orbit \${this.declaration.name.lexeme}>\`;
    }
}

class QuasarClass extends QuasarCallable {
    constructor(name, superclass, methods) {
        super();
        this.name = name;
        this.superclass = superclass;
        this.methods = methods;
    }

    arity() {
        const initializer = this.findMethod('init');
        if (initializer === null) return 0;
        return initializer.arity();
    }

    call(interpreter, args) {
        const instance = new QuasarInstance(this);
        const initializer = this.findMethod('init');
        if (initializer !== null) {
            initializer.bind(instance).call(interpreter, args);
        }
        return instance;
    }

    findMethod(name) {
        if (this.methods.has(name)) {
            return this.methods.get(name);
        }

        if (this.superclass !== null) {
            return this.superclass.findMethod(name);
        }

        return null;
    }

    toString() {
        return \`<galaxy \${this.name}>\`;
    }
}

class QuasarInstance {
    constructor(klass) {
        this.klass = klass;
        this.fields = new Map();
    }

    get(name) {
        const propName = typeof name === 'string' ? name : name.lexeme;
        
        if (this.fields.has(propName)) {
            return this.fields.get(propName);
        }

        const method = this.klass.findMethod(propName);
        if (method !== null) return method.bind(this);

        throw new Error(\`Undefined property '\${propName}'.\`);
    }

    set(name, value) {
        const propName = typeof name === 'string' ? name : name.lexeme;
        this.fields.set(propName, value);
    }

    toString() {
        return \`<\${this.klass.name} instance>\`;
    }
}

// Built-in list type
class QuasarList {
    constructor(elements = []) {
        this.elements = elements;
    }

    get(index) {
        if (index < 0 || index >= this.elements.length) {
            throw new Error(\`List index \${index} out of range\`);
        }
        return this.elements[index];
    }

    set(index, value) {
        if (index < 0 || index >= this.elements.length) {
            throw new Error(\`List index \${index} out of range\`);
        }
        this.elements[index] = value;
    }

    append(value) {
        this.elements.push(value);
    }

    length() {
        return this.elements.length;
    }

    toString() {
        return \`[\${this.elements.map(e => e === null ? 'space' : e.toString()).join(', ')}]\`;
    }
}

// Built-in dictionary type
class QuasarDict {
    constructor(pairs = []) {
        this.map = new Map();
        for (const pair of pairs) {
            this.map.set(pair.key, pair.value);
        }
    }

    get(key) {
        if (!this.map.has(key)) {
            throw new Error(\`Key '\${key}' not found in dictionary\`);
        }
        return this.map.get(key);
    }

    set(key, value) {
        this.map.set(key, value);
    }

    has(key) {
        return this.map.has(key);
    }

    keys() {
        return new QuasarList(Array.from(this.map.keys()));
    }

    values() {
        return new QuasarList(Array.from(this.map.values()));
    }

    size() {
        return this.map.size;
    }

    toString() {
        const pairs = Array.from(this.map.entries())
            .map(([k, v]) => \`\${k}: \${v === null ? 'space' : v.toString()}\`);
        return \`{\${pairs.join(', ')}}\`;
    }
}

// Exception classes
class ReturnException extends Error {
    constructor(value) {
        super();
        this.value = value;
    }
}

class QuasarRuntimeError extends Error {
    constructor(message, token = null) {
        super(message);
        this.token = token;
    }
}

module.exports = {
    QuasarCallable,
    QuasarFunction,
    QuasarClass,
    QuasarInstance,
    QuasarList,
    QuasarDict,
    ReturnException,
    QuasarRuntimeError
};
`;

createFile('src/runtime/runtime.js', runtimeContent);

// =============================================================================
// STANDARD LIBRARY
// =============================================================================

const stdlibContent = `/**
 * Quasar Language Standard Library
 * Built-in functions and utilities
 */

const { QuasarCallable, QuasarList, QuasarDict } = require('../runtime/runtime');

// Built-in functions
class LengthFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const obj = args[0];
        if (obj instanceof QuasarList) {
            return obj.length();
        }
        if (obj instanceof QuasarDict) {
            return obj.size();
        }
        if (typeof obj === 'string') {
            return obj.length;
        }
        throw new Error("Object does not support length operation");
    }
    
    toString() { return "<native fn length>"; }
}

class TypeFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (value === null) return 'space';
        if (value instanceof QuasarList) return 'list';
        if (value instanceof QuasarDict) return 'dict';
        if (typeof value === 'boolean') return value ? 'energy' : 'matter';
        return typeof value;
    }
    
    toString() { return "<native fn type>"; }
}

class RangeFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const limit = args[0];
        if (typeof limit !== 'number') {
            throw new Error("Range argument must be a number");
        }
        
        const elements = [];
        for (let i = 0; i < limit; i++) {
            elements.push(i);
        }
        
        return new QuasarList(elements);
    }
    
    toString() { return "<native fn range>"; }
}

class InputFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        // Simplified input - in real implementation would use readline
        return "user_input_placeholder";
    }
    
    toString() { return "<native fn input>"; }
}

class StrFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (value === null) return 'space';
        if (value === true) return 'energy';
        if (value === false) return 'matter';
        return value.toString();
    }
    
    toString() { return "<native fn str>"; }
}

class IntFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value === 'number') return Math.floor(value);
        if (typeof value === 'string') {
            const num = parseInt(value);
            if (isNaN(num)) throw new Error("Invalid number format");
            return num;
        }
        throw new Error("Cannot convert to int");
    }
    
    toString() { return "<native fn int>"; }
}

class FloatFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value === 'number') return value;
        if (typeof value === 'string') {
            const num = parseFloat(value);
            if (isNaN(num)) throw new Error("Invalid number format");
            return num;
        }
        throw new Error("Cannot convert to float");
    }
    
    toString() { return "<native fn float>"; }
}

// Math functions
class AbsFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'number') throw new Error("Abs requires a number");
        return Math.abs(value);
    }
    
    toString() { return "<native fn abs>"; }
}

class MaxFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const a = args[0], b = args[1];
        if (typeof a !== 'number' || typeof b !== 'number') {
            throw new Error("Max requires numbers");
        }
        return Math.max(a, b);
    }
    
    toString() { return "<native fn max>"; }
}

class MinFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const a = args[0], b = args[1];
        if (typeof a !== 'number' || typeof b !== 'number') {
            throw new Error("Min requires numbers");
        }
        return Math.min(a, b);
    }
    
    toString() { return "<native fn min>"; }
}

// Export all standard library functions
const stdlib = new Map([
    ['length', new LengthFunction()],
    ['type', new TypeFunction()],
    ['range', new RangeFunction()],
    ['input', new InputFunction()],
    ['str', new StrFunction()],
    ['int', new IntFunction()],
    ['float', new FloatFunction()],
    ['abs', new AbsFunction()],
    ['max', new MaxFunction()],
    ['min', new MinFunction()]
]);

module.exports = stdlib;
`;

createFile('src/stdlib/stdlib.js', stdlibContent);

// =============================================================================
// INTERPRETER PRINCIPAL
// =============================================================================

const interpreterContent = `/**
 * Quasar Language Interpreter
 * Main interpreter that executes the AST
 */

const { TokenType } = require('../lexer/tokens');
const Environment = require('./environment');
const {
    QuasarFunction,
    QuasarClass,
    QuasarInstance,
    QuasarList,
    QuasarDict,
    ReturnException,
    QuasarRuntimeError
} = require('../runtime/runtime');
const stdlib = require('../stdlib/stdlib');

class Interpreter {
    constructor() {
        this.globals = new Environment();
        this.environment = this.globals;
        this.locals = new Map();

        // Define built-in functions
        this.defineStandardLibrary();
    }

    defineStandardLibrary() {
        for (const [name, func] of stdlib) {
            this.globals.define(name, func);
        }
    }

    interpret(statements) {
        try {
            for (const statement of statements) {
                this.execute(statement);
            }
        } catch (error) {
            if (error instanceof QuasarRuntimeError) {
                console.error(\`Runtime Error: \${error.message}\`);
                if (error.token) {
                    console.error(\`  at line \${error.token.line}\`);
                }
            } else {
                console.error(\`Error: \${error.message}\`);
            }
            throw error;
        }
    }

    execute(stmt) {
        return stmt.accept(this);
    }

    evaluate(expr) {
        return expr.accept(this);
    }

    // Statement visitors
    visitProgramNode(node) {
        for (const statement of node.statements) {
            this.execute(statement);
        }
    }

    visitVariableDeclarationNode(node) {
        let value = null;
        if (node.initializer !== null) {
            value = this.evaluate(node.initializer);
        }

        this.environment.define(node.name.lexeme, value);
        return null;
    }

    visitFunctionDeclarationNode(node) {
        const func = new QuasarFunction(node, this.environment);
        this.environment.define(node.name.lexeme, func);
        return null;
    }

    visitClassDeclarationNode(node) {
        let superclass = null;
        if (node.superclass !== null) {
            superclass = this.evaluate(node.superclass);
            if (!(superclass instanceof QuasarClass)) {
                throw new QuasarRuntimeError("Superclass must be a galaxy (class)");
            }
        }

        this.environment.define(node.name.lexeme, null);

        if (node.superclass !== null) {
            this.environment = new Environment(this.environment);
            this.environment.define('super', superclass);
        }

        const methods = new Map();
        for (const method of node.methods) {
            const func = new QuasarFunction(method, this.environment, method.name.lexeme === 'init');
            methods.set(method.name.lexeme, func);
        }

        const klass = new QuasarClass(node.name.lexeme, superclass, methods);

        if (superclass !== null) {
            this.environment = this.environment.enclosing;
        }

        this.environment.assign(node.name, klass);
        return null;
    }

    visitIfStatementNode(node) {
        if (this.isTruthy(this.evaluate(node.condition))) {
            this.execute(node.thenBranch);
        } else if (node.elseBranch !== null) {
            this.execute(node.elseBranch);
        }
        return null;
    }

    visitWhileStatementNode(node) {
        while (this.isTruthy(this.evaluate(node.condition))) {
            this.execute(node.body);
        }
        return null;
    }

    visitForStatementNode(node) {
        // Simplified for loop implementation
        if (node.initializer !== null) {
            this.execute(node.initializer);
        }

        while (true) {
            if (node.condition !== null) {
                if (!this.isTruthy(this.evaluate(node.condition))) break;
            }

            this.execute(node.body);

            if (node.increment !== null) {
                this.evaluate(node.increment);
            }
        }
        return null;
    }

    visitReturnStatementNode(node) {
        let value = null;
        if (node.value !== null) value = this.evaluate(node.value);

        throw new ReturnException(value);
    }

    visitEmitStatementNode(node) {
        const value = this.evaluate(node.expression);
        console.log(this.stringify(value));
        return null;
    }

    visitBlockStatementNode(node) {
        this.executeBlock(node.statements, new Environment(this.environment));
        return null;
    }

    visitExpressionStatementNode(node) {
        this.evaluate(node.expression);
        return null;
    }

    visitTryStatementNode(node) {
        try {
            this.execute(node.tryBlock);
        } catch (error) {
            if (node.catchBlock !== null) {
                const previous = this.environment;
                try {
                    this.environment = new Environment(this.environment);
                    if (node.catchVariable !== null) {
                        this.environment.define(node.catchVariable.lexeme, error.message || error.toString());
                    }
                    this.execute(node.catchBlock);
                } finally {
                    this.environment = previous;
                }
            } else {
                throw error;
            }
        } finally {
            if (node.finallyBlock !== null) {
                this.execute(node.finallyBlock);
            }
        }
        return null;
    }

    // Expression visitors
    visitBinaryExpressionNode(node) {
        const left = this.evaluate(node.left);
        const right = this.evaluate(node.right);

        switch (node.operator.type) {
            case TokenType.GREATER:
                this.checkNumberOperands(node.operator, left, right);
                return left > right;
            case TokenType.GREATER_EQUAL:
                this.checkNumberOperands(node.operator, left, right);
                return left >= right;
            case TokenType.LESS:
                this.checkNumberOperands(node.operator, left, right);
                return left < right;
            case TokenType.LESS_EQUAL:
                this.checkNumberOperands(node.operator, left, right);
                return left <= right;
            case TokenType.MINUS:
                this.checkNumberOperands(node.operator, left, right);
                return left - right;
            case TokenType.PLUS:
                if (typeof left === 'number' && typeof right === 'number') {
                    return left + right;
                }
                if (typeof left === 'string' || typeof right === 'string') {
                    return this.stringify(left) + this.stringify(right);
                }
                throw new QuasarRuntimeError("Operands must be two numbers or at least one string", node.operator);
            case TokenType.SLASH:
                this.checkNumberOperands(node.operator, left, right);
                if (right === 0) throw new QuasarRuntimeError("Division by zero", node.operator);
                return left / right;
            case TokenType.STAR_OP:
                this.checkNumberOperands(node.operator, left, right);
                return left * right;
            case TokenType.POWER:
                this.checkNumberOperands(node.operator, left, right);
                return Math.pow(left, right);
            case TokenType.MODULO:
                this.checkNumberOperands(node.operator, left, right);
                return left % right;
            case TokenType.NOT_EQUAL:
                return !this.isEqual(left, right);
            case TokenType.EQUAL:
                return this.isEqual(left, right);
            case TokenType.AND:
                return this.isTruthy(left) && this.isTruthy(right);
            case TokenType.OR:
                return this.isTruthy(left) || this.isTruthy(right);
        }

        return null;
    }

    visitUnaryExpressionNode(node) {
        const right = this.evaluate(node.right);

        switch (node.operator.type) {
            case TokenType.NOT:
                return !this.isTruthy(right);
            case TokenType.MINUS:
                this.checkNumberOperand(node.operator, right);
                return -right;
            case TokenType.PLUS:
                this.checkNumberOperand(node.operator, right);
                return +right;
        }

        return null;
    }

    visitCallExpressionNode(node) {
        const callee = this.evaluate(node.callee);

        const args = [];
        for (const argument of node.args) {
            args.push(this.evaluate(argument));
        }

        if (!callee.call) {
            throw new QuasarRuntimeError("Can only call orbits (functions) and galaxies (classes)", node.callee);
        }

        if (args.length !== callee.arity()) {
            throw new QuasarRuntimeError(\`Expected \${callee.arity()} arguments but got \${args.length}\`, node.callee);
        }

        return callee.call(this, args);
    }

    visitMemberExpressionNode(node) {
        const object = this.evaluate(node.object);

        if (node.computed) {
            // Index access: obj[key]
            const key = this.evaluate(node.property);
            if (object instanceof QuasarList) {
                return object.get(key);
            }
            if (object instanceof QuasarDict) {
                return object.get(key);
            }
            if (typeof object === 'string') {
                return object.charAt(key);
            }
            throw new QuasarRuntimeError("Only lists, dictionaries, and strings can be indexed", node.property);
        } else {
            // Property access: obj.key
            if (object instanceof QuasarInstance) {
                return object.get(node.property);
            }
            throw new QuasarRuntimeError("Only galaxy instances have properties", node.property);
        }
    }

    visitAssignmentExpressionNode(node) {
        const value = this.evaluate(node.value);

        if (node.name instanceof IdentifierNode) {
            this.environment.assign(node.name.name, value);
        } else if (node.name instanceof MemberExpressionNode) {
            const object = this.evaluate(node.name.object);
            
            if (node.name.computed) {
                // obj[key] = value
                const key = this.evaluate(node.name.property);
                if (object instanceof QuasarList) {
                    object.set(key, value);
                } else if (object instanceof QuasarDict) {
                    object.set(key, value);
                } else {
                    throw new QuasarRuntimeError("Only lists and dictionaries support indexed assignment");
                }
            } else {
                // obj.prop = value
                if (object instanceof QuasarInstance) {
                    object.set(node.name.property, value);
                } else {
                    throw new QuasarRuntimeError("Only galaxy instances have properties");
                }
            }
        }

        return value;
    }

    visitLiteralNode(node) {
        return node.value;
    }

    visitIdentifierNode(node) {
        return this.environment.get(node.name);
    }

    visitListExpressionNode(node) {
        const elements = [];
        for (const element of node.elements) {
            elements.push(this.evaluate(element));
        }
        return new QuasarList(elements);
    }

    visitDictionaryExpressionNode(node) {
        const pairs = [];
        for (const pair of node.pairs) {
            const key = this.evaluate(pair.key);
            const value = this.evaluate(pair.value);
            pairs.push({ key, value });
        }
        return new QuasarDict(pairs);
    }

    // Utility methods
    executeBlock(statements, environment) {
        const previous = this.environment;
        try {
            this.environment = environment;

            for (const statement of statements) {
                this.execute(statement);
            }
        } finally {
            this.environment = previous;
        }
    }

    checkNumberOperand(operator, operand) {
        if (typeof operand === 'number') return;
        throw new QuasarRuntimeError("Operand must be a number", operator);
    }

    checkNumberOperands(operator, left, right) {
        if (typeof left === 'number' && typeof right === 'number') return;
        throw new QuasarRuntimeError("Operands must be numbers", operator);
    }

    isTruthy(object) {
        if (object === null) return false;
        if (typeof object === 'boolean') return object;
        return true;
    }

    isEqual(a, b) {
        return a === b;
    }

    stringify(object) {
        if (object === null) return "space";
        if (object === true) return "energy";
        if (object === false) return "matter";
        if (typeof object === 'number') {
            let text = object.toString();
            if (text.endsWith('.0')) {
                text = text.substring(0, text.length - 2);
            }
            return text;
        }
        return object.toString();
    }
}

module.exports = Interpreter;
`;

createFile('src/interpreter/interpreter.js', interpreterContent);

// =============================================================================
// ARQUIVO PRINCIPAL (index.js)
// =============================================================================

const indexContent = `#!/usr/bin/env node

/**
 * Quasar Programming Language
 * Main entry point
 */

const fs = require('fs');
const path = require('path');
const Lexer = require('./src/lexer/lexer');
const Parser = require('./src/parser/parser');
const Interpreter = require('./src/interpreter/interpreter');

class Quasar {
    constructor() {
        this.interpreter = new Interpreter();
        this.hadError = false;
        this.hadRuntimeError = false;
    }

    main() {
        const args = process.argv.slice(2);

        if (args.length > 1) {
            console.log("Usage: quasar [script]");
            process.exit(64);
        } else if (args.length === 1) {
            this.runFile(args[0]);
        } else {
            this.runPrompt();
        }
    }

    runFile(path) {
        try {
            const source = fs.readFileSync(path, 'utf8');
            this.run(source);

            if (this.hadError) process.exit(65);
            if (this.hadRuntimeError) process.exit(70);
        } catch (error) {
            console.error(\`Error reading file '\${path}': \${error.message}\`);
            process.exit(66);
        }
    }

    runPrompt() {
        const readline = require('readline');
        
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: '🌌 quasar> '
        });

        console.log('🌌 Quasar Programming Language REPL');
        console.log('Type "exit" to quit, "help" for help');
        console.log('');

        rl.prompt();

        rl.on('line', (line) => {
            const input = line.trim();
            
            if (input === 'exit') {
                console.log('Goodbye! 🌟');
                rl.close();
                return;
            }
            
            if (input === 'help') {
                this.showHelp();
                rl.prompt();
                return;
            }
            
            if (input === '') {
                rl.prompt();
                return;
            }

            try {
                this.run(input);
            } catch (error) {
                console.error(\`Error: \${error.message}\`);
            }
            
            this.hadError = false;
            rl.prompt();
        });

        rl.on('close', () => {
            process.exit(0);
        });
    }

    showHelp() {
        console.log('');
        console.log('🌌 Quasar Programming Language Help');
        console.log('=====================================');
        console.log('');
        console.log('Basic syntax:');
        console.log('  star x = 42          # Declare variable');
        console.log('  emit x               # Print value');
        console.log('  orbit greet():       # Define function');
        console.log('      emit "Hello!"');
        console.log('');
        console.log('  galaxy Person:       # Define class');
        console.log('      orbit init(name):');
        console.log('          self.name = name');
        console.log('');
        console.log('Data types:');
        console.log('  - Numbers: 42, 3.14');
        console.log('  - Strings: "hello", \\'world\\'');
        console.log('  - Booleans: energy (true), matter (false)');
        console.log('  - None: space');
        console.log('  - Lists: [1, 2, 3]');
        console.log('  - Dictionaries: {"key": "value"}');
        console.log('');
        console.log('Control flow:');
        console.log('  nebula condition:    # if');
        console.log('  comet:               # else');
        console.log('  void condition:      # while');
        console.log('  spin x in range(10): # for (planned)');
        console.log('');
    }

    run(source) {
        try {
            // Lexical analysis
            const lexer = new Lexer(source);
            const tokens = lexer.scanTokens();

            // Parsing
            const parser = new Parser(tokens);
            const statements = parser.parse();

            // Interpretation
            this.interpreter.interpret(statements.statements);

        } catch (error) {
            this.error(error.message);
        }
    }

    error(message) {
        console.error(\`[Error] \${message}\`);
        this.hadError = true;
    }

    runtimeError(error) {
        console.error(\`[Runtime Error] \${error.message}\`);
        this.hadRuntimeError = true;
    }
}

// Run if called directly
if (require.main === module) {
    const quasar = new Quasar();
    quasar.main();
}

module.exports = Quasar;
`;

createFile('index.js', indexContent);

// =============================================================================
// ARQUIVO EXECUTÁVEL
// =============================================================================

const binContent = `#!/usr/bin/env node

/**
 * Quasar Language CLI
 */

require('../index.js');
`;

createFile('bin/quasar', binContent);

// Tornar executável
if (process.platform !== 'win32') {
    try {
        require('child_process').execSync('chmod +x bin/quasar');
    } catch (e) {
        console.log('⚠️  Não foi possível tornar bin/quasar executável. Execute: chmod +x bin/quasar');
    }
}

// =============================================================================
// EXEMPLOS
// =============================================================================

const basicExampleContent = `# 🌌 Exemplo básico da linguagem Quasar
# Demonstra sintaxe fundamental

# Declaração de variáveis
star name = "Universe"
star age = 13800000000
star is_expanding = energy

# Função simples
orbit greet(person):
    emit "Hello, " + person + "!"
    emit "Welcome to the Quasar language!"

# Chamar função
greet(name)

# Condicional
nebula age > 1000000:
    emit "This universe is very old!"
comet:
    emit "This is a young universe"

# Loop
star counter = 0
void counter < 5:
    emit "Count: " + str(counter)
    star counter = counter + 1

# Listas
star planets = ["Mercury", "Venus", "Earth", "Mars"]
emit "Number of inner planets: " + str(length(planets))

# Dicionário
star planet_info = {"name": "Earth", "distance": 149600000}
emit "Planet: " + planet_info["name"]
`;

const oopExampleContent = `# 🌌 Exemplo de POO na linguagem Quasar
# Demonstra classes (galaxies) e herança

# Classe base
galaxy CelestialBody:
    orbit init(name, mass):
        self.name = name
        self.mass = mass
        self.temperature = 0
    
    orbit describe():
        emit self.name + " has mass " + str(self.mass)
    
    orbit set_temperature(temp):
        self.temperature = temp

# Classe derivada
galaxy Star(CelestialBody):
    orbit init(name, mass, brightness):
        super.init(name, mass)
        self.brightness = brightness
        self.is_burning = energy
    
    orbit describe():
        super.describe()
        emit "Brightness: " + str(self.brightness)
        emit "Currently burning: " + str(self.is_burning)
    
    orbit shine():
        nebula self.is_burning:
            emit self.name + " is shining brightly!"
        comet:
            emit self.name + " has burned out."

# Classe planeta
galaxy Planet(CelestialBody):
    orbit init(name, mass, has_atmosphere):
        super.init(name, mass)
        self.has_atmosphere = has_atmosphere
        self.moons = []
    
    orbit add_moon(moon_name):
        self.moons = self.moons + [moon_name]
    
    orbit describe():
        super.describe()
        emit "Has atmosphere: " + str(self.has_atmosphere)
        emit "Number of moons: " + str(length(self.moons))

# Criar objetos
star sun = Star("Sol", 1989000000000000000000000000000000, 100)
star earth = Planet("Terra", 5972000000000000000000000, energy)

# Usar objetos
sun.describe()
sun.shine()

earth.add_moon("Lua")
earth.describe()

# Sistema solar simples
star solar_system = [sun, earth]
emit "Solar system has " + str(length(solar_system)) + " bodies"
`;

const advancedExampleContent = `# 🌌 Exemplo avançado da linguagem Quasar
# Demonstra recursos mais complexos

# Função matemática avançada
orbit fibonacci(n):
    nebula n <= 1:
        warp n
    comet:
        warp fibonacci(n - 1) + fibonacci(n - 2)

# Calculadora simples
galaxy Calculator:
    orbit init():
        self.history = []
    
    orbit add(a, b):
        star result = a + b
        self.history = self.history + [result]
        warp result
    
    orbit multiply(a, b):
        star result = a * b
        self.history = self.history + [result]
        warp result
    
    orbit power(base, exponent):
        star result = base ** exponent
        self.history = self.history + [result]
        warp result
    
    orbit get_history():
        warp self.history
    
    orbit clear_history():
        self.history = []

# Processador de listas
orbit process_numbers(numbers):
    star total = 0
    star positive_count = 0
    
    # Simular um for loop com while
    star i = 0
    void i < length(numbers):
        star num = numbers[i]
        star total = total + num
        
        nebula num > 0:
            star positive_count = positive_count + 1
        
        star i = i + 1
    
    star avg = total / length(numbers)
    
    warp {"total": total, "average": avg, "positive_count": positive_count}

# Gerenciador de dados
galaxy DataManager:
    orbit init():
        self.data = {}
        self.count = 0
    
    orbit store(key, value):
        self.data[key] = value
        self.count = self.count + 1
        emit "Stored: " + str(key) + " -> " + str(value)
    
    orbit retrieve(key):
        nebula key in self.data:  # Assumindo operador 'in' implementado
            warp self.data[key]
        comet:
            emit "Key not found: " + str(key)
            warp space
    
    orbit list_all():
        emit "Total items: " + str(self.count)
        # Iterar sobre chaves (simplificado)
        emit "Data stored in manager"

# Uso dos recursos avançados
emit "=== Fibonacci Demo ==="
star fib_result = fibonacci(10)
emit "Fibonacci(10) = " + str(fib_result)

emit "\\n=== Calculator Demo ==="
star calc = Calculator()
star sum_result = calc.add(15, 27)
star mult_result = calc.multiply(8, 7)
star power_result = calc.power(2, 8)

emit "15 + 27 = " + str(sum_result)
emit "8 * 7 = " + str(mult_result)
emit "2^8 = " + str(power_result)

emit "\\n=== Data Processing Demo ==="
star numbers = [1, -2, 3, -4, 5, 6, -7, 8, 9, -10]
star stats = process_numbers(numbers)

emit "Numbers: " + str(numbers)
emit "Total: " + str(stats["total"])
emit "Average: " + str(stats["average"])
emit "Positive count: " + str(stats["positive_count"])

emit "\\n=== Data Manager Demo ==="
star dm = DataManager()
dm.store("name", "Quasar")
dm.store("version", "1.0")
dm.store("type", "Programming Language")

star lang_name = dm.retrieve("name")
emit "Retrieved name: " + str(lang_name)

dm.list_all()

emit "\\n🌟 Advanced demo completed!"
`;

createFile('examples/basic.qsr', basicExampleContent);
createFile('examples/oop.qsr', oopExampleContent);
createFile('examples/advanced.qsr', advancedExampleContent);

// =============================================================================
// TESTES
// =============================================================================

const testContent = `#!/usr/bin/env node

/**
 * Quasar Language Test Suite
 */

const Lexer = require('../src/lexer/lexer');
const Parser = require('../src/parser/parser');
const Interpreter = require('../src/interpreter/interpreter');

class QuasarTest {
    constructor() {
        this.passed = 0;
        this.failed = 0;
    }

    test(name, testFn) {
        try {
            testFn();
            console.log(\`✅ \${name}\`);
            this.passed++;
        } catch (error) {
            console.log(\`❌ \${name}: \${error.message}\`);
            this.failed++;
        }
    }

    runTests() {
        console.log('🌌 Running Quasar Language Tests...');
        console.log('===================================\\n');

        // Lexer tests
        this.testLexer();
        
        // Parser tests  
        this.testParser();
        
        // Interpreter tests
        this.testInterpreter();

        // Summary
        console.log(\`\\n📊 Test Results:\`);
        console.log(\`   Passed: \${this.passed}\`);
        console.log(\`   Failed: \${this.failed}\`);
        console.log(\`   Total: \${this.passed + this.failed}\`);
        
        if (this.failed > 0) {
            console.log(\`\\n⚠️  \${this.failed} test(s) failed.\`);
            process.exit(1);
        } else {
            console.log(\`\\n🎉 All tests passed!\`);
        }
    }

    testLexer() {
        this.test('Lexer - Keywords', () => {
            const lexer = new Lexer('star orbit galaxy nebula comet emit');
            const tokens = lexer.scanTokens();
            
            const expectedTypes = ['STAR', 'ORBIT', 'GALAXY', 'NEBULA', 'COMET', 'EMIT', 'EOF'];
            const actualTypes = tokens.map(t => t.type);
            
            if (JSON.stringify(actualTypes) !== JSON.stringify(expectedTypes)) {
                throw new Error(\`Expected \${expectedTypes}, got \${actualTypes}\`);
            }
        });

        this.test('Lexer - Numbers and Strings', () => {
            const lexer = new Lexer('42 3.14 "hello" \\'world\\'');
            const tokens = lexer.scanTokens();
            
            if (tokens[0].literal !== 42) throw new Error('Integer parsing failed');
            if (tokens[1].literal !== 3.14) throw new Error('Float parsing failed');
            if (tokens[2].literal !== 'hello') throw new Error('Double quote string failed');
            if (tokens[3].literal !== 'world') throw new Error('Single quote string failed');
        });

        this.test('Lexer - Operators', () => {
            const lexer = new Lexer('+ - * / ** % == != < <= > >=');
            const tokens = lexer.scanTokens();
            
            const expectedTypes = [
                'PLUS', 'MINUS', 'STAR_OP', 'SLASH', 'POWER', 'MODULO',
                'EQUAL', 'NOT_EQUAL', 'LESS', 'LESS_EQUAL', 'GREATER', 'GREATER_EQUAL',
                'EOF'
            ];
            const actualTypes = tokens.map(t => t.type);
            
            if (JSON.stringify(actualTypes) !== JSON.stringify(expectedTypes)) {
                throw new Error(\`Operator tokenization failed\`);
            }
        });
    }

    testParser() {
        this.test('Parser - Variable Declaration', () => {
            const lexer = new Lexer('star x = 42');
            const tokens = lexer.scanTokens();
            const parser = new Parser(tokens);
            const ast = parser.parse();
            
            if (!ast.statements[0] || ast.statements[0].constructor.name !== 'VariableDeclarationNode') {
                throw new Error('Variable declaration parsing failed');
            }
        });

        this.test('Parser - Function Declaration', () => {
            const lexer = new Lexer(\`orbit test():
    emit "hello"\`);
            const tokens = lexer.scanTokens();
            const parser = new Parser(tokens);
            const ast = parser.parse();
            
            if (!ast.statements[0] || ast.statements[0].constructor.name !== 'FunctionDeclarationNode') {
                throw new Error('Function declaration parsing failed');
            }
        });

        this.test('Parser - Binary Expression', () => {
            const lexer = new Lexer('2 + 3 * 4');
            const tokens = lexer.scanTokens();
            const parser = new Parser(tokens);
            const ast = parser.parse();
            
            // Should parse as 2 + (3 * 4) due to precedence
            const expr = ast.statements[0].expression;
            if (expr.constructor.name !== 'BinaryExpressionNode') {
                throw new Error('Binary expression parsing failed');
            }
        });
    }

    testInterpreter() {
        this.test('Interpreter - Basic Arithmetic', () => {
            const result = this.runCode('2 + 3 * 4');
            // Just test that it doesn't throw
        });

        this.test('Interpreter - Variable Assignment', () => {
            this.runCode(\`star x = 42
star y = x + 8\`);
        });

        this.test('Interpreter - Function Call', () => {
            this.runCode(\`orbit test():
    warp 42

star result = test()\`);
        });

        this.test('Interpreter - Class Creation', () => {
            this.runCode(\`galaxy Test:
    orbit init():
        self.value = 42

star instance = Test()\`);
        });

        this.test('Interpreter - Built-in Functions', () => {
            this.runCode(\`star nums = [1, 2, 3]
star len = length(nums)
star t = type(nums)\`);
        });
    }

    runCode(source) {
        const lexer = new Lexer(source);
        const tokens = lexer.scanTokens();
        const parser = new Parser(tokens);
        const ast = parser.parse();
        const interpreter = new Interpreter();
        
        // Capture output instead of printing
        const originalLog = console.log;
        let output = '';
        console.log = (...args) => {
            output += args.join(' ') + '\\n';
        };
        
        try {
            interpreter.interpret(ast.statements);
            return output;
        } finally {
            console.log = originalLog;
        }
    }
}

// Run tests if called directly
if (require.main === module) {
    const tester = new QuasarTest();
    tester.runTests();
}

module.exports = QuasarTest;
`;

createFile('tests/run-tests.js', testContent);

// =============================================================================
// DOCUMENTAÇÃO
// =============================================================================

const syntaxDocContent = `# 🌌 Quasar Language Syntax Reference

## Overview
Quasar is a modern programming language with Python-like indentation and cosmic-themed keywords. It features object-oriented programming, dynamic typing, and expressive syntax.

## Keywords

### Core Keywords (Cosmic Theme)
- \`star\` - Variable declaration (like \`let\`/\`var\`)
- \`orbit\` - Function definition (like \`def\`/\`function\`)
- \`galaxy\` - Class definition (like \`class\`)
- \`nebula\` - If statement (like \`if\`)
- \`comet\` - Else statement (like \`else\`)
- \`void\` - While loop (like \`while\`)
- \`spin\` - For loop (like \`for\`)
- \`warp\` - Return statement (like \`return\`)
- \`emit\` - Print/output (like \`print\`)

### Exception Handling
- \`nova\` - Try block (like \`try\`)
- \`eclipse\` - Except/catch block (like \`except\`)
- \`cosmos\` - Finally block (like \`finally\`)

### Import System
- \`quantum\` - Import statement (like \`import\`)
- \`dimension\` - From clause (like \`from\`)

### Literals
- \`energy\` - True boolean (like \`true\`)
- \`matter\` - False boolean (like \`false\`)
- \`space\` - Null/None value (like \`null\`/\`None\`)
- \`self\` - Self reference in classes (like \`this\`/\`self\`)
- \`super\` - Super class reference (like \`super\`)

## Data Types

### Numbers
\`\`\`quasar
star integer = 42
star float_num = 3.14159
star negative = -17
star scientific = 1.5e10
\`\`\`

### Strings
\`\`\`quasar
star single_quote = 'Hello'
star double_quote = "World"
star multiline = "This is a
multiline string"
\`\`\`

### Booleans
\`\`\`quasar
star is_active = energy    # True
star is_closed = matter    # False
\`\`\`

### Lists
\`\`\`quasar
star numbers = [1, 2, 3, 4, 5]
star mixed = [1, "hello", energy, space]
star empty = []
\`\`\`

### Dictionaries
\`\`\`quasar
star person = {"name": "Alice", "age": 30}
star config = {
    "debug": energy,
    "max_connections": 100
}
\`\`\`

## Variables

### Declaration
\`\`\`quasar
star name = "Quasar"
star age = 25
star height = 1.75
\`\`\`

### Assignment Operators
\`\`\`quasar
star x = 10
x = x + 5      # Regular assignment
x += 5         # Addition assignment
x -= 3         # Subtraction assignment
\`\`\`

## Functions

### Basic Function
\`\`\`quasar
orbit greet(name):
    emit "Hello, " + name + "!"

greet("Universe")
\`\`\`

### Function with Return
\`\`\`quasar
orbit add(a, b):
    warp a + b

star result = add(10, 20)
emit result    # Outputs: 30
\`\`\`

### Multiple Parameters
\`\`\`quasar
orbit calculate_area(length, width, height):
    star area = length * width
    star volume = area * height
    warp {"area": area, "volume": volume}

star result = calculate_area(5, 3, 2)
emit result["volume"]
\`\`\`

## Classes (Galaxies)

### Basic Class
\`\`\`quasar
galaxy Person:
    orbit init(name, age):
        self.name = name
        self.age = age
    
    orbit introduce():
        emit "Hi, I'm " + self.name
        emit "I'm " + str(self.age) + " years old"

star person = Person("Alice", 25)
person.introduce()
\`\`\`

### Inheritance
\`\`\`quasar
galaxy Animal:
    orbit init(name):
        self.name = name
    
    orbit speak():
        emit self.name + " makes a sound"

galaxy Dog(Animal):
    orbit init(name, breed):
        super.init(name)
        self.breed = breed
    
    orbit speak():
        emit self.name + " barks!"
    
    orbit get_info():
        warp self.name + " is a " + self.breed

star dog = Dog("Rex", "Golden Retriever")
dog.speak()          # Rex barks!
emit dog.get_info()  # Rex is a Golden Retriever
\`\`\`

### Method Override
\`\`\`quasar
galaxy Vehicle:
    orbit init(brand):
        self.brand = brand
        self.speed = 0
    
    orbit accelerate():
        self.speed = self.speed + 10
        emit "Accelerating..."

galaxy Spacecraft(Vehicle):
    orbit init(brand, fuel_type):
        super.init(brand)
        self.fuel_type = fuel_type
        self.altitude = 0
    
    orbit accelerate():
        super.accelerate()
        self.altitude = self.altitude + 1000
        emit "Rising to " + str(self.altitude) + "m altitude"
    
    orbit warp_drive():
        emit "Engaging warp drive!"
        self.speed = self.speed * 100

star ship = Spacecraft("Enterprise", "antimatter")
ship.accelerate()    # Accelerating... Rising to 1000m altitude
ship.warp_drive()    # Engaging warp drive!
\`\`\`

## Control Flow

### Conditional Statements
\`\`\`quasar
star temperature = 25

nebula temperature > 30:
    emit "It's hot!"
comet temperature > 20:
    emit "It's warm"
comet temperature > 10:
    emit "It's cool"
comet:
    emit "It's cold!"
\`\`\`

### Nested Conditionals
\`\`\`quasar
star weather = "sunny"
star temperature = 25

nebula weather == "sunny":
    nebula temperature > 20:
        emit "Perfect weather for outdoor activities!"
    comet:
        emit "Sunny but a bit cold"
comet weather == "rainy":
    emit "Better stay inside"
comet:
    emit "Unknown weather condition"
\`\`\`

### While Loops
\`\`\`quasar
star count = 0
void count < 5:
    emit "Count: " + str(count)
    star count = count + 1
\`\`\`

### For Loops (Simplified Implementation)
\`\`\`quasar
# Using while loop to simulate for loop
star items = ["apple", "banana", "cherry"]
star i = 0
void i < length(items):
    emit "Item " + str(i) + ": " + items[i]
    star i = i + 1
\`\`\`

## Operators

### Arithmetic Operators
\`\`\`quasar
star a = 10
star b = 3

emit a + b    # Addition: 13
emit a - b    # Subtraction: 7
emit a * b    # Multiplication: 30
emit a / b    # Division: 3.333...
emit a ** b   # Exponentiation: 1000
emit a % b    # Modulo: 1
\`\`\`

### Comparison Operators
\`\`\`quasar
star x = 5
star y = 10

emit x == y   # Equal: matter (false)
emit x != y   # Not equal: energy (true)
emit x < y    # Less than: energy (true)
emit x <= y   # Less than or equal: energy (true)
emit x > y    # Greater than: matter (false)
emit x >= y   # Greater than or equal: matter (false)
\`\`\`

### Logical Operators
\`\`\`quasar
star p = energy
star q = matter

emit p and q   # Logical AND: matter
emit p or q    # Logical OR: energy
emit not p     # Logical NOT: matter
\`\`\`

## Built-in Functions

### Type Functions
\`\`\`quasar
star value = 42
emit type(value)      # "number"

star text = "hello"
emit type(text)       # "string"

star flag = energy
emit type(flag)       # "energy"
\`\`\`

### Conversion Functions
\`\`\`quasar
star num_str = "123"
star number = int(num_str)    # Convert to integer
emit number + 10              # 133

star float_str = "3.14"
star decimal = float(float_str)  # Convert to float
emit decimal * 2                 # 6.28

star value = 42
star text = str(value)        # Convert to string
emit "The answer is " + text  # "The answer is 42"
\`\`\`

### Collection Functions
\`\`\`quasar
star numbers = [1, 2, 3, 4, 5]
emit length(numbers)          # 5

star text = "Hello"
emit length(text)             # 5

star data = {"a": 1, "b": 2}
emit length(data)             # 2
\`\`\`

### Utility Functions
\`\`\`quasar
star sequence = range(5)      # [0, 1, 2, 3, 4]
emit sequence

star negative = -42
emit abs(negative)            # 42

star a = 10
star b = 20
emit max(a, b)               # 20
emit min(a, b)               # 10
\`\`\`

## Exception Handling

### Basic Try-Except
\`\`\`quasar
nova:
    star result = 10 / 0
    emit result
eclipse error:
    emit "Error occurred: " + str(error)
cosmos:
    emit "This always runs"
\`\`\`

### Multiple Exception Types
\`\`\`quasar
nova:
    star user_input = input()
    star number = int(user_input)
    star result = 100 / number
    emit "Result: " + str(result)
eclipse error:
    emit "Something went wrong: " + str(error)
cosmos:
    emit "Cleanup completed"
\`\`\`

## List Operations

### List Creation and Access
\`\`\`quasar
star fruits = ["apple", "banana", "cherry"]
emit fruits[0]        # "apple"
emit fruits[1]        # "banana"

star fruits[0] = "orange"
emit fruits           # ["orange", "banana", "cherry"]
\`\`\`

### List Methods (Built-in)
\`\`\`quasar
star numbers = [1, 2, 3]
numbers.append(4)     # Add element (if implemented)
emit length(numbers)  # 4

star mixed = [1, "hello", energy]
emit type(mixed)      # "list"
\`\`\`

## Dictionary Operations

### Dictionary Creation and Access
\`\`\`quasar
star person = {"name": "Alice", "age": 30}
emit person["name"]   # "Alice"
emit person["age"]    # 30

star person["city"] = "New York"
emit person           # {"name": "Alice", "age": 30, "city": "New York"}
\`\`\`

### Dictionary Methods
\`\`\`quasar
star config = {"debug": energy, "port": 8080}
emit length(config)   # 2

# Check if key exists (if implemented)
nebula "debug" in config:
    emit "Debug mode is enabled"
\`\`\`

## Advanced Features

### Lambda Functions (Planned)
\`\`\`quasar
# Future feature - not yet implemented
star square = lambda x: x * x
emit square(5)        # 25
\`\`\`

### List Comprehensions (Planned)
\`\`\`quasar
# Future feature - not yet implemented  
star squares = [x * x for x in range(10)]
emit squares          # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]
\`\`\`

### Modules and Imports (Planned)
\`\`\`quasar
# Future feature - not yet implemented
quantum math_utils
dimension math_utils quantum sqrt, pow

star result = sqrt(16)
emit result           # 4.0
\`\`\`

## Comments

### Single Line Comments
\`\`\`quasar
# This is a single line comment
star value = 42  # Comment at end of line
\`\`\`

### Multi-line Comments
\`\`\`quasar
# This is a multi-line comment
# that spans several lines
# to document complex logic

star complex_calculation = 0
# Add more comments as needed
\`\`\`

## Style Guidelines

### Indentation
- Use 4 spaces for indentation
- Be consistent throughout your code
- Indentation is syntactically significant (like Python)

\`\`\`quasar
orbit example():
    star x = 10
    nebula x > 5:
        emit "x is greater than 5"
        nebula x > 8:
            emit "x is also greater than 8"
\`\`\`

### Naming Conventions
- Use snake_case for variables and functions
- Use PascalCase for classes (galaxies)
- Use descriptive names

\`\`\`quasar
star user_name = "alice"
star total_count = 0

orbit calculate_average(numbers):
    # Function logic here
    pass

galaxy SpaceshipEngine:
    # Class definition here
    pass
\`\`\`

### Code Organization
\`\`\`quasar
# Imports at the top (when implemented)
# quantum standard_library

# Constants
star MAX_CONNECTIONS = 100
star DEFAULT_TIMEOUT = 30

# Classes
galaxy DatabaseConnection:
    orbit init(host, port):
        self.host = host
        self.port = port

# Functions
orbit connect_to_database():
    warp DatabaseConnection("localhost", 5432)

# Main code
star db = connect_to_database()
emit "Connected to database"
\`\`\`

## Common Patterns

### Factory Pattern
\`\`\`quasar
galaxy ShapeFactory:
    orbit create_shape(shape_type, size):
        nebula shape_type == "circle":
            warp Circle(size)
        comet shape_type == "square":
            warp Square(size)
        comet:
            warp space

galaxy Circle:
    orbit init(radius):
        self.radius = radius
    
    orbit area():
        warp 3.14159 * self.radius ** 2

galaxy Square:
    orbit init(side):
        self.side = side
    
    orbit area():
        warp self.side ** 2

star factory = ShapeFactory()
star circle = factory.create_shape("circle", 5)
emit "Circle area: " + str(circle.area())
\`\`\`

### Observer Pattern
\`\`\`quasar
galaxy Observable:
    orbit init():
        self.observers = []
    
    orbit add_observer(observer):
        self.observers.append(observer)
    
    orbit notify_observers(data):
        star i = 0
        void i < length(self.observers):
            self.observers[i].update(data)
            star i = i + 1

galaxy Observer:
    orbit init(name):
        self.name = name
    
    orbit update(data):
        emit self.name + " received: " + str(data)

star subject = Observable()
star obs1 = Observer("Observer1")
star obs2 = Observer("Observer2")

subject.add_observer(obs1)
subject.add_observer(obs2)
subject.notify_observers("Hello Observers!")
\`\`\`

### Singleton Pattern
\`\`\`quasar
galaxy DatabaseManager:
    orbit init():
        nebula hasattr(DatabaseManager, "instance"):
            warp DatabaseManager.instance
        comet:
            self.connection = space
            DatabaseManager.instance = self
    
    orbit connect():
        nebula self.connection == space:
            self.connection = "Connected"
            emit "Database connected"
        comet:
            emit "Already connected"
    
    orbit get_connection():
        warp self.connection

star db1 = DatabaseManager()
star db2 = DatabaseManager()
db1.connect()
emit "Same instance: " + str(db1 == db2)  # Should be energy (true)
\`\`\`

## Performance Tips

### Efficient List Operations
\`\`\`quasar
# Pre-allocate lists when possible
star large_list = []
star i = 0
void i < 1000:
    large_list.append(i)
    star i = i + 1

# Use built-in functions
star numbers = range(1000)  # More efficient than manual loop
\`\`\`

### Memory Management
\`\`\`quasar
# Clear references when done with large objects
star big_data = [range(10000), range(10000), range(10000)]
# Use the data...
star big_data = space  # Clear reference to help garbage collection
\`\`\`

### Function Optimization
\`\`\`quasar
# Avoid repeated calculations in loops
star values = [1, 2, 3, 4, 5]
star length_values = length(values)  # Calculate once
star i = 0
void i < length_values:              # Use cached value
    emit values[i]
    star i = i + 1
\`\`\`

This completes the comprehensive Quasar language syntax reference. The language combines the expressiveness of Python with cosmic-themed keywords and maintains strong object-oriented programming capabilities.
`;

createFile('docs/syntax.md', syntaxDocContent);

// =============================================================================
// MAKEFILE E SCRIPTS AUXILIARES
// =============================================================================

const makefileContent = `# Quasar Language Makefile

.PHONY: test run clean install docs examples

# Default target
all: test examples

# Run tests
test:
	@echo "🧪 Running Quasar tests..."
	node tests/run-tests.js

# Run examples
examples:
	@echo "🌌 Running Quasar examples..."
	@echo "\\n=== Basic Example ==="
	node index.js examples/basic.qsr
	@echo "\\n=== OOP Example ==="
	node index.js examples/oop.qsr
	@echo "\\n=== Advanced Example ==="
	node index.js examples/advanced.qsr

# Start REPL
repl:
	@echo "🌌 Starting Quasar REPL..."
	node index.js

# Clean generated files
clean:
	@echo "🧹 Cleaning up..."
	rm -rf node_modules/
	rm -rf dist/
	rm -f *.log

# Install as global command
install:
	@echo "📦 Installing Quasar globally..."
	npm link
	@echo "✅ Quasar installed! Use 'quasar' command anywhere."

# Uninstall global command
uninstall:
	@echo "📦 Uninstalling Quasar..."
	npm unlink

# Generate documentation
docs:
	@echo "📚 Documentation available:"
	@echo "  - Syntax: docs/syntax.md"
	@echo "  - Examples: examples/"
	@echo "  - Tests: tests/"

# Run specific example
run-basic:
	node index.js examples/basic.qsr

run-oop:
	node index.js examples/oop.qsr

run-advanced:
	node index.js examples/advanced.qsr

# Development helpers
dev-test:
	@echo "🔄 Running development tests (watch mode simulation)..."
	while true; do \\
		make test; \\
		echo "Press Ctrl+C to stop, or any key to run again..."; \\
		read -n 1; \\
	done

# Benchmark (simple timing)
benchmark:
	@echo "⏱️  Running Quasar benchmarks..."
	@time node index.js examples/basic.qsr > /dev/null
	@time node index.js examples/oop.qsr > /dev/null
	@time node index.js examples/advanced.qsr > /dev/null

# Help
help:
	@echo "🌌 Quasar Language Makefile"
	@echo "Available targets:"
	@echo "  all         - Run tests and examples"
	@echo "  test        - Run test suite"
	@echo "  examples    - Run all examples"
	@echo "  repl        - Start interactive REPL"
	@echo "  install     - Install globally (npm link)"
	@echo "  uninstall   - Uninstall global command"
	@echo "  clean       - Clean generated files"
	@echo "  docs        - Show documentation info"
	@echo "  run-basic   - Run basic example"
	@echo "  run-oop     - Run OOP example"
	@echo "  run-advanced- Run advanced example"
	@echo "  benchmark   - Simple performance test"
	@echo "  help        - Show this help"
`;

createFile('Makefile', makefileContent);

// =============================================================================
// PACKAGE.JSON (sem NPM, mas para estrutura)
// =============================================================================

const packageJsonContent = `{
  "name": "quasar-lang",
  "version": "1.0.0",
  "description": "Quasar - A modern, expressive programming language with cosmic syntax",
  "main": "index.js",
  "bin": {
    "quasar": "./bin/quasar"
  },
  "scripts": {
    "start": "node index.js",
    "test": "node tests/run-tests.js",
    "repl": "node index.js",
    "examples": "make examples",
    "docs": "make docs"
  },
  "keywords": [
    "programming-language",
    "interpreter",
    "quasar",
    "cosmic",
    "python-like",
    "indentation-based",
    "object-oriented",
    "dynamic-typing",
    "ast",
    "compiler"
  ],
  "author": {
    "name": "Quasar Language Creator",
    "email": "creator@quasar-lang.org"
  },
  "license": "MIT",
  "engines": {
    "node": ">=14.0.0"
  },
  "repository": {
    "type": "git",
    "url": "git+https://github.com/quasar-lang/quasar.git"
  },
  "bugs": {
    "url": "https://github.com/quasar-lang/quasar/issues"
  },
  "homepage": "https://quasar-lang.org",
  "directories": {
    "doc": "docs",
    "example": "examples",
    "test": "tests"
  },
  "files": [
    "src/",
    "bin/",
    "examples/",
    "docs/",
    "index.js",
    "Makefile",
    "README.md",
    "LICENSE"
  ]
}`;

createFile('package.json', packageJsonContent);

// =============================================================================
// GITIGNORE
// =============================================================================

const gitignoreContent = `# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Coverage directory used by tools like istanbul
coverage/
*.lcov

# nyc test coverage
.nyc_output

# Logs
logs
*.log

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Optional npm cache directory
.npm

# Optional eslint cache
.eslintcache

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variables file
.env
.env.test

# IDE files
.vscode/
.idea/
*.swp
*.swo
*~

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# Build outputs
dist/
build/

# Test outputs
test-results/
coverage/

# Temporary files
tmp/
temp/

# Quasar specific
*.qsr.out
*.qsr.debug
quasar-cache/
`;

createFile('.gitignore', gitignoreContent);

// =============================================================================
// LICENSE
// =============================================================================

const licenseContent = `MIT License

Copyright (c) 2025 Quasar Programming Language

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`;

createFile('LICENSE', licenseContent);

// =============================================================================
// FINALIZAÇÃO
// =============================================================================

console.log('');
console.log('🎉 ===============================================');
console.log('🌌 QUASAR LANGUAGE CRIADA COM SUCESSO!');
console.log('================================================');
console.log('');
console.log('📁 Estrutura criada:');
console.log('   src/           - Código fonte da linguagem');
console.log('   ├── lexer/     - Análise léxica');
console.log('   ├── parser/    - Análise sintática');
console.log('   ├── interpreter/ - Interpretador');
console.log('   ├── runtime/   - Sistema de runtime');
console.log('   └── stdlib/    - Biblioteca padrão');
console.log('   examples/      - Exemplos de código');
console.log('   tests/         - Testes automatizados');
console.log('   docs/          - Documentação');
console.log('   bin/           - Executável');
console.log('');
console.log('🚀 Como usar:');
console.log('   # Executar arquivo:');
console.log('   node index.js examples/basic.qsr');
console.log('');
console.log('   # REPL interativo:');
console.log('   node index.js');
console.log('');
console.log('   # Executar testes:');
console.log('   node tests/run-tests.js');
console.log('   # ou');
console.log('   make test');
console.log('');
console.log('   # Instalar globalmente:');
console.log('   make install');
console.log('   # depois usar: quasar meuarquivo.qsr');
console.log('');
console.log('✨ Características da linguagem Quasar:');
console.log('   - Sintaxe cósmica (star, orbit, galaxy, etc.)');
console.log('   - Baseada em indentação (como Python)');
console.log('   - Orientada a objetos completa');
console.log('   - Sistema de tipos dinâmico');
console.log('   - Biblioteca padrão integrada');
console.log('   - Tratamento de exceções');
console.log('   - REPL interativo');
console.log('');
console.log('📚 Documentação:');
console.log('   docs/syntax.md - Referência completa da sintaxe');
console.log('');
console.log('🌟 PARABÉNS! Você criou sua segunda linguagem de programação!');
console.log('');

module.exports = { success: true, language: 'Quasar' };