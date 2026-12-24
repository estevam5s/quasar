/**
 * Quasar Language Testing Framework
 * Sistema completo de testes unitários, integração e E2E
 */

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

// Core testing framework
class QuasarTestFramework {
    constructor() {
        this.suites = new Map();
        this.results = {
            passed: 0,
            failed: 0,
            skipped: 0,
            total: 0
        };
        this.coverage = new Map();
        this.hooks = {
            beforeAll: [],
            afterAll: [],
            beforeEach: [],
            afterEach: []
        };
        this.currentSuite = null;
        this.timeout = 5000; // 5 seconds default
        this.verbose = false;
    }

    // Test suite creation
    describe(name, suiteFn) {
        const suite = new TestSuite(name, this);
        this.suites.set(name, suite);
        this.currentSuite = suite;
        
        try {
            suiteFn();
        } catch (error) {
            console.error(`Error in test suite ${name}:`, error);
        }
        
        this.currentSuite = null;
        return suite;
    }

    // Individual test case
    it(name, testFn, options = {}) {
        if (!this.currentSuite) {
            throw new Error('Test must be inside a describe block');
        }
        
        const test = new TestCase(name, testFn, {
            timeout: options.timeout || this.timeout,
            skip: options.skip || false,
            only: options.only || false
        });
        
        this.currentSuite.addTest(test);
        return test;
    }

    // Skipped test
    xit(name, testFn) {
        return this.it(name, testFn, { skip: true });
    }

    // Only run this test
    fit(name, testFn) {
        return this.it(name, testFn, { only: true });
    }

    // Hooks
    beforeAll(fn) {
        if (this.currentSuite) {
            this.currentSuite.hooks.beforeAll.push(fn);
        } else {
            this.hooks.beforeAll.push(fn);
        }
    }

    afterAll(fn) {
        if (this.currentSuite) {
            this.currentSuite.hooks.afterAll.push(fn);
        } else {
            this.hooks.afterAll.push(fn);
        }
    }

    beforeEach(fn) {
        if (this.currentSuite) {
            this.currentSuite.hooks.beforeEach.push(fn);
        } else {
            this.hooks.beforeEach.push(fn);
        }
    }

    afterEach(fn) {
        if (this.currentSuite) {
            this.currentSuite.hooks.afterEach.push(fn);
        } else {
            this.hooks.afterEach.push(fn);
        }
    }

    // Run all tests
    async run(options = {}) {
        this.verbose = options.verbose || false;
        const startTime = performance.now();
        
        console.log('🌌 Quasar Test Framework');
        console.log('========================\n');

        // Execute global beforeAll hooks
        for (const hook of this.hooks.beforeAll) {
            await this.executeHook(hook, 'Global beforeAll');
        }

        // Run test suites
        for (const [name, suite] of this.suites) {
            await this.runSuite(suite);
        }

        // Execute global afterAll hooks
        for (const hook of this.hooks.afterAll) {
            await this.executeHook(hook, 'Global afterAll');
        }

        const endTime = performance.now();
        const duration = Math.round(endTime - startTime);

        this.printResults(duration);
        
        return {
            results: this.results,
            coverage: this.coverage,
            duration
        };
    }

    async runSuite(suite) {
        console.log(`\n📋 ${suite.name}`);
        console.log('─'.repeat(suite.name.length + 4));

        // Execute suite beforeAll hooks
        for (const hook of suite.hooks.beforeAll) {
            await this.executeHook(hook, `${suite.name} beforeAll`);
        }

        // Check if we should only run specific tests
        const onlyTests = suite.tests.filter(test => test.only);
        const testsToRun = onlyTests.length > 0 ? onlyTests : suite.tests;

        // Run each test
        for (const test of testsToRun) {
            if (test.skip) {
                this.results.skipped++;
                this.results.total++;
                console.log(`  ⏭️  ${test.name} (skipped)`);
                continue;
            }

            await this.runTest(test, suite);
        }

        // Execute suite afterAll hooks
        for (const hook of suite.hooks.afterAll) {
            await this.executeHook(hook, `${suite.name} afterAll`);
        }
    }

    async runTest(test, suite) {
        const startTime = performance.now();
        this.results.total++;

        try {
            // Execute beforeEach hooks
            for (const hook of [...this.hooks.beforeEach, ...suite.hooks.beforeEach]) {
                await this.executeHook(hook, 'beforeEach');
            }

            // Run the test with timeout
            await this.executeWithTimeout(test.fn, test.timeout);

            // Execute afterEach hooks
            for (const hook of [...this.hooks.afterEach, ...suite.hooks.afterEach]) {
                await this.executeHook(hook, 'afterEach');
            }

            const endTime = performance.now();
            const duration = Math.round(endTime - startTime);
            
            this.results.passed++;
            console.log(`  ✅ ${test.name}${this.verbose ? ` (${duration}ms)` : ''}`);

        } catch (error) {
            const endTime = performance.now();
            const duration = Math.round(endTime - startTime);
            
            this.results.failed++;
            console.log(`  ❌ ${test.name}${this.verbose ? ` (${duration}ms)` : ''}`);
            console.log(`     ${error.message}`);
            
            if (this.verbose && error.stack) {
                console.log(`     Stack: ${error.stack.split('\n')[1]?.trim() || 'N/A'}`);
            }
        }
    }

    async executeWithTimeout(fn, timeout) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                reject(new Error(`Test timeout after ${timeout}ms`));
            }, timeout);

            Promise.resolve(fn()).then(resolve, reject).finally(() => {
                clearTimeout(timer);
            });
        });
    }

    async executeHook(hook, name) {
        try {
            await Promise.resolve(hook());
        } catch (error) {
            console.warn(`⚠️  Hook "${name}" failed: ${error.message}`);
        }
    }

    printResults(duration) {
        console.log('\n📊 Test Results');
        console.log('================');
        console.log(`✅ Passed:  ${this.results.passed}`);
        console.log(`❌ Failed:  ${this.results.failed}`);
        console.log(`⏭️  Skipped: ${this.results.skipped}`);
        console.log(`📝 Total:   ${this.results.total}`);
        console.log(`⏱️  Time:    ${duration}ms`);

        const successRate = this.results.total > 0 
            ? Math.round((this.results.passed / this.results.total) * 100)
            : 0;
        console.log(`📈 Success Rate: ${successRate}%`);

        if (this.results.failed === 0) {
            console.log('\n🎉 All tests passed!');
        } else {
            console.log(`\n⚠️  ${this.results.failed} test(s) failed.`);
        }
    }
}

// Test suite class
class TestSuite {
    constructor(name, framework) {
        this.name = name;
        this.framework = framework;
        this.tests = [];
        this.hooks = {
            beforeAll: [],
            afterAll: [],
            beforeEach: [],
            afterEach: []
        };
    }

    addTest(test) {
        this.tests.push(test);
    }
}

// Test case class
class TestCase {
    constructor(name, fn, options) {
        this.name = name;
        this.fn = fn;
        this.timeout = options.timeout;
        this.skip = options.skip;
        this.only = options.only;
    }
}

// Assertion library
class QuasarAssert {
    constructor(actual) {
        this.actual = actual;
    }

    static expect(actual) {
        return new QuasarAssert(actual);
    }

    toBe(expected) {
        if (this.actual !== expected) {
            throw new Error(`Expected ${this.formatValue(expected)}, got ${this.formatValue(this.actual)}`);
        }
        return this;
    }

    toEqual(expected) {
        if (!this.deepEqual(this.actual, expected)) {
            throw new Error(`Expected ${this.formatValue(expected)}, got ${this.formatValue(this.actual)}`);
        }
        return this;
    }

    toBeTruthy() {
        if (!this.actual) {
            throw new Error(`Expected truthy value, got ${this.formatValue(this.actual)}`);
        }
        return this;
    }

    toBeFalsy() {
        if (this.actual) {
            throw new Error(`Expected falsy value, got ${this.formatValue(this.actual)}`);
        }
        return this;
    }

    toThrow(expectedError) {
        if (typeof this.actual !== 'function') {
            throw new Error('Expected a function for toThrow assertion');
        }

        try {
            this.actual();
            throw new Error('Expected function to throw, but it did not');
        } catch (error) {
            if (expectedError && !error.message.includes(expectedError)) {
                throw new Error(`Expected error message to contain "${expectedError}", got "${error.message}"`);
            }
        }
        return this;
    }

    toContain(expected) {
        if (typeof this.actual === 'string') {
            if (!this.actual.includes(expected)) {
                throw new Error(`Expected string to contain "${expected}", got "${this.actual}"`);
            }
        } else if (Array.isArray(this.actual)) {
            if (!this.actual.includes(expected)) {
                throw new Error(`Expected array to contain ${this.formatValue(expected)}`);
            }
        } else {
            throw new Error('toContain can only be used with strings or arrays');
        }
        return this;
    }

    toHaveLength(expected) {
        if (typeof this.actual?.length !== 'number') {
            throw new Error('Expected value to have a length property');
        }
        if (this.actual.length !== expected) {
            throw new Error(`Expected length ${expected}, got ${this.actual.length}`);
        }
        return this;
    }

    toBeInstanceOf(constructor) {
        if (!(this.actual instanceof constructor)) {
            throw new Error(`Expected instance of ${constructor.name}, got ${typeof this.actual}`);
        }
        return this;
    }

    toBeGreaterThan(expected) {
        if (this.actual <= expected) {
            throw new Error(`Expected ${this.formatValue(this.actual)} to be greater than ${this.formatValue(expected)}`);
        }
        return this;
    }

    toHaveProperty(propertyName) {
        if (this.actual == null || typeof this.actual !== 'object') {
            throw new Error(`Expected object to have property '${propertyName}', but got ${typeof this.actual}`);
        }
        if (!(propertyName in this.actual)) {
            throw new Error(`Expected object to have property '${propertyName}'`);
        }
        return this;
    }

    get not() {
        return new QuasarAssertNot(this.actual);
    }


    toBeCloseTo(expected, precision = 2) {
        if (typeof this.actual !== 'number' || typeof expected !== 'number') {
            throw new Error('toBeCloseTo requires numbers');
        }
        const diff = Math.abs(this.actual - expected);
        const tolerance = Math.pow(10, -precision);
        if (diff > tolerance) {
            throw new Error(`Expected ${this.actual} to be close to ${expected} (precision: ${precision})`);
        }
        return this;
    }

    deepEqual(a, b) {
        if (a === b) return true;
        if (a == null || b == null) return false;
        if (typeof a !== typeof b) return false;
        
        if (typeof a === 'object') {
            const keysA = Object.keys(a);
            const keysB = Object.keys(b);
            
            if (keysA.length !== keysB.length) return false;
            
            for (let key of keysA) {
                if (!keysB.includes(key)) return false;
                if (!this.deepEqual(a[key], b[key])) return false;
            }
            return true;
        }
        
        return false;
    }

    formatValue(value) {
        if (typeof value === 'string') return `"${value}"`;
        if (value === null) return 'null';
        if (value === undefined) return 'undefined';
        if (typeof value === 'object') return JSON.stringify(value);
        return String(value);
    }
}

class QuasarAssertNot extends QuasarAssert {
    constructor(actual) {
        super(actual);
    }

    toThrow() {
        if (typeof this.actual !== 'function') {
            throw new Error('toThrow requires a function');
        }
        
        try {
            this.actual();
            // If we get here, the function did not throw, which is what we want
            return this;
        } catch (error) {
            throw new Error('Expected function not to throw, but it threw: ' + error.message);
        }
    }
}

// Mock and Stub system
class QuasarMock {
    constructor() {
        this.calls = [];
        this.returnValue = undefined;
        this.implementation = null;
        this.throwError = null;
    }

    static fn(implementation) {
        const mock = new QuasarMock();
        if (implementation) {
            mock.implementation = implementation;
        }
        
        const mockFn = (...args) => {
            mock.calls.push(args);
            
            if (mock.throwError) {
                throw mock.throwError;
            }
            
            if (mock.implementation) {
                return mock.implementation(...args);
            }
            
            return mock.returnValue;
        };

        // Attach mock methods to the function
        mockFn.mockReturnValue = (value) => {
            mock.returnValue = value;
            return mockFn;
        };

        mockFn.mockImplementation = (impl) => {
            mock.implementation = impl;
            return mockFn;
        };

        mockFn.mockThrow = (error) => {
            mock.throwError = error;
            return mockFn;
        };

        mockFn.mockClear = () => {
            mock.calls = [];
            return mockFn;
        };

        mockFn.toHaveBeenCalled = () => mock.calls.length > 0;
        mockFn.toHaveBeenCalledTimes = (times) => mock.calls.length === times;
        mockFn.toHaveBeenCalledWith = (...args) => {
            return mock.calls.some(call => 
                call.length === args.length && 
                call.every((arg, i) => arg === args[i])
            );
        };

        mockFn.calls = mock.calls;
        
        return mockFn;
    }
}

// Export global functions for easy access
const testFramework = new QuasarTestFramework();

module.exports = {
    QuasarTestFramework,
    QuasarAssert,
    QuasarMock,
    describe: (name, fn) => testFramework.describe(name, fn),
    it: (name, fn, options) => testFramework.it(name, fn, options),
    xit: (name, fn) => testFramework.xit(name, fn),
    fit: (name, fn) => testFramework.fit(name, fn),
    beforeAll: (fn) => testFramework.beforeAll(fn),
    afterAll: (fn) => testFramework.afterAll(fn),
    beforeEach: (fn) => testFramework.beforeEach(fn),
    afterEach: (fn) => testFramework.afterEach(fn),
    expect: QuasarAssert.expect,
    mock: QuasarMock,
    runTests: (options) => testFramework.run(options)
};