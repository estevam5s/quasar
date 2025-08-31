#!/usr/bin/env node

const fs = require('fs');
const Lexer = require('./src/lexer/lexer');

const source = fs.readFileSync('examples/basic.qsr', 'utf8');
const lexer = new Lexer(source);

try {
    const tokens = lexer.scanTokens();
    tokens.forEach((token, index) => {
        console.log(`${index}: ${token.type} "${token.lexeme}" (line ${token.line})`);
    });
} catch (error) {
    console.error("Error:", error.message);
}