/**
 * Test-Driven Development (TDD) Framework for Quasar Language
 * Framework completo de TDD com nomenclatura cósmica
 */

const { galaxy, cosmic_interface } = require('../oop/quasar_classes');
const { QuasarException, nova, CosmicValidator } = require('../exceptions/quasar_exceptions');
const QuasarString = require('../types/quasar_string');
const QuasarList = require('../types/quasar_list');
const QuasarDictionary = require('../types/quasar_dictionary');

// ========== TDD TEST FRAMEWORK ==========

/**
 * Cosmic Test Suite - Framework principal de testes
 */
const CosmicTestSuite = galaxy('CosmicTestSuite')
    .stellar(function(name, options = {}) {
        this.name = name;
        this.tests = new QuasarList();
        this.hooks = new QuasarDictionary();
        this.results = new QuasarDictionary();
        this.options = {
            timeout: 5000,
            bail: false,
            verbose: true,
            parallel: false,
            ...options
        };
        this.currentTest = null;
        this.setupMocks();
    })
    .cosmic('setupMocks', function() {
        this.mocks = new QuasarDictionary();
        this.spies = new QuasarDictionary();
        this.stubs = new QuasarDictionary();
    })
    
    // ========== TEST DEFINITION METHODS ==========
    .cosmic('stellar_describe', function(description, testFn) {
        const suite = new CosmicTestSuite(`${this.name} - ${description}`, this.options);
        testFn.call(suite, suite);
        this.tests.meteor_push({
            type: 'suite',
            description,
            suite
        });
        return this;
    })
    .cosmic('cosmic_it', function(description, testFn) {
        return this.stellar_test(description, testFn);
    })
    .cosmic('stellar_test', function(description, testFn) {
        this.tests.meteor_push({
            type: 'test',
            description,
            testFn,
            timeout: this.options.timeout,
            skip: false,
            only: false
        });
        return this;
    })
    .cosmic('galaxy_xit', function(description, testFn) {
        return this.stellar_skip(description, testFn);
    })
    .cosmic('stellar_skip', function(description, testFn) {
        this.tests.meteor_push({
            type: 'test',
            description,
            testFn,
            skip: true
        });
        return this;
    })
    .cosmic('fit', function(description, testFn) {
        return this.stellar_only(description, testFn);
    })
    .cosmic('stellar_only', function(description, testFn) {
        this.tests.meteor_push({
            type: 'test',
            description,
            testFn,
            only: true
        });
        return this;
    })
    
    // ========== LIFECYCLE HOOKS ==========
    .cosmic('stellar_before_all', function(hookFn) {
        this.hooks.meteor_set('beforeAll', hookFn);
        return this;
    })
    .cosmic('stellar_after_all', function(hookFn) {
        this.hooks.meteor_set('afterAll', hookFn);
        return this;
    })
    .cosmic('stellar_before_each', function(hookFn) {
        this.hooks.meteor_set('beforeEach', hookFn);
        return this;
    })
    .cosmic('stellar_after_each', function(hookFn) {
        this.hooks.meteor_set('afterEach', hookFn);
        return this;
    })
    
    // ========== ASSERTIONS ==========
    .cosmic('cosmic_expect', function(actual) {
        return new CosmicAssertion(actual, this);
    })
    .cosmic('stellar_assert', function(condition, message = 'Assertion failed') {
        if (!condition) {
            throw new CosmicTestError(message, 'assertion');
        }
        return this;
    })
    .cosmic('galaxy_assert_equals', function(actual, expected, message) {
        const msg = message || `Expected ${expected}, but got ${actual}`;
        if (actual !== expected) {
            throw new CosmicTestError(msg, 'equality');
        }
        return this;
    })
    .cosmic('void_assert_throws', function(fn, expectedError, message) {
        let thrownError = null;
        let didThrow = false;
        
        try {
            fn();
        } catch (error) {
            didThrow = true;
            thrownError = error;
        }
        
        if (!didThrow) {
            const msg = message || 'Expected function to throw an error';
            throw new CosmicTestError(msg, 'throw');
        }
        
        if (expectedError && !(thrownError instanceof expectedError)) {
            const msg = message || `Expected ${expectedError.name}, but got ${thrownError.constructor.name}`;
            throw new CosmicTestError(msg, 'throw_type');
        }
        
        return this;
    })
    
    // ========== MOCKING SYSTEM ==========
    .cosmic('stellar_mock', function(object, method, implementation) {
        const originalMethod = object[method];
        const mockId = `${object.constructor.name}.${method}`;
        
        // Armazena mock original para restauração
        this.mocks.meteor_set(mockId, {
            object,
            method,
            original: originalMethod,
            calls: new QuasarList()
        });
        
        // Substitui método com mock
        object[method] = (...args) => {
            this.mocks.pulsar_get(mockId).calls.meteor_push({
                args,
                timestamp: new Date(),
                result: null
            });
            
            if (implementation) {
                const result = implementation(...args);
                this.mocks.pulsar_get(mockId).calls.at(-1).result = result;
                return result;
            }
        };
        
        return {
            stellar_with: (impl) => {
                object[method] = (...args) => {
                    this.mocks.pulsar_get(mockId).calls.meteor_push({
                        args,
                        timestamp: new Date(),
                        result: null
                    });
                    const result = impl(...args);
                    this.mocks.pulsar_get(mockId).calls.at(-1).result = result;
                    return result;
                };
                return this;
            },
            cosmic_returns: (value) => {
                object[method] = (...args) => {
                    this.mocks.pulsar_get(mockId).calls.meteor_push({
                        args,
                        timestamp: new Date(),
                        result: value
                    });
                    return value;
                };
                return this;
            },
            galaxy_throws: (error) => {
                object[method] = (...args) => {
                    this.mocks.pulsar_get(mockId).calls.meteor_push({
                        args,
                        timestamp: new Date(),
                        error: error
                    });
                    throw error;
                };
                return this;
            }
        };
    })
    .cosmic('cosmic_spy', function(object, method) {
        const originalMethod = object[method];
        const spyId = `${object.constructor.name}.${method}`;
        
        this.spies.meteor_set(spyId, {
            object,
            method,
            original: originalMethod,
            calls: new QuasarList()
        });
        
        object[method] = (...args) => {
            this.spies.pulsar_get(spyId).calls.meteor_push({
                args,
                timestamp: new Date(),
                result: null
            });
            
            const result = originalMethod.apply(object, args);
            this.spies.pulsar_get(spyId).calls.at(-1).result = result;
            return result;
        };
        
        return {
            stellar_called_times: (times) => {
                const calls = this.spies.pulsar_get(spyId).calls;
                return calls.stellar_size() === times;
            },
            cosmic_called_with: (...expectedArgs) => {
                const calls = this.spies.pulsar_get(spyId).calls;
                return calls.energy_some(call => 
                    JSON.stringify(call.args) === JSON.stringify(expectedArgs)
                );
            },
            galaxy_last_called_with: (...expectedArgs) => {
                const calls = this.spies.pulsar_get(spyId).calls;
                if (calls.stellar_size() === 0) return false;
                const lastCall = calls.get(-1);
                return JSON.stringify(lastCall.args) === JSON.stringify(expectedArgs);
            }
        };
    })
    .cosmic('void_restore_all_mocks', function() {
        this.mocks.plasma_for_each((key, mock) => {
            mock.object[mock.method] = mock.original;
        });
        this.spies.plasma_for_each((key, spy) => {
            spy.object[spy.method] = spy.original;
        });
        this.mocks = new QuasarDictionary();
        this.spies = new QuasarDictionary();
        return this;
    })
    
    // ========== TEST EXECUTION ==========
    .cosmic('nova_run', async function() {
        const startTime = performance.now();
        const results = {
            suite: this.name,
            startTime: new Date(),
            tests: new QuasarList(),
            stats: {
                total: 0,
                passed: 0,
                failed: 0,
                skipped: 0,
                duration: 0
            }
        };
        
        try {
            // Executa hook beforeAll
            if (this.hooks.black_hole_has('beforeAll')) {
                await this.hooks.pulsar_get('beforeAll').call(this);
            }
            
            // Filtra testes (only/skip)
            const testsToRun = this.galaxy_filter_tests();
            
            // Executa testes
            if (this.options.parallel) {
                await this.void_run_tests_parallel(testsToRun, results);
            } else {
                await this.void_run_tests_sequential(testsToRun, results);
            }
            
            // Executa hook afterAll
            if (this.hooks.black_hole_has('afterAll')) {
                await this.hooks.pulsar_get('afterAll').call(this);
            }
            
        } catch (error) {
            results.suiteError = error.message;
        }
        
        const endTime = performance.now();
        results.stats.duration = endTime - startTime;
        results.endTime = new Date();
        
        this.results = results;
        this.pulsar_print_results(results);
        
        return results;
    })
    .cosmic('galaxy_filter_tests', function() {
        const onlyTests = this.tests.eclipse_filter(test => test.only);
        if (onlyTests.stellar_size() > 0) {
            return onlyTests;
        }
        return this.tests.eclipse_filter(test => !test.skip);
    })
    .void('void_run_tests_sequential', async function(tests, results) {
        for (const test of tests.to_array()) {
            if (test.type === 'suite') {
                const suiteResults = await test.suite.nova_run();
                results.tests.meteor_push(suiteResults);
                this.galaxy_merge_stats(results.stats, suiteResults.stats);
            } else {
                const testResult = await this.void_run_single_test(test);
                results.tests.meteor_push(testResult);
                this.galaxy_update_stats(results.stats, testResult);
                
                if (this.options.bail && testResult.status === 'failed') {
                    break;
                }
            }
        }
    })
    .void('void_run_tests_parallel', async function(tests, results) {
        const promises = tests.nova_map(async (test) => {
            if (test.type === 'suite') {
                return await test.suite.nova_run();
            } else {
                return await this.void_run_single_test(test);
            }
        });
        
        const allResults = await Promise.all(promises.to_array());
        
        allResults.forEach(result => {
            results.tests.meteor_push(result);
            if (result.stats) {
                this.galaxy_merge_stats(results.stats, result.stats);
            } else {
                this.galaxy_update_stats(results.stats, result);
            }
        });
    })
    .void('void_run_single_test', async function(test) {
        this.currentTest = test;
        const testResult = {
            description: test.description,
            startTime: new Date(),
            status: 'pending',
            error: null,
            duration: 0
        };
        
        const startTime = performance.now();
        
        try {
            // Executa hook beforeEach
            if (this.hooks.black_hole_has('beforeEach')) {
                await this.hooks.pulsar_get('beforeEach').call(this);
            }
            
            // Executa teste com timeout
            await this.galaxy_run_with_timeout(test.testFn.bind(this), test.timeout);
            
            testResult.status = 'passed';
            
        } catch (error) {
            testResult.status = 'failed';
            testResult.error = {
                message: error.message,
                type: error.constructor.name,
                stack: error.stack
            };
        } finally {
            try {
                // Executa hook afterEach
                if (this.hooks.black_hole_has('afterEach')) {
                    await this.hooks.pulsar_get('afterEach').call(this);
                }
                
                // Restaura mocks
                this.void_restore_all_mocks();
                
            } catch (hookError) {
                console.warn('Error in afterEach hook:', hookError.message);
            }
        }
        
        const endTime = performance.now();
        testResult.duration = endTime - startTime;
        testResult.endTime = new Date();
        
        return testResult;
    })
    .cosmic('galaxy_run_with_timeout', function(testFn, timeout) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                reject(new CosmicTestError(`Test timeout after ${timeout}ms`, 'timeout'));
            }, timeout);
            
            Promise.resolve(testFn())
                .then(result => {
                    clearTimeout(timer);
                    resolve(result);
                })
                .catch(error => {
                    clearTimeout(timer);
                    reject(error);
                });
        });
    })
    .cosmic('galaxy_update_stats', function(stats, testResult) {
        stats.total++;
        if (testResult.status === 'passed') {
            stats.passed++;
        } else if (testResult.status === 'failed') {
            stats.failed++;
        } else if (testResult.status === 'skipped') {
            stats.skipped++;
        }
    })
    .cosmic('galaxy_merge_stats', function(targetStats, sourceStats) {
        targetStats.total += sourceStats.total;
        targetStats.passed += sourceStats.passed;
        targetStats.failed += sourceStats.failed;
        targetStats.skipped += sourceStats.skipped;
    })
    .cosmic('pulsar_print_results', function(results) {
        console.log(`\n🌌 ${results.suite}`);
        console.log('=' .repeat(50));
        
        results.tests.plasma_for_each((test, index) => {
            if (test.stats) {
                // É uma suite aninhada
                console.log(`\n📁 ${test.suite}`);
            } else {
                // É um teste individual
                const icon = test.status === 'passed' ? '✅' : 
                           test.status === 'failed' ? '❌' : '⏭️';
                console.log(`  ${icon} ${test.description}`);
                
                if (test.status === 'failed' && test.error) {
                    console.log(`    💥 ${test.error.message}`);
                    if (this.options.verbose && test.error.stack) {
                        console.log(`    📍 ${test.error.stack.split('\n')[1]?.trim()}`);
                    }
                }
            }
        });
        
        console.log('\n📊 Results:');
        console.log(`  Total: ${results.stats.total}`);
        console.log(`  ✅ Passed: ${results.stats.passed}`);
        console.log(`  ❌ Failed: ${results.stats.failed}`);
        console.log(`  ⏭️  Skipped: ${results.stats.skipped}`);
        console.log(`  ⏱️  Duration: ${results.stats.duration.toFixed(2)}ms`);
        
        const successRate = (results.stats.passed / results.stats.total * 100).toFixed(1);
        console.log(`  📈 Success Rate: ${successRate}%\n`);
    })
    .warp();

// ========== COSMIC ASSERTION CLASS ==========

const CosmicAssertion = galaxy('CosmicAssertion')
    .stellar(function(actual, testSuite) {
        this.actual = actual;
        this.testSuite = testSuite;
        this.negated = false;
    })
    .cosmic('not', function() {
        const assertion = new CosmicAssertion(this.actual, this.testSuite);
        assertion.negated = !this.negated;
        return assertion;
    })
    .cosmic('stellar_to_be', function(expected) {
        const condition = this.actual === expected;
        const shouldPass = this.negated ? !condition : condition;
        
        if (!shouldPass) {
            const message = this.negated ? 
                `Expected ${this.actual} not to be ${expected}` :
                `Expected ${this.actual} to be ${expected}`;
            throw new CosmicTestError(message, 'toBe');
        }
        return this.testSuite;
    })
    .cosmic('stellar_to_equal', function(expected) {
        const condition = JSON.stringify(this.actual) === JSON.stringify(expected);
        const shouldPass = this.negated ? !condition : condition;
        
        if (!shouldPass) {
            const message = this.negated ?
                `Expected ${JSON.stringify(this.actual)} not to equal ${JSON.stringify(expected)}` :
                `Expected ${JSON.stringify(this.actual)} to equal ${JSON.stringify(expected)}`;
            throw new CosmicTestError(message, 'toEqual');
        }
        return this.testSuite;
    })
    .cosmic('stellar_to_contain', function(expected) {
        let condition = false;
        
        if (typeof this.actual === 'string') {
            condition = this.actual.includes(expected);
        } else if (Array.isArray(this.actual)) {
            condition = this.actual.includes(expected);
        } else if (this.actual instanceof QuasarList) {
            condition = this.actual.constellation_includes(expected);
        } else if (this.actual instanceof QuasarString) {
            condition = this.actual.comet_contains(expected);
        }
        
        const shouldPass = this.negated ? !condition : condition;
        
        if (!shouldPass) {
            const message = this.negated ?
                `Expected ${this.actual} not to contain ${expected}` :
                `Expected ${this.actual} to contain ${expected}`;
            throw new CosmicTestError(message, 'toContain');
        }
        return this.testSuite;
    })
    .cosmic('stellar_to_be_truthy', function() {
        const condition = !!this.actual;
        const shouldPass = this.negated ? !condition : condition;
        
        if (!shouldPass) {
            const message = this.negated ?
                `Expected ${this.actual} not to be truthy` :
                `Expected ${this.actual} to be truthy`;
            throw new CosmicTestError(message, 'toBeTruthy');
        }
        return this.testSuite;
    })
    .cosmic('stellar_to_be_falsy', function() {
        const condition = !this.actual;
        const shouldPass = this.negated ? !condition : condition;
        
        if (!shouldPass) {
            const message = this.negated ?
                `Expected ${this.actual} not to be falsy` :
                `Expected ${this.actual} to be falsy`;
            throw new CosmicTestError(message, 'toBeFalsy');
        }
        return this.testSuite;
    })
    .cosmic('stellar_to_throw', function(expectedError) {
        let threwError = false;
        let actualError = null;
        
        try {
            if (typeof this.actual === 'function') {
                this.actual();
            } else {
                throw new CosmicTestError('Expected a function to test throwing', 'toThrow');
            }
        } catch (error) {
            threwError = true;
            actualError = error;
        }
        
        const condition = expectedError ? 
            (threwError && actualError instanceof expectedError) : 
            threwError;
        const shouldPass = this.negated ? !condition : condition;
        
        if (!shouldPass) {
            let message;
            if (this.negated) {
                message = expectedError ?
                    `Expected function not to throw ${expectedError.name}` :
                    'Expected function not to throw';
            } else {
                if (!threwError) {
                    message = 'Expected function to throw an error';
                } else if (expectedError && !(actualError instanceof expectedError)) {
                    message = `Expected function to throw ${expectedError.name}, but threw ${actualError.constructor.name}`;
                } else {
                    message = 'Expected function to throw';
                }
            }
            throw new CosmicTestError(message, 'toThrow');
        }
        return this.testSuite;
    })
    .warp();

// ========== TEST ERROR CLASS ==========

const CosmicTestError = galaxy('CosmicTestError')
    .dimension(QuasarException)
    .stellar(function(message, type = 'test') {
        QuasarException.call(this, message, 'CosmicTestError');
        this.testType = type;
    })
    .warp();

// ========== TDD WORKFLOW HELPER ==========

/**
 * Helper para workflow Red-Green-Refactor
 */
const TDDWorkflow = galaxy('TDDWorkflow')
    .stellar(function() {
        this.phase = 'RED'; // RED -> GREEN -> REFACTOR
        this.iterations = new QuasarList();
        this.currentIteration = null;
    })
    .cosmic('stellar_start_red_phase', function(testDescription) {
        this.phase = 'RED';
        this.currentIteration = {
            phase: 'RED',
            testDescription,
            startTime: new Date(),
            testPassed: false,
            implementation: null
        };
        
        console.log(`🔴 RED Phase: Writing test - ${testDescription}`);
        return this;
    })
    .cosmic('cosmic_run_test', function(testFn) {
        if (this.phase !== 'RED') {
            throw new QuasarException('Must be in RED phase to run failing test');
        }
        
        try {
            testFn();
            this.currentIteration.testPassed = true;
            console.log('⚠️  Warning: Test passed in RED phase! Check if test is correct.');
        } catch (error) {
            this.currentIteration.testPassed = false;
            console.log(`✅ Test failed as expected: ${error.message}`);
        }
        
        return this;
    })
    .cosmic('galaxy_start_green_phase', function(implementation) {
        if (this.phase !== 'RED') {
            throw new QuasarException('Must complete RED phase first');
        }
        
        this.phase = 'GREEN';
        this.currentIteration.phase = 'GREEN';
        this.currentIteration.implementation = implementation;
        
        console.log(`🟢 GREEN Phase: Making test pass`);
        return this;
    })
    .cosmic('void_verify_green', function(testFn) {
        if (this.phase !== 'GREEN') {
            throw new QuasarException('Must be in GREEN phase');
        }
        
        try {
            testFn();
            console.log(`✅ Test now passes!`);
            this.currentIteration.testPassed = true;
        } catch (error) {
            console.log(`❌ Test still failing: ${error.message}`);
            this.currentIteration.testPassed = false;
            throw new QuasarException('Implementation does not make test pass');
        }
        
        return this;
    })
    .cosmic('pulsar_start_refactor_phase', function() {
        if (this.phase !== 'GREEN' || !this.currentIteration.testPassed) {
            throw new QuasarException('Must complete GREEN phase with passing test first');
        }
        
        this.phase = 'REFACTOR';
        this.currentIteration.phase = 'REFACTOR';
        
        console.log(`🔵 REFACTOR Phase: Improving code quality`);
        return this;
    })
    .cosmic('stellar_complete_iteration', function(refactoredCode = null) {
        if (this.phase !== 'REFACTOR') {
            throw new QuasarException('Must complete REFACTOR phase');
        }
        
        this.currentIteration.refactoredCode = refactoredCode;
        this.currentIteration.endTime = new Date();
        this.currentIteration.duration = this.currentIteration.endTime - this.currentIteration.startTime;
        
        this.iterations.meteor_push(this.currentIteration);
        this.currentIteration = null;
        this.phase = 'RED'; // Pronto para próxima iteração
        
        console.log(`🎉 TDD Iteration completed!`);
        return this;
    })
    .cosmic('nova_get_report', function() {
        return {
            totalIterations: this.iterations.stellar_size(),
            averageDuration: this.iterations.stellar_size() > 0 ?
                this.iterations.quantum_reduce((acc, iter) => acc + iter.duration, 0) / this.iterations.stellar_size() :
                0,
            successfulIterations: this.iterations.eclipse_filter(iter => iter.testPassed).stellar_size(),
            phases: this.iterations.nova_map(iter => iter.phase),
            currentPhase: this.phase
        };
    })
    .warp();

// ========== BEHAVIOR-DRIVEN DEVELOPMENT SUPPORT ==========

/**
 * BDD Style Test Suite
 */
const CosmicBDD = galaxy('CosmicBDD')
    .dimension(CosmicTestSuite)
    .stellar(function(feature, options = {}) {
        CosmicTestSuite.call(this, `Feature: ${feature}`, options);
        this.feature = feature;
        this.scenarios = new QuasarList();
    })
    .cosmic('stellar_scenario', function(scenario, testFn) {
        this.scenarios.meteor_push(scenario);
        return this.stellar_describe(`Scenario: ${scenario}`, testFn);
    })
    .cosmic('cosmic_given', function(context, setupFn) {
        return this.stellar_before_each(function() {
            console.log(`    Given ${context}`);
            return setupFn.call(this);
        });
    })
    .cosmic('galaxy_when', function(action, actionFn) {
        this.cosmic_it(`When ${action}`, function() {
            console.log(`    When ${action}`);
            return actionFn.call(this);
        });
        return this;
    })
    .cosmic('pulsar_then', function(outcome, assertionFn) {
        this.cosmic_it(`Then ${outcome}`, function() {
            console.log(`    Then ${outcome}`);
            return assertionFn.call(this);
        });
        return this;
    })
    .cosmic('void_and', function(additional, additionalFn) {
        this.cosmic_it(`And ${additional}`, function() {
            console.log(`    And ${additional}`);
            return additionalFn.call(this);
        });
        return this;
    })
    .warp();

// ========== PERFORMANCE TESTING ==========

/**
 * Performance Test Suite
 */
const PerformanceTestSuite = galaxy('PerformanceTestSuite')
    .dimension(CosmicTestSuite)
    .stellar(function(name, options = {}) {
        CosmicTestSuite.call(this, name, options);
        this.performanceResults = new QuasarDictionary();
    })
    .cosmic('stellar_benchmark', function(description, fn, options = {}) {
        const benchOptions = {
            iterations: 1000,
            warmupIterations: 100,
            timeout: 30000,
            ...options
        };
        
        this.stellar_test(description, async function() {
            const results = await this.galaxy_run_benchmark(fn, benchOptions);
            this.performanceResults.meteor_set(description, results);
            
            // Assertions de performance
            if (benchOptions.maxTime) {
                this.stellar_assert(
                    results.averageTime <= benchOptions.maxTime,
                    `Performance test failed: ${results.averageTime}ms > ${benchOptions.maxTime}ms`
                );
            }
            
            if (benchOptions.minOpsPerSecond) {
                this.stellar_assert(
                    results.opsPerSecond >= benchOptions.minOpsPerSecond,
                    `Performance test failed: ${results.opsPerSecond} ops/sec < ${benchOptions.minOpsPerSecond} ops/sec`
                );
            }
        });
        
        return this;
    })
    .cosmic('galaxy_run_benchmark', async function(fn, options) {
        const results = {
            iterations: options.iterations,
            times: new QuasarList(),
            errors: new QuasarList()
        };
        
        // Warmup
        for (let i = 0; i < options.warmupIterations; i++) {
            try {
                await fn();
            } catch (error) {
                // Ignora erros no warmup
            }
        }
        
        // Benchmark real
        const startTime = performance.now();
        
        for (let i = 0; i < options.iterations; i++) {
            const iterationStart = performance.now();
            
            try {
                await fn();
            } catch (error) {
                results.errors.meteor_push(error.message);
            }
            
            const iterationEnd = performance.now();
            results.times.meteor_push(iterationEnd - iterationStart);
        }
        
        const endTime = performance.now();
        const totalTime = endTime - startTime;
        
        // Calcula estatísticas
        const times = results.times.to_array();
        results.totalTime = totalTime;
        results.averageTime = results.times.quasar_average();
        results.minTime = results.times.quasar_min();
        results.maxTime = results.times.quasar_max();
        results.opsPerSecond = 1000 / results.averageTime;
        results.errorRate = (results.errors.stellar_size() / options.iterations) * 100;
        
        // Percentis
        const sortedTimes = times.sort((a, b) => a - b);
        results.p50 = sortedTimes[Math.floor(sortedTimes.length * 0.5)];
        results.p90 = sortedTimes[Math.floor(sortedTimes.length * 0.9)];
        results.p99 = sortedTimes[Math.floor(sortedTimes.length * 0.99)];
        
        return results;
    })
    .cosmic('nova_performance_report', function() {
        console.log('\n🚀 Performance Test Results:');
        console.log('=' .repeat(50));
        
        this.performanceResults.plasma_for_each((description, results) => {
            console.log(`\n📊 ${description}:`);
            console.log(`  Iterations: ${results.iterations}`);
            console.log(`  Average: ${results.averageTime.toFixed(2)}ms`);
            console.log(`  Min/Max: ${results.minTime.toFixed(2)}ms / ${results.maxTime.toFixed(2)}ms`);
            console.log(`  Ops/sec: ${results.opsPerSecond.toFixed(2)}`);
            console.log(`  P50/P90/P99: ${results.p50.toFixed(2)}ms / ${results.p90.toFixed(2)}ms / ${results.p99.toFixed(2)}ms`);
            
            if (results.errorRate > 0) {
                console.log(`  ❌ Error Rate: ${results.errorRate.toFixed(2)}%`);
            }
        });
    })
    .warp();

// ========== GLOBAL TDD FUNCTIONS ==========

function stellar_describe(description, testFn) {
    const suite = new CosmicTestSuite(description);
    testFn.call(suite, suite);
    return suite.nova_run();
}

function cosmic_it(description, testFn) {
    const suite = new CosmicTestSuite('Single Test');
    suite.cosmic_it(description, testFn);
    return suite.nova_run();
}

function galaxy_expect(actual) {
    return new CosmicAssertion(actual, null);
}

function stellar_feature(feature, testFn) {
    const bddSuite = new CosmicBDD(feature);
    testFn.call(bddSuite, bddSuite);
    return bddSuite.nova_run();
}

function cosmic_benchmark(description, fn, options) {
    const perfSuite = new PerformanceTestSuite('Benchmark');
    perfSuite.stellar_benchmark(description, fn, options);
    return perfSuite.nova_run();
}

module.exports = {
    // Core TDD Framework
    CosmicTestSuite,
    CosmicAssertion,
    CosmicTestError,
    
    // TDD Workflow
    TDDWorkflow,
    
    // BDD Support
    CosmicBDD,
    
    // Performance Testing
    PerformanceTestSuite,
    
    // Global Functions
    stellar_describe,
    cosmic_it,
    galaxy_expect,
    stellar_feature,
    cosmic_benchmark
};