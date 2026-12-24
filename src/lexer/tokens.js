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

    // Database keywords (cósmicos para banco de dados)
    CONSTELLATION: 'CONSTELLATION', // Connect to database
    PULSAR: 'PULSAR',         // Execute SQL query
    SUPERNOVA: 'SUPERNOVA',   // Close connection
    BLACKHOLE: 'BLACKHOLE',   // Create table
    METEORITE: 'METEORITE',   // Insert data
    ASTEROID: 'ASTEROID',     // Select data
    COMET_TAIL: 'COMET_TAIL', // Update data
    NEBULA_DUST: 'NEBULA_DUST', // Delete data
    STARFIELD: 'STARFIELD',   // SELECT in query builder
    COSMOS_FROM: 'COSMOS_FROM', // FROM clause
    UNIVERSE_WHERE: 'UNIVERSE_WHERE', // WHERE clause
    GALACTIC_ORDER: 'GALACTIC_ORDER', // ORDER BY
    DIMENSION_LIMIT: 'DIMENSION_LIMIT', // LIMIT
    GALAXY_MODEL: 'GALAXY_MODEL', // Define ORM model
    SOLAR_SYSTEM: 'SOLAR_SYSTEM', // Get model
    PLANET_CREATE: 'PLANET_CREATE', // Create instance
    MOON_FIND: 'MOON_FIND',   // Find one
    STAR_FIND_ALL: 'STAR_FIND_ALL', // Find all
    ORBIT_UPDATE: 'ORBIT_UPDATE', // Update
    VOID_DELETE: 'VOID_DELETE', // Delete
    GRAVITY_COUNT: 'GRAVITY_COUNT', // Count
    TEMPORAL_SHIFT: 'TEMPORAL_SHIFT', // Migration up
    TIME_WARP: 'TIME_WARP',   // Migration down
    CONSTELLATION_SYNC: 'CONSTELLATION_SYNC', // Sync models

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
