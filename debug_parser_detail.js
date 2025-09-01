const Lexer = require('./src/lexer/lexer');
const Parser = require('./src/parser/parser');

const code = `constellation "test.db"`;
const lexer = new Lexer(code);
const tokens = lexer.scanTokens();

console.log('Tokens:', tokens.map(t => `${t.type}: ${t.lexeme}`));

try {
    const parser = new Parser(tokens);
    const ast = parser.parse();
    
    console.log('\nAST Root:', ast.constructor.name);
    console.log('First statement:', ast.statements[0].constructor.name);
    
    const dbNode = ast.statements[0];
    console.log('Database node path:', dbNode.path);
    console.log('Path constructor:', dbNode.path.constructor.name);
    console.log('Path has accept?', typeof dbNode.path.accept);
    console.log('Path value:', dbNode.path.value);
    
} catch (error) {
    console.error('Parser error:', error.message);
}