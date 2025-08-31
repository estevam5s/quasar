const Lexer = require('../src/lexer/lexer');

const source = 'star f = (x) => x + 1';
console.log("Tokenizing:", source);

const lexer = new Lexer(source);
const tokens = lexer.scanTokens();

tokens.forEach(token => {
    console.log(`${token.type}: "${token.lexeme}"`);
});