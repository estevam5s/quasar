const Lexer = require('./src/lexer/lexer');

const code = `constellation "test.db"`;
const lexer = new Lexer(code);
const tokens = lexer.scanTokens();

console.log('Tokens:', tokens.map(t => `${t.type}: ${t.lexeme}`));