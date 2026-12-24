/**
 * Quasar End-to-End Testing System
 * Testa cenários completos de uso da linguagem
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { QuasarTestFramework, expect } = require('./test_framework');

class E2ETestRunner {
    constructor() {
        this.testFramework = new QuasarTestFramework();
        this.tempFiles = [];
        this.tempDirs = [];
        this.testProjects = [];
    }

    // Create a temporary test project
    createTestProject(name, structure) {
        const tempDir = path.join(__dirname, '../../temp_e2e_projects');
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }
        
        const projectDir = path.join(tempDir, name);
        if (!fs.existsSync(projectDir)) {
            fs.mkdirSync(projectDir, { recursive: true });
        }
        
        this.tempDirs.push(projectDir);
        this.createProjectStructure(projectDir, structure);
        
        return projectDir;
    }

    createProjectStructure(baseDir, structure) {
        for (const [filePath, content] of Object.entries(structure)) {
            const fullPath = path.join(baseDir, filePath);
            const dir = path.dirname(fullPath);
            
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            
            fs.writeFileSync(fullPath, content, 'utf8');
            this.tempFiles.push(fullPath);
        }
    }

    // Execute Quasar program with extended timeout
    async executeQuasarProgram(filePath, timeout = 10000) {
        return new Promise((resolve, reject) => {
            const child = spawn('node', [path.join(__dirname, '../../index.js'), filePath], {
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
                reject(new Error('E2E test timeout'));
            }, timeout);
        });
    }

    // Clean up all temporary files and directories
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
        
        for (const dirPath of this.tempDirs) {
            try {
                if (fs.existsSync(dirPath)) {
                    fs.rmSync(dirPath, { recursive: true, force: true });
                }
            } catch (error) {
                console.warn(`Failed to clean up temp dir ${dirPath}:`, error.message);
            }
        }
        
        this.tempFiles = [];
        this.tempDirs = [];
    }

    // Test calculator application
    testCalculatorApp() {
        this.testFramework.describe('E2E: Calculator Application', () => {
            this.testFramework.it('should create a working calculator', async () => {
                const project = this.createTestProject('calculator_app', {
                    'main.qsr': `
                        galaxy Calculator:
                            orbit init():
                                self.memory = 0
                                self.history = []
                            
                            orbit add(a, b):
                                star result = a + b
                                push(self.history, str(a) + " + " + str(b) + " = " + str(result))
                                warp result
                            
                            orbit subtract(a, b):
                                star result = a - b
                                push(self.history, str(a) + " - " + str(b) + " = " + str(result))
                                warp result
                            
                            orbit multiply(a, b):
                                star result = a * b
                                push(self.history, str(a) + " * " + str(b) + " = " + str(result))
                                warp result
                            
                            orbit divide(a, b):
                                nebula b == 0:
                                    warp "Error: Division by zero"
                                comet:
                                    star result = a / b
                                    push(self.history, str(a) + " / " + str(b) + " = " + str(result))
                                    warp result
                            
                            orbit get_history():
                                warp self.history

                        orbit test_calculator():
                            star calc = Calculator()
                            
                            emit "Testing Calculator Application"
                            emit "================================"
                            
                            star sum = calc.add(10, 5)
                            emit "10 + 5 = " + str(sum)
                            
                            star diff = calc.subtract(20, 8)
                            emit "20 - 8 = " + str(diff)
                            
                            star product = calc.multiply(6, 7)
                            emit "6 * 7 = " + str(product)
                            
                            star quotient = calc.divide(15, 3)
                            emit "15 / 3 = " + str(quotient)
                            
                            star zero_div = calc.divide(10, 0)
                            emit "10 / 0 = " + str(zero_div)
                            
                            star history = calc.get_history()
                            emit "History entries: " + str(length(history))

                        test_calculator()
                    `
                });

                const result = await this.executeQuasarProgram(path.join(project, 'main.qsr'));
                
                expect(result.exitCode).toBe(0);
                expect(result.stdout).toContain('10 + 5 = 15');
                expect(result.stdout).toContain('20 - 8 = 12');
                expect(result.stdout).toContain('6 * 7 = 42');
                expect(result.stdout).toContain('15 / 3 = 5');
                expect(result.stdout).toContain('Error: Division by zero');
                expect(result.stdout).toContain('History entries: 4');
            });
        });
    }

    // Test todo list application
    testTodoApp() {
        this.testFramework.describe('E2E: Todo List Application', () => {
            this.testFramework.it('should manage a todo list', async () => {
                const project = this.createTestProject('todo_app', {
                    'main.qsr': `
                        galaxy TodoItem:
                            orbit init(title, description):
                                self.title = title
                                self.description = description
                                self.completed = matter
                                self.created_at = now()
                            
                            orbit complete():
                                self.completed = energy
                            
                            orbit to_string():
                                star status = nebula self.completed: "✓", comet: "○"
                                warp status + " " + self.title + " - " + self.description

                        galaxy TodoList:
                            orbit init():
                                self.items = []
                                self.next_id = 1
                            
                            orbit add_item(title, description):
                                star item = TodoItem(title, description)
                                item.id = self.next_id
                                self.next_id = self.next_id + 1
                                push(self.items, item)
                                warp item.id
                            
                            orbit complete_item(id):
                                star i = 0
                                void i < length(self.items):
                                    nebula self.items[i].id == id:
                                        self.items[i].complete()
                                        warp energy
                                    i = i + 1
                                warp matter
                            
                            orbit get_completed_count():
                                star count = 0
                                star i = 0
                                void i < length(self.items):
                                    nebula self.items[i].completed:
                                        count = count + 1
                                    i = i + 1
                                warp count
                            
                            orbit get_total_count():
                                warp length(self.items)

                        orbit test_todo_app():
                            star todo_list = TodoList()
                            
                            emit "Todo List Application Test"
                            emit "============================="
                            
                            star id1 = todo_list.add_item("Learn Quasar", "Study the programming language")
                            star id2 = todo_list.add_item("Write tests", "Create comprehensive test suite")
                            star id3 = todo_list.add_item("Deploy app", "Deploy to production")
                            
                            emit "Added 3 todo items"
                            emit "Total items: " + str(todo_list.get_total_count())
                            emit "Completed items: " + str(todo_list.get_completed_count())
                            
                            todo_list.complete_item(id1)
                            todo_list.complete_item(id2)
                            
                            emit "After completing 2 items:"
                            emit "Total items: " + str(todo_list.get_total_count())
                            emit "Completed items: " + str(todo_list.get_completed_count())

                        test_todo_app()
                    `
                });

                const result = await this.executeQuasarProgram(path.join(project, 'main.qsr'));
                
                expect(result.exitCode).toBe(0);
                expect(result.stdout).toContain('Added 3 todo items');
                expect(result.stdout).toContain('Total items: 3');
                expect(result.stdout).toContain('Completed items: 0');
                expect(result.stdout).toContain('Completed items: 2');
            });
        });
    }

    // Test data processing application
    testDataProcessingApp() {
        this.testFramework.describe('E2E: Data Processing Application', () => {
            this.testFramework.it('should process and analyze data', async () => {
                const project = this.createTestProject('data_app', {
                    'main.qsr': `
                        galaxy DataProcessor:
                            orbit init():
                                self.data = []
                            
                            orbit add_data(values):
                                self.data = values
                            
                            orbit calculate_average():
                                nebula length(self.data) == 0:
                                    warp 0
                                
                                star sum = 0
                                star i = 0
                                void i < length(self.data):
                                    sum = sum + self.data[i]
                                    i = i + 1
                                
                                warp sum / length(self.data)
                            
                            orbit find_max():
                                nebula length(self.data) == 0:
                                    warp null
                                
                                star max_val = self.data[0]
                                star i = 1
                                void i < length(self.data):
                                    nebula self.data[i] > max_val:
                                        max_val = self.data[i]
                                    i = i + 1
                                
                                warp max_val
                            
                            orbit find_min():
                                nebula length(self.data) == 0:
                                    warp null
                                
                                star min_val = self.data[0]
                                star i = 1
                                void i < length(self.data):
                                    nebula self.data[i] < min_val:
                                        min_val = self.data[i]
                                    i = i + 1
                                
                                warp min_val
                            
                            orbit get_summary():
                                star summary = {
                                    "count": length(self.data),
                                    "average": self.calculate_average(),
                                    "max": self.find_max(),
                                    "min": self.find_min()
                                }
                                warp summary

                        orbit test_data_processing():
                            star processor = DataProcessor()
                            star sample_data = [10, 25, 5, 30, 15, 40, 20, 35]
                            
                            emit "Data Processing Application Test"
                            emit "=================================="
                            
                            processor.add_data(sample_data)
                            
                            star summary = processor.get_summary()
                            
                            emit "Dataset: [10, 25, 5, 30, 15, 40, 20, 35]"
                            emit "Count: " + str(summary["count"])
                            emit "Average: " + str(summary["average"])
                            emit "Maximum: " + str(summary["max"])
                            emit "Minimum: " + str(summary["min"])

                        test_data_processing()
                    `
                });

                const result = await this.executeQuasarProgram(path.join(project, 'main.qsr'));
                
                expect(result.exitCode).toBe(0);
                expect(result.stdout).toContain('Count: 8');
                expect(result.stdout).toContain('Average: 22.5');
                expect(result.stdout).toContain('Maximum: 40');
                expect(result.stdout).toContain('Minimum: 5');
            });
        });
    }

    // Test error handling scenarios
    testErrorHandlingApp() {
        this.testFramework.describe('E2E: Error Handling Scenarios', () => {
            this.testFramework.it('should handle various error conditions', async () => {
                const project = this.createTestProject('error_app', {
                    'main.qsr': `
                        orbit test_error_handling():
                            emit "Error Handling Test Suite"
                            emit "=========================="
                            
                            # Test 1: Division by zero
                            nova:
                                star result = 10 / 0
                                emit "This should not print"
                            eclipse error:
                                emit "✓ Caught division by zero error"
                            
                            # Test 2: Array index out of bounds
                            nova:
                                star arr = [1, 2, 3]
                                star value = arr[10]
                                emit "This should not print"
                            eclipse error:
                                emit "✓ Caught array index error"
                            
                            # Test 3: Function with proper error handling
                            orbit safe_divide(a, b):
                                nova:
                                    nebula b == 0:
                                        warp "Error: Cannot divide by zero"
                                    comet:
                                        warp a / b
                                eclipse error:
                                    warp "Unexpected error occurred"
                            
                            emit "Safe division 10/2: " + str(safe_divide(10, 2))
                            emit "Safe division 10/0: " + str(safe_divide(10, 0))
                            
                            emit "All error handling tests completed"

                        test_error_handling()
                    `
                });

                const result = await this.executeQuasarProgram(path.join(project, 'main.qsr'));
                
                expect(result.exitCode).toBe(0);
                expect(result.stdout).toContain('✓ Caught division by zero error');
                expect(result.stdout).toContain('Safe division 10/2: 5');
                expect(result.stdout).toContain('Safe division 10/0: Error: Cannot divide by zero');
                expect(result.stdout).toContain('All error handling tests completed');
            });
        });
    }

    // Run all E2E tests
    async runAllTests(options = {}) {
        console.log('🎭 Running End-to-End Tests...\n');
        
        try {
            this.testCalculatorApp();
            this.testTodoApp();
            this.testDataProcessingApp();
            this.testErrorHandlingApp();
            
            const results = await this.testFramework.run(options);
            return results;
            
        } finally {
            this.cleanup();
        }
    }
}

module.exports = E2ETestRunner;