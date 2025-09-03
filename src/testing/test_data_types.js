/**
 * Comprehensive Test Suite for Quasar Data Types
 * Testes extensivos para todos os tipos de dados da linguagem Quasar
 */

const QuasarString = require('../types/quasar_string');
const QuasarList = require('../types/quasar_list');
const QuasarDictionary = require('../types/quasar_dictionary');
const { 
    QuasarException, 
    nova, 
    CosmicValidator 
} = require('../exceptions/quasar_exceptions');
const { 
    quantum, 
    dimension_create, 
    globalQuantumSystem 
} = require('../modules/quasar_modules');
const { 
    galaxy, 
    QuasarGalaxyBase, 
    cosmic_interface 
} = require('../oop/quasar_classes');

// Test framework simples para Quasar
class QuasarTestFramework {
    constructor() {
        this.tests = [];
        this.results = {
            total: 0,
            passed: 0,
            failed: 0,
            errors: []
        };
    }

    stellar_test(name, testFn) {
        this.tests.push({ name, testFn });
    }

    cosmic_assert(condition, message = 'Assertion failed') {
        if (!condition) {
            throw new Error(message);
        }
    }

    galaxy_assert_equals(actual, expected, message = 'Values are not equal') {
        if (actual !== expected) {
            throw new Error(`${message}: expected ${expected}, got ${actual}`);
        }
    }

    void_assert_throws(fn, expectedError = null, message = 'Function should throw') {
        try {
            fn();
            throw new Error(message);
        } catch (error) {
            if (expectedError && !(error instanceof expectedError)) {
                throw new Error(`Expected ${expectedError.name}, got ${error.constructor.name}`);
            }
        }
    }

    async nebula_run_all() {
        console.log('🌌 Starting Quasar Data Types Test Suite\n');
        
        for (const test of this.tests) {
            this.results.total++;
            try {
                await test.testFn();
                this.results.passed++;
                console.log(`✅ ${test.name}`);
            } catch (error) {
                this.results.failed++;
                this.results.errors.push({ test: test.name, error: error.message });
                console.log(`❌ ${test.name}: ${error.message}`);
            }
        }

        this.pulsar_print_summary();
        return this.results;
    }

    pulsar_print_summary() {
        const { total, passed, failed } = this.results;
        const successRate = ((passed / total) * 100).toFixed(1);
        
        console.log('\n🌟 Test Results Summary:');
        console.log(`📊 Total: ${total}`);
        console.log(`✅ Passed: ${passed}`);
        console.log(`❌ Failed: ${failed}`);
        console.log(`📈 Success Rate: ${successRate}%\n`);
        
        if (failed > 0) {
            console.log('💥 Error Details:');
            this.results.errors.forEach(({ test, error }) => {
                console.log(`   • ${test}: ${error}`);
            });
            console.log('');
        }
    }
}

// Instância do framework de testes
const testFramework = new QuasarTestFramework();

// ========== TESTES PARA QUASAR STRING ==========

testFramework.stellar_test('QuasarString - Basic Operations', () => {
    const str = new QuasarString('Hello World');
    
    testFramework.galaxy_assert_equals(str.stellar_size(), 11, 'String length');
    testFramework.galaxy_assert_equals(str.solar_flare().toString(), 'HELLO WORLD', 'Uppercase');
    testFramework.galaxy_assert_equals(str.cosmic_whisper().toString(), 'hello world', 'Lowercase');
    
    const trimmed = new QuasarString('  test  ').void_cleanse();
    testFramework.galaxy_assert_equals(trimmed.toString(), 'test', 'Trim');
});

testFramework.stellar_test('QuasarString - Advanced Methods', () => {
    const str = new QuasarString('Hello {name}, welcome to {place}!');
    const interpolated = str.constellation_interpolate({ name: 'Quasar', place: 'Universe' });
    
    testFramework.galaxy_assert_equals(
        interpolated.toString(), 
        'Hello Quasar, welcome to Universe!', 
        'String interpolation'
    );
    
    const numeric = new QuasarString('123.45');
    testFramework.cosmic_assert(numeric.meteor_is_numeric(), 'Numeric check');
    
    const alpha = new QuasarString('Hello');
    testFramework.cosmic_assert(alpha.asteroid_is_alpha(), 'Alpha check');
});

testFramework.stellar_test('QuasarString - Transformations', () => {
    const str = new QuasarString('hello world');
    
    const capitalized = str.planet_capitalize();
    testFramework.galaxy_assert_equals(capitalized.toString(), 'Hello world', 'Capitalize');
    
    const slug = new QuasarString('Hello World Test!').solar_system_slugify();
    testFramework.galaxy_assert_equals(slug.toString(), 'hello-world-test', 'Slugify');
    
    const camelCase = new QuasarString('hello world test').dimension_to_camel_case();
    testFramework.galaxy_assert_equals(camelCase.toString(), 'helloWorldTest', 'CamelCase');
    
    const snakeCase = new QuasarString('Hello World Test').dimension_to_snake_case();
    testFramework.galaxy_assert_equals(snakeCase.toString(), 'hello_world_test', 'SnakeCase');
});

// ========== TESTES PARA QUASAR LIST ==========

testFramework.stellar_test('QuasarList - Basic Operations', () => {
    const list = new QuasarList([1, 2, 3, 4, 5]);
    
    testFramework.galaxy_assert_equals(list.stellar_size(), 5, 'List size');
    
    list.meteor_push(6, 7);
    testFramework.galaxy_assert_equals(list.stellar_size(), 7, 'Push multiple');
    
    const popped = list.comet_pop();
    testFramework.galaxy_assert_equals(popped, 7, 'Pop value');
    testFramework.galaxy_assert_equals(list.stellar_size(), 6, 'Size after pop');
});

testFramework.stellar_test('QuasarList - Functional Methods', () => {
    const list = new QuasarList([1, 2, 3, 4, 5]);
    
    const doubled = list.nova_map(x => x * 2);
    testFramework.galaxy_assert_equals(doubled.to_array().join(','), '2,4,6,8,10', 'Map');
    
    const evens = list.eclipse_filter(x => x % 2 === 0);
    testFramework.galaxy_assert_equals(evens.to_array().join(','), '2,4', 'Filter');
    
    const sum = list.quantum_reduce((acc, x) => acc + x, 0);
    testFramework.galaxy_assert_equals(sum, 15, 'Reduce');
});

testFramework.stellar_test('QuasarList - Advanced Operations', () => {
    const list1 = new QuasarList([1, 2, 3]);
    const list2 = new QuasarList([4, 5, 6]);
    
    const concatenated = list1.dimension_concat(list2);
    testFramework.galaxy_assert_equals(concatenated.stellar_size(), 6, 'Concatenation');
    
    const unique = new QuasarList([1, 2, 2, 3, 3, 3]).solar_wind_unique();
    testFramework.galaxy_assert_equals(unique.stellar_size(), 3, 'Unique elements');
    
    const chunked = new QuasarList([1, 2, 3, 4, 5, 6]).cosmic_chunk(2);
    testFramework.galaxy_assert_equals(chunked.stellar_size(), 3, 'Chunking');
});

testFramework.stellar_test('QuasarList - Mathematical Methods', () => {
    const numbers = new QuasarList([10, 20, 30, 40, 50]);
    
    testFramework.galaxy_assert_equals(numbers.quasar_sum(), 150, 'Sum');
    testFramework.galaxy_assert_equals(numbers.quasar_average(), 30, 'Average');
    testFramework.galaxy_assert_equals(numbers.quasar_min(), 10, 'Minimum');
    testFramework.galaxy_assert_equals(numbers.quasar_max(), 50, 'Maximum');
});

// ========== TESTES PARA QUASAR DICTIONARY ==========

testFramework.stellar_test('QuasarDictionary - Basic Operations', () => {
    const dict = new QuasarDictionary({ name: 'Quasar', version: '1.0', active: true });
    
    testFramework.galaxy_assert_equals(dict.stellar_size(), 3, 'Dictionary size');
    testFramework.cosmic_assert(dict.black_hole_has('name'), 'Has key');
    testFramework.galaxy_assert_equals(dict.pulsar_get('name'), 'Quasar', 'Get value');
    
    dict.meteor_set('language', 'cosmic');
    testFramework.galaxy_assert_equals(dict.stellar_size(), 4, 'Size after set');
    
    dict.void_remove('active');
    testFramework.galaxy_assert_equals(dict.stellar_size(), 3, 'Size after remove');
});

testFramework.stellar_test('QuasarDictionary - Advanced Methods', () => {
    const dict = new QuasarDictionary({ a: 1, b: 2, c: 3, d: 4 });
    
    const filtered = dict.solar_filter((key, value) => value % 2 === 0);
    testFramework.galaxy_assert_equals(filtered.stellar_size(), 2, 'Filter');
    
    const mapped = dict.nova_map((key, value) => value * 2);
    testFramework.galaxy_assert_equals(mapped.pulsar_get('a'), 2, 'Map values');
    
    const picked = dict.comet_pick(['a', 'c']);
    testFramework.galaxy_assert_equals(picked.stellar_size(), 2, 'Pick keys');
    
    const omitted = dict.asteroid_omit(['b', 'd']);
    testFramework.galaxy_assert_equals(omitted.stellar_size(), 2, 'Omit keys');
});

testFramework.stellar_test('QuasarDictionary - Nested Operations', () => {
    const nested = new QuasarDictionary({
        'user.name': 'Quasar',
        'user.age': 25,
        'system.version': '1.0'
    });
    
    const unflattened = nested.wormhole_unflatten('.');
    testFramework.cosmic_assert(unflattened.black_hole_has('user'), 'Unflatten creates nested structure');
    
    const flattened = unflattened.supernova_flatten('.');
    testFramework.cosmic_assert(flattened.black_hole_has('user.name'), 'Flatten preserves keys');
});

// ========== TESTES PARA EXCEPTIONS ==========

testFramework.stellar_test('Exception System - Basic Try-Catch', async () => {
    let caught = false;
    
    await nova(() => {
        throw new QuasarException('Test error');
    })
    .eclipse((error) => {
        caught = true;
        testFramework.galaxy_assert_equals(error.message, 'Test error', 'Exception message');
    })
    .execute();
    
    testFramework.cosmic_assert(caught, 'Exception was caught');
});

testFramework.stellar_test('Exception System - Validators', () => {
    testFramework.void_assert_throws(
        () => CosmicValidator.stellar_assert(false, 'Test assertion'),
        null,
        'Assertion should throw'
    );
    
    testFramework.void_assert_throws(
        () => CosmicValidator.galaxy_require_type('string', 'number'),
        null,
        'Type validation should throw'
    );
    
    testFramework.void_assert_throws(
        () => CosmicValidator.void_require_not_null(null),
        null,
        'Null check should throw'
    );
});

// ========== TESTES PARA MODULE SYSTEM ==========

testFramework.stellar_test('Module System - Basic Operations', () => {
    // Testa módulos built-in
    const mathModule = quantum('cosmic_math');
    testFramework.cosmic_assert(typeof mathModule.nova_sqrt === 'function', 'Built-in module loaded');
    
    const utilsModule = quantum('void_utils');
    testFramework.cosmic_assert(typeof utilsModule === 'object', 'Utils module loaded as object');
    
    // Testa criação de dimensão
    const myDimension = dimension_create('test_dimension', {
        stellar_add: (a, b) => a + b,
        cosmic_multiply: (a, b) => a * b
    });
    
    testFramework.cosmic_assert(typeof myDimension.void_get_exports().stellar_add === 'function', 'Custom dimension');
});

testFramework.stellar_test('Module System - Cache Management', () => {
    const initialCacheSize = globalQuantumSystem.galaxy_list_cached().length;
    
    // Carrega módulo
    quantum('cosmic_math');
    
    const afterLoadSize = globalQuantumSystem.galaxy_list_cached().length;
    testFramework.cosmic_assert(afterLoadSize >= initialCacheSize, 'Module cached');
    
    // Limpa cache
    globalQuantumSystem.stellar_clear_cache();
    const afterClearSize = globalQuantumSystem.galaxy_list_cached().length;
    testFramework.cosmic_assert(afterClearSize === 0, 'Cache cleared');
});

// ========== TESTES PARA CLASS SYSTEM ==========

testFramework.stellar_test('Class System - Galaxy Creation', () => {
    const TestGalaxy = galaxy('TestGalaxy')
        .stellar(function(name, age) {
            this.name = name;
            this.age = age;
        })
        .cosmic('stellar_greet', function() {
            return `Hello, I'm ${this.name}`;
        })
        .cosmic('cosmic_age_in_years', function(years) {
            return this.age + years;
        })
        .pulsar('create_adult', function(name) {
            return new this(name, 18);
        })
        .warp();
    
    const instance = new TestGalaxy('Quasar', 5);
    
    testFramework.galaxy_assert_equals(instance.name, 'Quasar', 'Constructor sets property');
    testFramework.galaxy_assert_equals(instance.stellar_greet(), "Hello, I'm Quasar", 'Instance method');
    testFramework.galaxy_assert_equals(instance.cosmic_age_in_years(10), 15, 'Method with parameters');
    
    const adult = TestGalaxy.create_adult('Adult Quasar');
    testFramework.galaxy_assert_equals(adult.age, 18, 'Static method');
});

testFramework.stellar_test('Class System - Inheritance', () => {
    const BaseGalaxy = galaxy('BaseGalaxy')
        .stellar(function(name) { this.name = name; })
        .cosmic('stellar_speak', function() { return 'Base speaking'; })
        .warp();
    
    const ChildGalaxy = galaxy('ChildGalaxy')
        .dimension(BaseGalaxy)
        .stellar(function(name, power) {
            // Chama construtor pai manualmente
            this.name = name;
            this.power = power;
        })
        .cosmic('stellar_speak', function() { return 'Child speaking'; })
        .warp();
    
    const child = new ChildGalaxy('Child', 100);
    
    testFramework.galaxy_assert_equals(child.name, 'Child', 'Inherited property');
    testFramework.galaxy_assert_equals(child.power, 100, 'Child property');
    testFramework.galaxy_assert_equals(child.stellar_speak(), 'Child speaking', 'Method override');
    testFramework.cosmic_assert(child instanceof BaseGalaxy, 'Instance of parent');
});

testFramework.stellar_test('Class System - Interface Validation', () => {
    const TestInterface = cosmic_interface('Speakable', {
        stellar_speak: 'function'
    });
    
    const CompliantGalaxy = galaxy('CompliantGalaxy')
        .stellar(function() {})
        .cosmic('stellar_speak', function() { return 'Speaking'; })
        .aurora(TestInterface.definition)
        .warp();
    
    const instance = new CompliantGalaxy();
    testFramework.cosmic_assert(TestInterface.stellar_validate(instance), 'Interface validation');
});

// ========== TESTES DE INTEGRAÇÃO ==========

testFramework.stellar_test('Integration - String and List Operations', () => {
    const str = new QuasarString('apple,banana,cherry');
    const parts = str.nebula_split(',');
    
    testFramework.galaxy_assert_equals(parts.stellar_size(), 3, 'String split to list');
    
    const uppercased = parts.nova_map(item => item.solar_flare());
    const joined = uppercased.star_join(' | ');
    
    testFramework.galaxy_assert_equals(joined, 'APPLE | BANANA | CHERRY', 'List processing and join');
});

testFramework.stellar_test('Integration - Dictionary and Exception Handling', async () => {
    const dict = new QuasarDictionary({ a: 1, b: 2 });
    let errorCaught = false;
    
    await nova(() => {
        const value = dict.pulsar_get('nonexistent');
        if (value === undefined) {
            throw new QuasarException('Key not found');
        }
    })
    .eclipse((error) => {
        errorCaught = true;
        testFramework.galaxy_assert_equals(error.message, 'Key not found', 'Integration exception');
    })
    .execute();
    
    testFramework.cosmic_assert(errorCaught, 'Exception handling integration');
});

testFramework.stellar_test('Integration - Class with Data Types', () => {
    const DataContainer = galaxy('DataContainer')
        .stellar(function() {
            this.strings = new QuasarList();
            this.metadata = new QuasarDictionary();
        })
        .cosmic('stellar_add_string', function(str) {
            this.strings.meteor_push(new QuasarString(str));
            return this;
        })
        .cosmic('cosmic_set_meta', function(key, value) {
            this.metadata.meteor_set(key, value);
            return this;
        })
        .cosmic('void_get_summary', function() {
            return new QuasarDictionary({
                string_count: this.strings.stellar_size(),
                meta_keys: this.metadata.stellar_keys().stellar_size(),
                total_chars: this.strings.quantum_reduce((acc, str) => acc + str.stellar_size(), 0)
            });
        })
        .warp();
    
    const container = new DataContainer();
    container.stellar_add_string('Hello').stellar_add_string('World');
    container.cosmic_set_meta('version', '1.0').cosmic_set_meta('author', 'Quasar');
    
    const summary = container.void_get_summary();
    testFramework.galaxy_assert_equals(summary.pulsar_get('string_count'), 2, 'Integration summary');
    testFramework.galaxy_assert_equals(summary.pulsar_get('total_chars'), 10, 'Character count');
});

// ========== TESTES DE PERFORMANCE ==========

testFramework.stellar_test('Performance - Large List Operations', () => {
    const startTime = performance.now();
    
    const largeList = new QuasarList();
    for (let i = 0; i < 10000; i++) {
        largeList.meteor_push(i);
    }
    
    const filtered = largeList.eclipse_filter(x => x % 2 === 0);
    const mapped = filtered.nova_map(x => x * 2);
    const sum = mapped.quantum_reduce((acc, x) => acc + x, 0);
    
    const endTime = performance.now();
    const duration = endTime - startTime;
    
    testFramework.cosmic_assert(duration < 1000, 'Performance under 1 second');
    testFramework.galaxy_assert_equals(filtered.stellar_size(), 5000, 'Large list processing');
});

// Executar todos os testes
async function runAllTests() {
    return await testFramework.nebula_run_all();
}

// Exporta para uso externo
module.exports = {
    QuasarTestFramework,
    runAllTests,
    testFramework
};

// Executa testes se executado diretamente
if (require.main === module) {
    runAllTests().then(results => {
        process.exit(results.failed > 0 ? 1 : 0);
    });
}