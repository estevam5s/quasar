/**
 * Quasar Integration Testing System
 * Testa a integração entre componentes da linguagem
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { QuasarTestFramework, expect } = require('./test_framework');

const Lexer = require('../lexer/lexer');
const Parser = require('../parser/parser');
const Interpreter = require('../interpreter/interpreter');

class IntegrationTestRunner {
    constructor() {
        this.testFramework = new QuasarTestFramework();
        this.tempFiles = [];
        this.testResults = [];
    }

    // Create temporary test file
    createTempFile(content, extension = '.qsr') {
        const tempDir = path.join(__dirname, '../../temp_test_files');
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }
        
        const filename = `test_${Date.now()}_${Math.random().toString(36).substr(2, 9)}${extension}`;
        const filepath = path.join(tempDir, filename);
        
        fs.writeFileSync(filepath, content, 'utf8');
        this.tempFiles.push(filepath);
        
        return filepath;
    }

    // Clean up temporary files
    cleanup() {
        for (const filepath of this.tempFiles) {
            try {
                if (fs.existsSync(filepath)) {
                    fs.unlinkSync(filepath);
                }
            } catch (error) {
                console.warn(`Failed to clean up temp file ${filepath}:`, error.message);
            }
        }
        this.tempFiles = [];
    }

    // Execute Quasar code and capture output
    async executeQuasarCode(code, timeout = 5000) {
        const tempFile = this.createTempFile(code);
        
        return new Promise((resolve, reject) => {
            const child = spawn('node', [path.join(__dirname, '../../index.js'), tempFile], {
                stdio: 'pipe',
                timeout: timeout
            });

            let stdout = '';
            let stderr = '';

            child.stdout.on('data', (data) => {
                stdout += data.toString();
            });

            child.stderr.on('data', (data) => {
                stderr += data.toString();
            });

            child.on('close', (code) => {
                resolve({
                    exitCode: code,
                    stdout: stdout.trim(),
                    stderr: stderr.trim()
                });
            });

            child.on('error', (error) => {
                reject(error);
            });

            setTimeout(() => {
                child.kill('SIGKILL');
                reject(new Error('Process timeout'));
            }, timeout);
        });
    }

    // Test lexer-parser integration
    testLexerParserIntegration() {
        this.testFramework.describe('Lexer-Parser Integration', () => {
            this.testFramework.it('should handle complex expressions', () => {
                const code = 'star result = (10 + 20) * 3 - 5 / 2';
                const lexer = new Lexer(code);
                const tokens = lexer.scanTokens();
                const parser = new Parser(tokens);
                const ast = parser.parse();
                
                expect(ast.statements).toHaveLength(1);
                expect(ast.statements[0].constructor.name).toBe('VariableDeclarationNode');
            });

            this.testFramework.it('should handle function definitions with complex bodies', () => {
                const code = `
                orbit fibonacci(n):
                    nebula n <= 1:
                        warp n
                    comet:
                        warp fibonacci(n - 1) + fibonacci(n - 2)
                `;
                
                const lexer = new Lexer(code);
                const tokens = lexer.scanTokens();
                const parser = new Parser(tokens);
                const ast = parser.parse();
                
                expect(ast.statements).toHaveLength(1);
                expect(ast.statements[0].constructor.name).toBe('FunctionDeclarationNode');
            });

            this.testFramework.it('should handle class definitions with inheritance', () => {
                const code = `
                galaxy Animal:
                    orbit init(name):
                        self.name = name
                    
                    orbit speak():
                        emit "Animal makes sound"

                galaxy Dog extends Animal:
                    orbit speak():
                        emit self.name + " barks"
                `;
                
                const lexer = new Lexer(code);
                const tokens = lexer.scanTokens();
                const parser = new Parser(tokens);
                const ast = parser.parse();
                
                expect(ast.statements).toHaveLength(2);
            });
        });
    }

    // Test parser-interpreter integration
    testParserInterpreterIntegration() {
        this.testFramework.describe('Parser-Interpreter Integration', () => {
            this.testFramework.it('should execute arithmetic operations correctly', async () => {
                const result = await this.executeQuasarCode('emit str(2 + 3 * 4)');
                expect(result.stdout).toBe('14');
                expect(result.exitCode).toBe(0);
            });

            this.testFramework.it('should handle variable assignments and usage', async () => {
                const code = `
                star x = 10
                star y = 20
                emit str(x + y)
                `;
                const result = await this.executeQuasarCode(code);
                expect(result.stdout).toBe('30');
                expect(result.exitCode).toBe(0);
            });

            this.testFramework.it('should execute functions correctly', async () => {
                const code = `
                orbit add(a, b):
                    warp a + b
                
                star result = add(15, 25)
                emit str(result)
                `;
                const result = await this.executeQuasarCode(code);
                expect(result.stdout).toBe('40');
                expect(result.exitCode).toBe(0);
            });

            this.testFramework.it('should handle class instantiation and method calls', async () => {
                const code = `
                galaxy Calculator:
                    orbit init():
                        self.value = 0
                    
                    orbit add(n):
                        self.value = self.value + n
                        warp self.value
                
                star calc = Calculator()
                star result = calc.add(42)
                emit str(result)
                `;
                const result = await this.executeQuasarCode(code);
                expect(result.stdout).toBe('42');
                expect(result.exitCode).toBe(0);
            });
        });
    }

    // Test full language integration
    testFullLanguageIntegration() {
        this.testFramework.describe('Full Language Integration', () => {
            this.testFramework.it('should handle complex program with all features', async () => {
                const code = `
                galaxy BankAccount:
                    orbit init(initial_balance):
                        self.balance = initial_balance
                        self.transactions = []
                    
                    orbit deposit(amount):
                        self.balance = self.balance + amount
                        push(self.transactions, "Deposit: " + str(amount))
                        warp self.balance
                    
                    orbit withdraw(amount):
                        nebula amount <= self.balance:
                            self.balance = self.balance - amount
                            push(self.transactions, "Withdrawal: " + str(amount))
                            warp self.balance
                        comet:
                            warp "Insufficient funds"
                
                orbit test_banking():
                    star account = BankAccount(1000)
                    star balance1 = account.deposit(500)
                    star balance2 = account.withdraw(200)
                    warp balance2
                
                star final_balance = test_banking()
                emit str(final_balance)
                `;
                
                const result = await this.executeQuasarCode(code);
                expect(result.stdout).toBe('1300');
                expect(result.exitCode).toBe(0);
            });

            this.testFramework.it('should handle error conditions gracefully', async () => {
                const code = `
                nova:
                    star x = 10 / 0
                    emit "Should not reach here"
                eclipse error:
                    emit "Caught error: Division by zero"
                `;
                
                const result = await this.executeQuasarCode(code);
                expect(result.stdout).toContain('Caught error');
                expect(result.exitCode).toBe(0);
            });

            this.testFramework.it('should handle lambdas and higher-order functions', async () => {
                const code = `
                star numbers = [1, 2, 3, 4, 5]
                star doubled = []
                
                star doubler = (x) => x * 2
                
                star i = 0
                void i < length(numbers):
                    push(doubled, doubler(numbers[i]))
                    i = i + 1
                
                emit str(doubled[2])  # Should be 6 (3 * 2)
                `;
                
                const result = await this.executeQuasarCode(code);
                expect(result.stdout).toBe('6');
                expect(result.exitCode).toBe(0);
            });
        });
    }

    // Test module system integration
    testModuleIntegration() {
        this.testFramework.describe('Module System Integration', () => {
            this.testFramework.it('should load and use built-in modules', async () => {
                const code = `
                star numbers = [5, 2, 8, 1, 9]
                sort(numbers)
                emit str(numbers[0])  # Should be 1 after sorting
                `;
                
                const result = await this.executeQuasarCode(code);
                expect(result.stdout).toBe('1');
                expect(result.exitCode).toBe(0);
            });

            this.testFramework.it('should handle string manipulation functions', async () => {
                const code = `
                star text = "Hello World"
                star upper_text = upper(text)
                star length_text = length(text)
                emit upper_text
                emit str(length_text)
                `;
                
                const result = await this.executeQuasarCode(code);
                const lines = result.stdout.split('\n');
                expect(lines[0]).toBe('HELLO WORLD');
                expect(lines[1]).toBe('11');
                expect(result.exitCode).toBe(0);
            });

            this.testFramework.it('should handle mathematical operations', async () => {
                const code = `
                emit str(abs(-42))
                emit str(max(10, 25))
                emit str(min(10, 25))
                emit str(sqrt(16))
                `;
                
                const result = await this.executeQuasarCode(code);
                const lines = result.stdout.split('\n');
                expect(lines[0]).toBe('42');
                expect(lines[1]).toBe('25');
                expect(lines[2]).toBe('10');
                expect(lines[3]).toBe('4');
                expect(result.exitCode).toBe(0);
            });
        });
    }

    // Run all integration tests
    async runAllTests(options = {}) {
        console.log('🔗 Running Integration Tests...\n');
        
        try {
            this.testLexerParserIntegration();
            this.testParserInterpreterIntegration();
            this.testFullLanguageIntegration();
            this.testModuleIntegration();
            
            const results = await this.testFramework.run(options);
            return results;
            
        } finally {
            this.cleanup();
        }
    }
}

module.exports = IntegrationTestRunner;