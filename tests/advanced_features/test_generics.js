/**
 * Testes para Sistema de Generics/Templates
 */

const { describe, it, expect } = require('../../src/testing/test_framework');
const { 
    TypeParameter,
    GenericClass,
    GenericFunction,
    Trait,
    GenericList,
    GenericMap,
    GenericsModule 
} = require('../../src/features/generics');

describe('Sistema de Generics', () => {
    describe('TypeParameter', () => {
        it('deve verificar constraints básicas', () => {
            const numberParam = new TypeParameter('T', ['number']);
            
            expect(numberParam.satisfies('number')).toBe(true);
            expect(numberParam.satisfies('string')).toBe(false);
        });
        
        it('deve verificar múltiplas constraints', () => {
            const param = new TypeParameter('T', ['object', Array]);
            
            expect(param.satisfies('object')).toBe(true);
            expect(param.satisfies('string')).toBe(false);
        });
    });
    
    describe('GenericList', () => {
        it('deve criar lista tipada', () => {
            const numberList = new GenericList('number');
            
            numberList.push(42);
            numberList.push(24);
            
            expect(numberList.length).toBe(2);
            expect(numberList.get(0)).toBe(42);
        });
        
        it('deve rejeitar tipos incorretos', () => {
            const numberList = new GenericList('number');
            
            expect(() => numberList.push("string")).toThrow();
        });
        
        it('deve aplicar transformações funcionais', () => {
            const numberList = new GenericList('number');
            numberList.push(1);
            numberList.push(2);
            numberList.push(3);
            
            const doubled = numberList.map(x => x * 2);
            const evens = numberList.filter(x => x % 2 === 0);
            const sum = numberList.reduce((acc, x) => acc + x, 0);
            
            expect(doubled.toArray()).toEqual([2, 4, 6]);
            expect(evens.toArray()).toEqual([2]);
            expect(sum).toBe(6);
        });
        
        it('deve manter tipo após transformações', () => {
            const stringList = new GenericList('string');
            stringList.push("hello");
            stringList.push("world");
            
            const upperCased = stringList.map(s => s.toUpperCase());
            
            expect(upperCased.itemType).toBe('string');
            expect(upperCased.toArray()).toEqual(['HELLO', 'WORLD']);
        });
    });
    
    describe('GenericMap', () => {
        it('deve criar mapa tipado', () => {
            const stringToNumber = new GenericMap('string', 'number');
            
            stringToNumber.set("age", 25);
            stringToNumber.set("score", 100);
            
            expect(stringToNumber.size).toBe(2);
            expect(stringToNumber.get("age")).toBe(25);
        });
        
        it('deve rejeitar tipos incorretos', () => {
            const stringToNumber = new GenericMap('string', 'number');
            
            expect(() => stringToNumber.set(123, 25)).toThrow();
            expect(() => stringToNumber.set("key", "value")).toThrow();
        });
        
        it('deve iterar corretamente', () => {
            const map = new GenericMap('string', 'number');
            map.set("a", 1);
            map.set("b", 2);
            
            const keys = Array.from(map.keys());
            const values = Array.from(map.values());
            
            expect(keys).toEqual(['a', 'b']);
            expect(values).toEqual([1, 2]);
        });
    });
    
    describe('Trait System', () => {
        it('deve criar trait', () => {
            const Drawable = new Trait('Drawable', ['draw', 'getBounds']);
            
            expect(Drawable.name).toBe('Drawable');
            expect(Drawable.methods).toEqual(['draw', 'getBounds']);
        });
        
        it('deve verificar implementação de trait', () => {
            const Drawable = new Trait('Drawable', ['draw']);
            
            class Rectangle {
                draw() {
                    return 'Drawing rectangle';
                }
            }
            
            class Circle {}
            
            expect(Drawable.implementedBy(Rectangle.prototype)).toBe(true);
            expect(Drawable.implementedBy(Circle.prototype)).toBe(false);
        });
        
        it('deve implementar trait em tipo', () => {
            const Drawable = new Trait('Drawable', ['draw'], {
                draw: function() {
                    return `Drawing ${this.constructor.name}`;
                }
            });
            
            class Shape {}
            
            Drawable.implement(Shape, {
                draw: function() {
                    return 'Custom draw implementation';
                }
            });
            
            const shape = new Shape();
            expect(shape.draw()).toBe('Custom draw implementation');
            expect(Shape.__traits.has('Drawable')).toBe(true);
        });
    });
    
    describe('GenericFunction', () => {
        it('deve criar função genérica', () => {
            const identity = new GenericFunction(
                'identity',
                [new TypeParameter('T')],
                function(interpreter, value) {
                    return value;
                }
            );
            
            const result1 = identity.call(null, ['number'], [42]);
            const result2 = identity.call(null, ['string'], ['hello']);
            
            expect(result1).toBe(42);
            expect(result2).toBe('hello');
        });
        
        it('deve verificar constraints de tipo', () => {
            const numericOnly = new GenericFunction(
                'numericOnly',
                [new TypeParameter('T', ['number'])],
                function(interpreter, value) {
                    return value * 2;
                }
            );
            
            expect(() => numericOnly.call(null, ['string'], ['hello'])).toThrow();
        });
        
        it('deve cachear especializações', () => {
            const doubler = new GenericFunction(
                'doubler',
                [new TypeParameter('T', ['number'])],
                function(interpreter, value) {
                    return value * 2;
                }
            );
            
            // Primeira chamada
            const result1 = doubler.call(null, ['number'], [21]);
            
            // Segunda chamada (deve usar cache)
            const result2 = doubler.call(null, ['number'], [21]);
            
            expect(result1).toBe(42);
            expect(result2).toBe(42);
            expect(doubler.specializations.size).toBe(1);
        });
    });
    
    describe('Casos de Uso Avançados', () => {
        it('deve implementar container genérico', () => {
            class GenericContainer {
                constructor(itemType) {
                    this.itemType = itemType;
                    this.items = [];
                }
                
                add(item) {
                    if (typeof item !== this.itemType) {
                        throw new Error(`Expected ${this.itemType}, got ${typeof item}`);
                    }
                    this.items.push(item);
                }
                
                map(fn) {
                    const result = new GenericContainer(this.itemType);
                    result.items = this.items.map(fn);
                    return result;
                }
                
                filter(fn) {
                    const result = new GenericContainer(this.itemType);
                    result.items = this.items.filter(fn);
                    return result;
                }
            }
            
            const numbers = new GenericContainer('number');
            numbers.add(1);
            numbers.add(2);
            numbers.add(3);
            
            const doubled = numbers.map(x => x * 2);
            const evens = numbers.filter(x => x % 2 === 0);
            
            expect(doubled.items).toEqual([2, 4, 6]);
            expect(evens.items).toEqual([2]);
        });
        
        it('deve implementar Result type genérico', () => {
            class Result {
                constructor(isSuccess, value, error = null) {
                    this.isSuccess = isSuccess;
                    this.value = value;
                    this.error = error;
                }
                
                static ok(value) {
                    return new Result(true, value);
                }
                
                static err(error) {
                    return new Result(false, null, error);
                }
                
                map(fn) {
                    if (this.isSuccess) {
                        try {
                            return Result.ok(fn(this.value));
                        } catch (error) {
                            return Result.err(error);
                        }
                    }
                    return this;
                }
                
                flatMap(fn) {
                    if (this.isSuccess) {
                        try {
                            return fn(this.value);
                        } catch (error) {
                            return Result.err(error);
                        }
                    }
                    return this;
                }
            }
            
            const success = Result.ok(42);
            const failure = Result.err("Something went wrong");
            
            const doubled = success.map(x => x * 2);
            const stillFailure = failure.map(x => x * 2);
            
            expect(doubled.isSuccess).toBe(true);
            expect(doubled.value).toBe(84);
            expect(stillFailure.isSuccess).toBe(false);
            expect(stillFailure.error).toBe("Something went wrong");
        });
    });
    
    describe('Módulo de Generics', () => {
        const functions = GenericsModule.getFunctions();
        
        it('deve criar lista genérica', () => {
            const genericListFn = functions.generic_list;
            const list = genericListFn.call(null, ['string']);
            
            expect(list).toBeInstanceOf(GenericList);
            expect(list.itemType).toBe('string');
        });
        
        it('deve criar mapa genérico', () => {
            const genericMapFn = functions.generic_map;
            const map = genericMapFn.call(null, ['string', 'number']);
            
            expect(map).toBeInstanceOf(GenericMap);
            expect(map.keyType).toBe('string');
            expect(map.valueType).toBe('number');
        });
        
        it('deve inferir tipos', () => {
            const inferTypeFn = functions.infer_type;
            
            expect(inferTypeFn.call(null, [42])).toBe('number');
            expect(inferTypeFn.call(null, ["hello"])).toBe('string');
            expect(inferTypeFn.call(null, [true])).toBe('boolean');
            expect(inferTypeFn.call(null, [[1, 2, 3]])).toBe('array');
        });
        
        it('deve verificar tipos', () => {
            const isTypeFn = functions.is_type;
            
            expect(isTypeFn.call(null, [42, 'number'])).toBe(true);
            expect(isTypeFn.call(null, [42, 'string'])).toBe(false);
            expect(isTypeFn.call(null, [new Date(), Date])).toBe(true);
        });
    });
});

// Testes de performance para generics
describe('Performance de Generics', () => {
    it('deve ser eficiente com listas grandes', () => {
        const list = new GenericList('number');
        
        const startTime = performance.now();
        
        // Adicionar muitos elementos
        for (let i = 0; i < 10000; i++) {
            list.push(i);
        }
        
        // Aplicar transformação
        const doubled = list.map(x => x * 2);
        
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        expect(list.length).toBe(10000);
        expect(doubled.length).toBe(10000);
        expect(duration).toBeLessThan(100); // Menos de 100ms
    });
    
    it('deve cachear especializações eficientemente', () => {
        const func = new GenericFunction(
            'test',
            [new TypeParameter('T')],
            function(interpreter, value) {
                return value;
            }
        );
        
        const startTime = performance.now();
        
        // Muitas chamadas com mesmo tipo (deve usar cache)
        for (let i = 0; i < 1000; i++) {
            func.call(null, ['number'], [i]);
        }
        
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        expect(func.specializations.size).toBe(1); // Apenas uma especialização
        expect(duration).toBeLessThan(20); // Muito rápido devido ao cache
    });
});

module.exports = { runGenericsTests: () => console.log('Generics tests completed') };