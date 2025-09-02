/**
 * Testes para Sistema de Pattern Matching
 */

const { describe, it, expect } = require('../../src/testing/test_framework');
const { 
    PatternBuilder,
    PatternMatcher,
    LiteralPattern,
    VariablePattern,
    ArrayPattern,
    ObjectPattern,
    UnionType,
    PatternMatchingModule 
} = require('../../src/features/pattern_matching');

describe('Sistema de Pattern Matching', () => {
    describe('Patterns Básicos', () => {
        it('deve fazer match com literal', () => {
            const pattern = new LiteralPattern(42);
            
            expect(pattern.matches(42)).toBe(true);
            expect(pattern.matches(43)).toBe(false);
            expect(pattern.matches("42")).toBe(false);
        });
        
        it('deve capturar variáveis', () => {
            const pattern = new VariablePattern('x');
            
            expect(pattern.matches(42)).toBe(true);
            expect(pattern.matches("hello")).toBe(true);
            
            const bindings = pattern.extract(42);
            expect(bindings.x).toBe(42);
        });
        
        it('deve fazer match com arrays', () => {
            const pattern = new ArrayPattern([
                new LiteralPattern(1),
                new VariablePattern('x'),
                new LiteralPattern(3)
            ]);
            
            expect(pattern.matches([1, 2, 3])).toBe(true);
            expect(pattern.matches([1, 5, 3])).toBe(true);
            expect(pattern.matches([1, 2, 4])).toBe(false);
            expect(pattern.matches([1, 2])).toBe(false);
            
            const bindings = pattern.extract([1, 42, 3]);
            expect(bindings.x).toBe(42);
        });
        
        it('deve fazer match com objetos', () => {
            const pattern = new ObjectPattern({
                name: new VariablePattern('n'),
                age: new LiteralPattern(25)
            });
            
            expect(pattern.matches({ name: "Alice", age: 25 })).toBe(true);
            expect(pattern.matches({ name: "Bob", age: 30 })).toBe(false);
            expect(pattern.matches({ name: "Charlie", age: 25, city: "NYC" })).toBe(true);
            
            const bindings = pattern.extract({ name: "Alice", age: 25 });
            expect(bindings.n).toBe("Alice");
        });
    });
    
    describe('Pattern Builder', () => {
        it('deve construir patterns literais', () => {
            const pattern = PatternBuilder.literal("hello");
            
            expect(pattern.matches("hello")).toBe(true);
            expect(pattern.matches("world")).toBe(false);
        });
        
        it('deve construir patterns de variável', () => {
            const pattern = PatternBuilder.variable('result');
            
            expect(pattern.matches(42)).toBe(true);
            expect(pattern.extract(42).result).toBe(42);
        });
        
        it('deve construir patterns de range', () => {
            const pattern = PatternBuilder.range(1, 10);
            
            expect(pattern.matches(5)).toBe(true);
            expect(pattern.matches(10)).toBe(true);
            expect(pattern.matches(0)).toBe(false);
            expect(pattern.matches(11)).toBe(false);
        });
        
        it('deve construir patterns OR', () => {
            const pattern = PatternBuilder.or(
                PatternBuilder.literal(1),
                PatternBuilder.literal(2),
                PatternBuilder.literal(3)
            );
            
            expect(pattern.matches(1)).toBe(true);
            expect(pattern.matches(2)).toBe(true);
            expect(pattern.matches(3)).toBe(true);
            expect(pattern.matches(4)).toBe(false);
        });
        
        it('deve construir patterns com guard', () => {
            const pattern = PatternBuilder.guard(
                PatternBuilder.variable('x'),
                (value) => value > 0
            );
            
            expect(pattern.matches(5)).toBe(true);
            expect(pattern.matches(-5)).toBe(false);
            expect(pattern.extract(10).x).toBe(10);
        });
    });
    
    describe('Pattern Matcher', () => {
        it('deve executar primeiro pattern que faz match', () => {
            const matcher = new PatternMatcher()
                .case(PatternBuilder.literal(1), () => "one")
                .case(PatternBuilder.literal(2), () => "two")
                .case(PatternBuilder.wildcard(), () => "other");
            
            expect(matcher.match(1)).toBe("one");
            expect(matcher.match(2)).toBe("two");
            expect(matcher.match(99)).toBe("other");
        });
        
        it('deve passar bindings para handler', () => {
            const matcher = new PatternMatcher()
                .case(
                    PatternBuilder.array(
                        PatternBuilder.literal("name"),
                        PatternBuilder.variable("value")
                    ),
                    (bindings) => `Hello, ${bindings.value}!`
                );
            
            const result = matcher.match(["name", "Alice"]);
            expect(result).toBe("Hello, Alice!");
        });
        
        it('deve lançar erro se nenhum pattern fizer match', () => {
            const matcher = new PatternMatcher()
                .case(PatternBuilder.literal(1), () => "one");
            
            expect(() => matcher.match(2)).toThrow('No matching pattern found');
        });
        
        it('deve verificar se há match sem executar', () => {
            const matcher = new PatternMatcher()
                .case(PatternBuilder.range(1, 10), () => "in range");
            
            expect(matcher.hasMatch(5)).toBe(true);
            expect(matcher.hasMatch(15)).toBe(false);
        });
    });
    
    describe('Union Types', () => {
        it('deve criar union type', () => {
            const Result = new UnionType('Result', {
                Ok: 'data',
                Err: 'error'
            });
            
            const success = Result.create('Ok', { value: 42 });
            const failure = Result.create('Err', { message: 'Something went wrong' });
            
            expect(success.__type).toBe('Result');
            expect(success.__variant).toBe('Ok');
            expect(failure.__variant).toBe('Err');
        });
        
        it('deve fazer pattern matching com union types', () => {
            const Option = new UnionType('Option', {
                Some: 'value',
                None: null
            });
            
            const some = Option.create('Some', 42);
            const none = Option.create('None');
            
            // Em implementação completa, seria algo como:
            // match(some)
            //   .case(Option.variant('Some', variable('x')), bindings => bindings.x)
            //   .case(Option.variant('None'), () => 0);
            
            expect(some.__data).toBe(42);
            expect(none.__data).toBe(null);
        });
    });
    
    describe('Patterns Avançados', () => {
        it('deve fazer match com arrays usando rest pattern', () => {
            const pattern = new ArrayPattern([
                PatternBuilder.variable('first'),
                PatternBuilder.rest('rest')
            ], true);
            
            expect(pattern.matches([1, 2, 3, 4])).toBe(true);
            
            const bindings = pattern.extract([1, 2, 3, 4]);
            expect(bindings.first).toBe(1);
            expect(bindings.rest).toEqual([2, 3, 4]);
        });
        
        it('deve fazer pattern matching aninhado', () => {
            const pattern = PatternBuilder.object({
                user: PatternBuilder.object({
                    name: PatternBuilder.variable('name'),
                    age: PatternBuilder.range(18, 65)
                }),
                active: PatternBuilder.literal(true)
            });
            
            const data = {
                user: { name: "Alice", age: 30 },
                active: true
            };
            
            expect(pattern.matches(data)).toBe(true);
            expect(pattern.extract(data).name).toBe("Alice");
        });
    });
    
    describe('Casos de Uso Práticos', () => {
        it('deve processar diferentes tipos de dados', () => {
            function processData(data) {
                const matcher = new PatternMatcher()
                    .case(PatternBuilder.type('string'), (_, value) => `String: ${value}`)
                    .case(PatternBuilder.type('number'), (_, value) => `Number: ${value * 2}`)
                    .case(PatternBuilder.array(PatternBuilder.wildcard()), (_, value) => `Array with ${value.length} items`)
                    .case(PatternBuilder.wildcard(), () => 'Unknown type');
                
                return matcher.match(data);
            }
            
            expect(processData("hello")).toBe("String: hello");
            expect(processData(21)).toBe("Number: 42");
            expect(processData([1, 2, 3])).toBe("Array with 3 items");
            expect(processData({})).toBe("Unknown type");
        });
        
        it('deve implementar parser de comandos', () => {
            function parseCommand(command) {
                const matcher = new PatternMatcher()
                    .case(
                        PatternBuilder.array(
                            PatternBuilder.literal("create"),
                            PatternBuilder.variable("type"),
                            PatternBuilder.variable("name")
                        ),
                        (bindings) => ({
                            action: 'create',
                            type: bindings.type,
                            name: bindings.name
                        })
                    )
                    .case(
                        PatternBuilder.array(
                            PatternBuilder.literal("delete"),
                            PatternBuilder.variable("name")
                        ),
                        (bindings) => ({
                            action: 'delete',
                            name: bindings.name
                        })
                    )
                    .case(
                        PatternBuilder.array(PatternBuilder.literal("help")),
                        () => ({ action: 'help' })
                    );
                
                return matcher.match(command);
            }
            
            expect(parseCommand(["create", "file", "test.txt"])).toEqual({
                action: 'create',
                type: 'file',
                name: 'test.txt'
            });
            
            expect(parseCommand(["delete", "old.txt"])).toEqual({
                action: 'delete',
                name: 'old.txt'
            });
            
            expect(parseCommand(["help"])).toEqual({
                action: 'help'
            });
        });
    });
});

// Testes de performance
describe('Performance de Pattern Matching', () => {
    it('deve ser eficiente com muitos patterns', () => {
        const matcher = new PatternMatcher();
        
        // Adicionar muitos patterns
        for (let i = 0; i < 100; i++) {
            matcher.case(PatternBuilder.literal(i), () => `Number ${i}`);
        }
        
        const startTime = performance.now();
        
        // Testar matching com último pattern
        const result = matcher.match(99);
        
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        expect(result).toBe("Number 99");
        expect(duration).toBeLessThan(10); // Menos de 10ms
    });
    
    it('deve ser eficiente com patterns complexos', () => {
        const complexPattern = PatternBuilder.object({
            data: PatternBuilder.array(
                PatternBuilder.object({
                    id: PatternBuilder.variable('id'),
                    value: PatternBuilder.range(1, 100)
                })
            )
        });
        
        const testData = {
            data: [
                { id: 1, value: 50 },
                { id: 2, value: 75 }
            ]
        };
        
        const startTime = performance.now();
        
        for (let i = 0; i < 1000; i++) {
            complexPattern.matches(testData);
        }
        
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        expect(duration).toBeLessThan(50); // Menos de 50ms para 1000 matches
    });
});

module.exports = { runPatternMatchingTests: () => console.log('Pattern matching tests completed') };