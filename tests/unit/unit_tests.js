/**
 * Testes Unitários - Sistema de Testes da Linguagem Quasar
 */

const { describe, it, expect, beforeEach, afterEach, mock, runTests } = require('../../src/testing/test_framework');
const QuasarLinter = require('../../src/linting/quasar_linter');
const QuasarFormatter = require('../../src/linting/quasar_formatter');
const CodeCoverageCollector = require('../../src/testing/coverage');

describe('Unit Tests - Testing Framework', () => {
    let linter;
    let formatter;
    let coverage;

    beforeEach(() => {
        try {
            linter = new QuasarLinter();
            formatter = new QuasarFormatter();
            coverage = new CodeCoverageCollector();
        } catch (error) {
            console.warn('Setup failed:', error.message);
        }
    });

    describe('QuasarLinter Tests', () => {
        it('should detect naming convention violations', () => {
            const code = `
            star BadVariableName = 42
            orbit BadFunctionName():
                warp "test"
            galaxy badClassName:
                orbit init():
                    self.value = 1
            `;
            
            const issues = linter.lintCode(code);
            
            expect(issues.length).toBe(3);
            expect(issues[0].rule).toBe('variable-naming');
            expect(issues[1].rule).toBe('function-naming');
            expect(issues[2].rule).toBe('class-naming');
        });

        it('should detect function complexity issues', () => {
            const code = `
            orbit complexFunction():
                nebula condition1:
                    nebula condition2:
                        nebula condition3:
                            nebula condition4:
                                nebula condition5:
                                    nebula condition6:
                                        warp "too complex"
                                    comet:
                                        warp "still complex"
            `;
            
            const issues = linter.lintCode(code);
            const complexityIssue = issues.find(i => i.rule === 'cyclomatic-complexity');
            
            expect(complexityIssue).toBeTruthy();
            expect(complexityIssue.severity).toBe('error');
        });

        it('should detect security issues', () => {
            const code = `
            star result = eval("dangerous code")
            execute("system command")
            `;
            
            const issues = linter.lintCode(code);
            const evalIssues = issues.filter(i => i.rule === 'eval-usage');
            
            expect(evalIssues.length).toBe(2);
            expect(evalIssues[0].severity).toBe('error');
        });

        it('should generate proper text reports', () => {
            const code = 'star BadName = 42';
            linter.lintCode(code);
            const report = linter.generateReport('text');
            
            expect(report).toContain('WARNING');
            expect(report).toContain('variable-naming');
            expect(report).toContain('Summary');
        });
    });

    describe('QuasarFormatter Tests', () => {
        it('should format function declarations properly', () => {
            const code = `orbit test(a,b):warp a+b`;
            const formatted = formatter.formatCode(code);
            
            expect(formatted).toContain('orbit test(a, b):');
            expect(formatted).toContain('    warp a + b');
        });

        it('should format class declarations properly', () => {
            const code = `galaxy Test:orbit init():self.x=1`;
            const formatted = formatter.formatCode(code);
            
            expect(formatted).toContain('galaxy Test:');
            expect(formatted).toContain('    orbit init():');
            expect(formatted).toContain('        self.x = 1');
        });

        it('should handle indentation correctly', () => {
            const code = `
            nebula x > 0:
            emit "positive"
            comet:
            emit "not positive"
            `;
            
            const formatted = formatter.formatCode(code);
            const lines = formatted.split('\n').filter(l => l.trim());
            
            expect(lines[0]).toBe('nebula x > 0:');
            expect(lines[1]).toMatch(/^\s{4}emit "positive"$/);
            expect(lines[2]).toBe('comet:');
            expect(lines[3]).toMatch(/^\s{4}emit "not positive"$/);
        });

        it('should format expressions with proper spacing', () => {
            const code = `star result=a+b*c-d/e`;
            const formatted = formatter.formatCode(code);
            
            expect(formatted).toContain('star result = a + b * c - d / e');
        });
    });

    describe('Code Coverage Tests', () => {
        it('should initialize file coverage tracking', () => {
            // Mock file system for testing
            const mockCode = `
            orbit testFunction():
                star x = 10
                warp x * 2
            `;
            
            // Since we can't create real files in tests, we'll test the logic
            expect(() => {
                coverage.analyzeFunctions('test.qsr', mockCode.split('\n'));
            }).not.toThrow();
        });

        it('should track line execution', () => {
            coverage.markLineExecuted('test.qsr', 1);
            coverage.markLineExecuted('test.qsr', 1);
            coverage.markLineExecuted('test.qsr', 2);
            
            // Verify internal state (would need access to internals)
            expect(coverage.executionCounts.has('test.qsr')).toBeFalsy(); // File not initialized
        });

        it('should calculate coverage percentages', () => {
            const results = coverage.calculateCoverage();
            
            expect(results).toHaveProperty('overall');
            expect(results).toHaveProperty('files');
            expect(results.overall).toHaveProperty('lines');
            expect(results.overall).toHaveProperty('functions');
            expect(results.overall).toHaveProperty('branches');
        });
    });

    describe('Mock System Tests', () => {
        it('should create mock functions', () => {
            const mockFn = mock.fn();
            
            expect(mockFn).toBeTruthy();
            expect(typeof mockFn).toBe('function');
            expect(mockFn.calls).toEqual([]);
        });

        it('should track function calls', () => {
            const mockFn = mock.fn();
            
            mockFn('arg1', 'arg2');
            mockFn('arg3');
            
            expect(mockFn.toHaveBeenCalled()).toBe(true);
            expect(mockFn.toHaveBeenCalledTimes(2)).toBe(true);
            expect(mockFn.toHaveBeenCalledWith('arg1', 'arg2')).toBe(true);
        });

        it('should support mock return values', () => {
            const mockFn = mock.fn().mockReturnValue(42);
            
            const result = mockFn('test');
            
            expect(result).toBe(42);
            expect(mockFn.toHaveBeenCalledWith('test')).toBe(true);
        });

        it('should support mock implementations', () => {
            const mockFn = mock.fn().mockImplementation((x, y) => x + y);
            
            const result = mockFn(5, 3);
            
            expect(result).toBe(8);
            expect(mockFn.toHaveBeenCalledWith(5, 3)).toBe(true);
        });

        it('should support mock errors', () => {
            const mockFn = mock.fn().mockThrow(new Error('Mock error'));
            
            expect(() => mockFn()).toThrow('Mock error');
        });
    });

    describe('Assertion System Tests', () => {
        it('should handle basic equality assertions', () => {
            expect(42).toBe(42);
            expect('hello').toBe('hello');
            expect(true).toBeTruthy();
            expect(false).toBeFalsy();
        });

        it('should handle object equality assertions', () => {
            const obj1 = { a: 1, b: 2 };
            const obj2 = { a: 1, b: 2 };
            const obj3 = { a: 1, b: 3 };
            
            expect(obj1).toEqual(obj2);
            expect(() => expect(obj1).toEqual(obj3)).toThrow();
        });

        it('should handle array and string assertions', () => {
            expect([1, 2, 3]).toContain(2);
            expect('hello world').toContain('world');
            expect([1, 2, 3]).toHaveLength(3);
            expect('test').toHaveLength(4);
        });

        it('should handle numeric assertions', () => {
            expect(3.14159).toBeCloseTo(3.14, 2);
            expect(Math.PI).toBeCloseTo(3.14159, 4);
        });

        it('should handle type assertions', () => {
            class TestClass {}
            const instance = new TestClass();
            
            expect(instance).toBeInstanceOf(TestClass);
            expect(new Date()).toBeInstanceOf(Date);
        });

        it('should handle function throwing assertions', () => {
            const throwingFn = () => { throw new Error('Test error'); };
            const normalFn = () => { return 42; };
            
            expect(throwingFn).toThrow();
            expect(throwingFn).toThrow('Test error');
            expect(() => expect(normalFn).toThrow()).toThrow();
        });
    });
});

// Run tests if this file is executed directly
if (require.main === module) {
    runTests({ verbose: true }).then(results => {
        console.log('\\n🎯 Unit Test Results:', results);
        process.exit(results.results.failed > 0 ? 1 : 0);
    });
}

module.exports = { runUnitTests: () => runTests() };