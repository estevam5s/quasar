const Lexer = require('./src/lexer/lexer');
const Parser = require('./src/parser/parser');

const code = `constellation "test.db"`;
const lexer = new Lexer(code);
const tokens = lexer.scanTokens();

console.log('Tokens:', tokens.map(t => `${t.type}: ${t.lexeme}`));

try {
    const parser = new Parser(tokens);
    const ast = parser.parse();
    console.log('AST:', JSON.stringify(ast, null, 2));
} catch (error) {
    console.error('Parser error:', error.message);
}