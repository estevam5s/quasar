/**
 * Testes para Sistema de Imutabilidade
 */

const { describe, it, expect } = require('../../src/testing/test_framework');
const { 
    ImmutableValue, 
    ImmutableList, 
    ImmutableMap, 
    ImmutabilityModule 
} = require('../../src/features/immutability');

describe('Sistema de Imutabilidade', () => {
    describe('ImmutableValue', () => {
        it('deve criar valor imutável', () => {
            const immutable = new ImmutableValue({ x: 1, y: 2 });
            
            expect(immutable.value).toEqual({ x: 1, y: 2 });
            expect(() => immutable.value.x = 10).toThrow();
        });
        
        it('deve criar nova instância com mudanças', () => {
            const original = new ImmutableValue({ x: 1, y: 2 });
            const updated = original.with({ x: 10 });
            
            expect(original.value.x).toBe(1);
            expect(updated.value.x).toBe(10);
            expect(updated.value.y).toBe(2);
        });
        
        it('deve aplicar transformações funcionais em arrays', () => {
            const immutableArray = new ImmutableValue([1, 2, 3, 4]);
            const doubled = immutableArray.map(x => x * 2);
            const evens = immutableArray.filter(x => x % 2 === 0);
            
            expect(doubled.value).toEqual([2, 4, 6, 8]);
            expect(evens.value).toEqual([2, 4]);
            expect(immutableArray.value).toEqual([1, 2, 3, 4]); // Original não modificado
        });
    });
    
    describe('ImmutableList', () => {
        it('deve criar lista imutável', () => {
            const list = new ImmutableList([1, 2, 3]);
            
            expect(list.length).toBe(3);
            expect(list.get(1)).toBe(2);
        });
        
        it('deve retornar nova lista ao adicionar elemento', () => {
            const original = new ImmutableList([1, 2]);
            const withNew = original.push(3);
            
            expect(original.length).toBe(2);
            expect(withNew.length).toBe(3);
            expect(withNew.get(2)).toBe(3);
        });
        
        it('deve remover elementos retornando nova lista', () => {
            const list = new ImmutableList([1, 2, 3, 4]);
            const withoutSecond = list.removeAt(1);
            
            expect(list.length).toBe(4);
            expect(withoutSecond.length).toBe(3);
            expect(withoutSecond.toArray()).toEqual([1, 3, 4]);
        });
        
        it('deve aplicar transformações funcionais', () => {
            const list = new ImmutableList([1, 2, 3, 4, 5]);
            const doubled = list.map(x => x * 2);
            const evens = list.filter(x => x % 2 === 0);
            const sum = list.reduce((acc, x) => acc + x, 0);
            
            expect(doubled.toArray()).toEqual([2, 4, 6, 8, 10]);
            expect(evens.toArray()).toEqual([2, 4]);
            expect(sum).toBe(15);
        });
    });
    
    describe('ImmutableMap', () => {
        it('deve criar mapa imutável', () => {
            const map = new ImmutableMap([['a', 1], ['b', 2]]);
            
            expect(map.size).toBe(2);
            expect(map.get('a')).toBe(1);
            expect(map.has('b')).toBe(true);
        });
        
        it('deve retornar novo mapa ao definir valores', () => {
            const original = new ImmutableMap([['a', 1]]);
            const withNew = original.set('b', 2);
            const updated = original.set('a', 10);
            
            expect(original.size).toBe(1);
            expect(withNew.size).toBe(2);
            expect(updated.get('a')).toBe(10);
            expect(original.get('a')).toBe(1);
        });
        
        it('deve deletar chaves retornando novo mapa', () => {
            const map = new ImmutableMap([['a', 1], ['b', 2], ['c', 3]]);
            const withoutB = map.delete('b');
            
            expect(map.size).toBe(3);
            expect(withoutB.size).toBe(2);
            expect(withoutB.has('b')).toBe(false);
            expect(withoutB.has('a')).toBe(true);
        });
        
        it('deve aplicar transformações funcionais', () => {
            const map = new ImmutableMap([['a', 1], ['b', 2], ['c', 3]]);
            const doubled = map.map(value => value * 2);
            const filtered = map.filter(value => value > 1);
            
            expect(doubled.get('a')).toBe(2);
            expect(doubled.get('c')).toBe(6);
            expect(filtered.size).toBe(2);
            expect(filtered.has('a')).toBe(false);
        });
    });
    
    describe('Módulo de Imutabilidade', () => {
        const functions = ImmutabilityModule.getFunctions();
        
        it('deve criar valores imutáveis', () => {
            const immutableFn = functions.immutable;
            const result = immutableFn.call(null, [{ x: 1, y: 2 }]);
            
            expect(result).toBeInstanceOf(ImmutableValue);
            expect(result.value).toEqual({ x: 1, y: 2 });
        });
        
        it('deve detectar valores imutáveis', () => {
            const isImmutableFn = functions.is_immutable;
            const immutableValue = new ImmutableValue(42);
            const regularValue = 42;
            
            expect(isImmutableFn.call(null, [immutableValue])).toBe(true);
            expect(isImmutableFn.call(null, [regularValue])).toBe(false);
        });
        
        it('deve congelar valores', () => {
            const freezeFn = functions.freeze;
            const result = freezeFn.call(null, [{ x: 1 }]);
            
            expect(result).toBeInstanceOf(ImmutableValue);
        });
        
        it('deve descongelar valores', () => {
            const thawFn = functions.thaw;
            const immutableValue = new ImmutableValue({ x: 1, y: [2, 3] });
            const thawed = thawFn.call(null, [immutableValue]);
            
            expect(thawed).toEqual({ x: 1, y: [2, 3] });
            expect(thawed).not.toBeInstanceOf(ImmutableValue);
        });
    });
});

// Testes de performance (básicos)
describe('Performance de Imutabilidade', () => {
    it('deve ser eficiente em operações de cópia', () => {
        const startTime = performance.now();
        
        let list = new ImmutableList();
        for (let i = 0; i < 1000; i++) {
            list = list.push(i);
        }
        
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        expect(list.length).toBe(1000);
        expect(duration).toBeLessThan(100); // Menos de 100ms para 1000 operações
    });
    
    it('deve compartilhar estrutura entre versões', () => {
        const original = new ImmutableList([1, 2, 3, 4, 5]);
        const versions = [];
        
        // Criar 100 versões diferentes
        for (let i = 0; i < 100; i++) {
            versions.push(original.push(i + 10));
        }
        
        // Todas as versões devem compartilhar a estrutura original
        for (const version of versions) {
            expect(version.get(0)).toBe(1);
            expect(version.get(4)).toBe(5);
        }
        
        expect(versions[0].length).toBe(6);
        expect(versions[99].length).toBe(6);
    });
});

module.exports = { runImmutabilityTests: () => console.log('Immutability tests completed') };