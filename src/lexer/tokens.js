/**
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
    INTERFACE: 'INTERFACE', // Interface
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
    PRIVATE: 'PRIVATE',    // Private
    PROTECTED: 'PROTECTED', // Protected
    PUBLIC: 'PUBLIC',      // Public
    ABSTRACT: 'ABSTRACT',  // Abstract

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
    IN: 'IN',               // in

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
    LAMBDA: 'LAMBDA',       // =>
    MATCH: 'MATCH',         // match
    CASE: 'CASE',           // case
    DEFAULT: 'DEFAULT',     // default
    FOREACH: 'FOREACH',     // foreach
    BREAK: 'BREAK',         // break
    CONTINUE: 'CONTINUE',   // continue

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
        return `Token(${this.type}, ${this.lexeme}, ${this.literal})`;
    }
}

module.exports = { TokenType, Token };
