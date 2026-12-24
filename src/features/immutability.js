/**
 * Quasar Immutability System
 * Sistema de imutabilidade opcional como em Rust/Scala
 */

const { QuasarRuntimeError } = require('../runtime/runtime');

// Proxy handler para objetos imutáveis
const immutableHandler = {
    set(target, property, value) {
        throw new QuasarRuntimeError(`Cannot modify immutable property '${property}'`);
    },
    
    deleteProperty(target, property) {
        throw new QuasarRuntimeError(`Cannot delete property '${property}' from immutable object`);
    },
    
    defineProperty(target, property, descriptor) {
        throw new QuasarRuntimeError(`Cannot define property '${property}' on immutable object`);
    }
};

// Classe para valores imutáveis
class ImmutableValue {
    constructor(value) {
        this._value = this.deepFreeze(value);
        Object.freeze(this);
    }
    
    get value() {
        return this._value;
    }
    
    // Deep freeze para objetos nested
    deepFreeze(obj) {
        if (obj === null || typeof obj !== 'object') {
            return obj;
        }
        
        if (obj instanceof Date) {
            return new Date(obj.getTime());
        }
        
        if (Array.isArray(obj)) {
            return Object.freeze(obj.map(item => this.deepFreeze(item)));
        }
        
        const frozen = {};
        for (const [key, value] of Object.entries(obj)) {
            frozen[key] = this.deepFreeze(value);
        }
        
        return Object.freeze(frozen);
    }
    
    // Criar nova instância com mudança (copy-on-write)
    with(changes) {
        if (typeof this._value !== 'object' || this._value === null) {
            throw new QuasarRuntimeError('Cannot apply changes to primitive immutable value');
        }
        
        const newValue = Array.isArray(this._value) ? [...this._value] : { ...this._value };
        
        for (const [key, value] of Object.entries(changes)) {
            newValue[key] = value;
        }
        
        return new ImmutableValue(newValue);
    }
    
    // Transformação funcional
    map(fn) {
        if (Array.isArray(this._value)) {
            return new ImmutableValue(this._value.map(fn));
        }
        throw new QuasarRuntimeError('map() can only be used on immutable arrays');
    }
    
    filter(fn) {
        if (Array.isArray(this._value)) {
            return new ImmutableValue(this._value.filter(fn));
        }
        throw new QuasarRuntimeError('filter() can only be used on immutable arrays');
    }
    
    reduce(fn, initial) {
        if (Array.isArray(this._value)) {
            return this._value.reduce(fn, initial);
        }
        throw new QuasarRuntimeError('reduce() can only be used on immutable arrays');
    }
}

// Sistema de referências mutáveis e imutáveis
class ReferenceSystem {
    constructor() {
        this.immutableRefs = new Set();
        this.mutables = new Map();
    }
    
    // Criar referência imutável
    createImmutable(name, value) {
        const immutable = new ImmutableValue(value);
        this.immutableRefs.add(name);
        return immutable;
    }
    
    // Verificar se uma referência é imutável
    isImmutable(name) {
        return this.immutableRefs.has(name);
    }
    
    // Criar referência mutável
    createMutable(name, value) {
        this.mutables.set(name, value);
        return value;
    }
    
    // Mutar valor (apenas se for mutável)
    mutate(name, value) {
        if (this.isImmutable(name)) {
            throw new QuasarRuntimeError(`Cannot mutate immutable reference '${name}'`);
        }
        
        this.mutables.set(name, value);
        return value;
    }
}

// Lista imutável (estrutura de dados persistente)
class ImmutableList {
    constructor(items = []) {
        this._items = Object.freeze([...items]);
        Object.freeze(this);
    }
    
    get length() {
        return this._items.length;
    }
    
    get(index) {
        return this._items[index];
    }
    
    // Adicionar elemento (retorna nova lista)
    push(item) {
        return new ImmutableList([...this._items, item]);
    }
    
    // Remover elemento por índice (retorna nova lista)
    removeAt(index) {
        if (index < 0 || index >= this._items.length) {
            throw new QuasarRuntimeError('Index out of bounds');
        }
        
        const newItems = [...this._items];
        newItems.splice(index, 1);
        return new ImmutableList(newItems);
    }
    
    // Atualizar elemento (retorna nova lista)
    set(index, item) {
        if (index < 0 || index >= this._items.length) {
            throw new QuasarRuntimeError('Index out of bounds');
        }
        
        const newItems = [...this._items];
        newItems[index] = item;
        return new ImmutableList(newItems);
    }
    
    // Métodos funcionais
    map(fn) {
        return new ImmutableList(this._items.map(fn));
    }
    
    filter(fn) {
        return new ImmutableList(this._items.filter(fn));
    }
    
    reduce(fn, initial) {
        return this._items.reduce(fn, initial);
    }
    
    // Converter para array normal
    toArray() {
        return [...this._items];
    }
    
    // Iterador
    [Symbol.iterator]() {
        return this._items[Symbol.iterator]();
    }
}

// Map imutável
class ImmutableMap {
    constructor(entries = []) {
        this._data = new Map(entries);
        Object.freeze(this);
    }
    
    get size() {
        return this._data.size;
    }
    
    get(key) {
        return this._data.get(key);
    }
    
    has(key) {
        return this._data.has(key);
    }
    
    // Definir chave (retorna novo mapa)
    set(key, value) {
        const newEntries = [...this._data.entries()];
        const existingIndex = newEntries.findIndex(([k]) => k === key);
        
        if (existingIndex >= 0) {
            newEntries[existingIndex] = [key, value];
        } else {
            newEntries.push([key, value]);
        }
        
        return new ImmutableMap(newEntries);
    }
    
    // Remover chave (retorna novo mapa)
    delete(key) {
        const newEntries = [...this._data.entries()].filter(([k]) => k !== key);
        return new ImmutableMap(newEntries);
    }
    
    // Métodos funcionais
    map(fn) {
        const newEntries = [...this._data.entries()].map(([k, v]) => [k, fn(v, k)]);
        return new ImmutableMap(newEntries);
    }
    
    filter(fn) {
        const newEntries = [...this._data.entries()].filter(([k, v]) => fn(v, k));
        return new ImmutableMap(newEntries);
    }
    
    // Converter para object
    toObject() {
        const obj = {};
        for (const [key, value] of this._data.entries()) {
            obj[key] = value;
        }
        return obj;
    }
    
    // Iterador
    entries() {
        return this._data.entries();
    }
    
    keys() {
        return this._data.keys();
    }
    
    values() {
        return this._data.values();
    }
    
    [Symbol.iterator]() {
        return this._data[Symbol.iterator]();
    }
}

// Módulo de funções imutáveis para Quasar
class ImmutabilityModule {
    static getFunctions() {
        return {
            // Criar valor imutável
            immutable: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 1) {
                        throw new QuasarRuntimeError('immutable() expects exactly 1 argument');
                    }
                    return new ImmutableValue(args[0]);
                }
            },
            
            // Criar lista imutável
            immutable_list: {
                type: 'function',
                call: (interpreter, args) => {
                    return new ImmutableList(args);
                }
            },
            
            // Criar mapa imutável
            immutable_map: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length % 2 !== 0) {
                        throw new QuasarRuntimeError('immutable_map() expects even number of arguments (key-value pairs)');
                    }
                    
                    const entries = [];
                    for (let i = 0; i < args.length; i += 2) {
                        entries.push([args[i], args[i + 1]]);
                    }
                    
                    return new ImmutableMap(entries);
                }
            },
            
            // Verificar se valor é imutável
            is_immutable: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 1) {
                        throw new QuasarRuntimeError('is_immutable() expects exactly 1 argument');
                    }
                    
                    return args[0] instanceof ImmutableValue || 
                           args[0] instanceof ImmutableList || 
                           args[0] instanceof ImmutableMap;
                }
            },
            
            // Clonar objeto como imutável
            freeze: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 1) {
                        throw new QuasarRuntimeError('freeze() expects exactly 1 argument');
                    }
                    
                    return new ImmutableValue(args[0]);
                }
            },
            
            // Transformar imutável em mutável (cópia)
            thaw: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 1) {
                        throw new QuasarRuntimeError('thaw() expects exactly 1 argument');
                    }
                    
                    const value = args[0];
                    
                    if (value instanceof ImmutableValue) {
                        return JSON.parse(JSON.stringify(value.value)); // Deep clone
                    }
                    
                    if (value instanceof ImmutableList) {
                        return value.toArray();
                    }
                    
                    if (value instanceof ImmutableMap) {
                        return value.toObject();
                    }
                    
                    return value; // Já é mutável
                }
            }
        };
    }
}

module.exports = {
    ImmutableValue,
    ImmutableList,
    ImmutableMap,
    ReferenceSystem,
    ImmutabilityModule
};