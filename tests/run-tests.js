#!/usr/bin/env node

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
            console.log(`✅ ${name}`);
            this.passed++;
        } catch (error) {
            console.log(`❌ ${name}: ${error.message}`);
            this.failed++;
        }
    }

    runTests() {
        console.log('🌌 Running Quasar Language Tests...');
        console.log('===================================\n');

        // Lexer tests
        this.testLexer();
        
        // Parser tests  
        this.testParser();
        
        // Interpreter tests
        this.testInterpreter();

        // Summary
        console.log(`\n📊 Test Results:`);
        console.log(`   Passed: ${this.passed}`);
        console.log(`   Failed: ${this.failed}`);
        console.log(`   Total: ${this.passed + this.failed}`);
        
        if (this.failed > 0) {
            console.log(`\n⚠️  ${this.failed} test(s) failed.`);
            process.exit(1);
        } else {
            console.log(`\n🎉 All tests passed!`);
        }
    }

    testLexer() {
        this.test('Lexer - Keywords', () => {
            const lexer = new Lexer('star orbit galaxy nebula comet emit');
            const tokens = lexer.scanTokens();
            
            const expectedTypes = ['STAR', 'ORBIT', 'GALAXY', 'NEBULA', 'COMET', 'EMIT', 'EOF'];
            const actualTypes = tokens.map(t => t.type);
            
            if (JSON.stringify(actualTypes) !== JSON.stringify(expectedTypes)) {
                throw new Error(`Expected ${expectedTypes}, got ${actualTypes}`);
            }
        });

        this.test('Lexer - Numbers and Strings', () => {
            const lexer = new Lexer('42 3.14 "hello" \'world\'');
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
                throw new Error(`Operator tokenization failed`);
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
            const lexer = new Lexer(`orbit test():
    emit "hello"`);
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
            this.runCode(`star x = 42
star y = x + 8`);
        });

        this.test('Interpreter - Function Call', () => {
            this.runCode(`orbit test():
    warp 42

star result = test()`);
        });

        this.test('Interpreter - Class Creation', () => {
            this.runCode(`galaxy Test:
    orbit init():
        self.value = 42

star instance = Test()`);
        });

        this.test('Interpreter - Built-in Functions', () => {
            this.runCode(`star nums = [1, 2, 3]
star len = length(nums)
star t = type(nums)`);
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
            output += args.join(' ') + '\n';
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
