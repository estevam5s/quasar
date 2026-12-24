/**
 * Quasar Advanced Generics/Templates System
 * Sistema avançado de generics similar a Rust, C++, TypeScript
 */

const { QuasarRuntimeError, QuasarCallable } = require('../runtime/runtime');

// Representa um parâmetro de tipo genérico
class TypeParameter {
    constructor(name, constraints = []) {
        this.name = name;
        this.constraints = constraints; // Traits/interfaces que o tipo deve implementar
        this.defaultType = null;
    }
    
    // Verificar se um tipo satisfaz as constraints
    satisfies(type) {
        return this.constraints.every(constraint => {
            if (typeof constraint === 'string') {
                return typeof type === constraint;
            }
            
            if (typeof constraint === 'function') {
                return type instanceof constraint || type.prototype instanceof constraint;
            }
            
            // Verificar trait/interface
            if (constraint.__trait) {
                return this.implementsTrait(type, constraint);
            }
            
            return true;
        });
    }
    
    implementsTrait(type, trait) {
        // Verificar se o tipo implementa métodos do trait
        for (const method of trait.methods) {
            if (typeof type[method] !== 'function') {
                return false;
            }
        }
        return true;
    }
}

// Classe genérica
class GenericClass {
    constructor(name, typeParams, constructor, methods = {}) {
        this.name = name;
        this.typeParams = typeParams;
        this.constructor = constructor;
        this.methods = methods;
        this.instantiations = new Map();
    }
    
    // Instanciar com tipos específicos
    instantiate(types) {
        const typeKey = types.join(',');
        
        if (this.instantiations.has(typeKey)) {
            return this.instantiations.get(typeKey);
        }
        
        // Verificar se os tipos satisfazem as constraints
        for (let i = 0; i < this.typeParams.length; i++) {
            const param = this.typeParams[i];
            const type = types[i] || param.defaultType;
            
            if (!type) {
                throw new QuasarRuntimeError(`Missing type argument for parameter '${param.name}'`);
            }
            
            if (!param.satisfies(type)) {
                throw new QuasarRuntimeError(`Type '${type}' does not satisfy constraints for '${param.name}'`);
            }
        }
        
        // Criar classe especializada
        const SpecializedClass = class extends QuasarCallable {
            constructor(...args) {
                super();
                this.typeArgs = types;
                this.typeParams = typeParams;
                
                // Executar constructor original com contexto de tipos
                const result = constructor.call(this, ...args);
                if (result !== undefined) {
                    Object.assign(this, result);
                }
            }
        };
        
        // Adicionar métodos especializados
        for (const [methodName, methodImpl] of Object.entries(this.methods)) {
            SpecializedClass.prototype[methodName] = function(...args) {
                return methodImpl.call(this, ...args);
            };
        }
        
        // Cache da instanciação
        this.instantiations.set(typeKey, SpecializedClass);
        return SpecializedClass;
    }
}

// Função genérica
class GenericFunction {
    constructor(name, typeParams, implementation) {
        this.name = name;
        this.typeParams = typeParams;
        this.implementation = implementation;
        this.specializations = new Map();
    }
    
    // Chamar com tipos específicos
    call(interpreter, typeArgs, functionArgs) {
        const typeKey = typeArgs.join(',');
        
        if (this.specializations.has(typeKey)) {
            return this.specializations.get(typeKey)(...functionArgs);
        }
        
        // Verificar constraints
        for (let i = 0; i < this.typeParams.length; i++) {
            const param = this.typeParams[i];
            const type = typeArgs[i] || param.defaultType;
            
            if (!type) {
                throw new QuasarRuntimeError(`Missing type argument for parameter '${param.name}'`);
            }
            
            if (!param.satisfies(type)) {
                throw new QuasarRuntimeError(`Type '${type}' does not satisfy constraints for '${param.name}'`);
            }
        }
        
        // Criar função especializada
        const specializedFn = (...args) => {
            const context = {
                types: typeArgs,
                typeParams: this.typeParams,
                typeMap: Object.fromEntries(
                    this.typeParams.map((param, i) => [param.name, typeArgs[i]])
                )
            };
            
            return this.implementation.call(context, interpreter, ...args);
        };
        
        this.specializations.set(typeKey, specializedFn);
        return specializedFn(...functionArgs);
    }
    
    // Inferir tipos dos argumentos
    infer(args) {
        // Algoritmo básico de inferência de tipos
        return args.map(arg => {
            if (typeof arg === 'number') return 'number';
            if (typeof arg === 'string') return 'string';
            if (typeof arg === 'boolean') return 'boolean';
            if (Array.isArray(arg)) return 'array';
            if (arg === null) return 'null';
            if (typeof arg === 'object') return 'object';
            return 'unknown';
        });
    }
}

// Trait/Interface system
class Trait {
    constructor(name, methods = [], defaultImplementations = {}) {
        this.name = name;
        this.methods = methods;
        this.defaultImplementations = defaultImplementations;
        this.__trait = true;
    }
    
    // Verificar se um tipo implementa este trait
    implementedBy(type) {
        return this.methods.every(method => typeof type[method] === 'function');
    }
    
    // Implementar trait para um tipo
    implement(type, implementations = {}) {
        const finalImplementations = { ...this.defaultImplementations, ...implementations };
        
        for (const method of this.methods) {
            if (!finalImplementations[method]) {
                throw new QuasarRuntimeError(`Missing implementation for method '${method}' in trait '${this.name}'`);
            }
            
            type.prototype[method] = finalImplementations[method];
        }
        
        // Marcar que o tipo implementa este trait
        if (!type.__traits) {
            type.__traits = new Set();
        }
        type.__traits.add(this.name);
    }
}

// Container genérico exemplo - Lista
class GenericList {
    constructor(itemType) {
        this.itemType = itemType;
        this.items = [];
    }
    
    push(item) {
        // Verificação de tipo em runtime
        if (!this.isValidType(item)) {
            throw new QuasarRuntimeError(`Expected ${this.itemType}, got ${typeof item}`);
        }
        this.items.push(item);
        return this.items.length;
    }
    
    pop() {
        return this.items.pop();
    }
    
    get(index) {
        return this.items[index];
    }
    
    set(index, item) {
        if (!this.isValidType(item)) {
            throw new QuasarRuntimeError(`Expected ${this.itemType}, got ${typeof item}`);
        }
        this.items[index] = item;
    }
    
    get length() {
        return this.items.length;
    }
    
    map(fn) {
        return new GenericList(this.itemType).fromArray(this.items.map(fn));
    }
    
    filter(fn) {
        return new GenericList(this.itemType).fromArray(this.items.filter(fn));
    }
    
    reduce(fn, initial) {
        return this.items.reduce(fn, initial);
    }
    
    fromArray(array) {
        this.items = [...array];
        return this;
    }
    
    toArray() {
        return [...this.items];
    }
    
    isValidType(item) {
        if (typeof this.itemType === 'string') {
            return typeof item === this.itemType;
        }
        if (typeof this.itemType === 'function') {
            return item instanceof this.itemType;
        }
        return true; // Any type
    }
    
    [Symbol.iterator]() {
        return this.items[Symbol.iterator]();
    }
}

// Mapa genérico
class GenericMap {
    constructor(keyType, valueType) {
        this.keyType = keyType;
        this.valueType = valueType;
        this.data = new Map();
    }
    
    set(key, value) {
        if (!this.isValidKeyType(key)) {
            throw new QuasarRuntimeError(`Expected key of type ${this.keyType}, got ${typeof key}`);
        }
        if (!this.isValidValueType(value)) {
            throw new QuasarRuntimeError(`Expected value of type ${this.valueType}, got ${typeof value}`);
        }
        
        this.data.set(key, value);
        return this;
    }
    
    get(key) {
        return this.data.get(key);
    }
    
    has(key) {
        return this.data.has(key);
    }
    
    delete(key) {
        return this.data.delete(key);
    }
    
    get size() {
        return this.data.size;
    }
    
    keys() {
        return this.data.keys();
    }
    
    values() {
        return this.data.values();
    }
    
    entries() {
        return this.data.entries();
    }
    
    clear() {
        this.data.clear();
    }
    
    isValidKeyType(key) {
        if (typeof this.keyType === 'string') {
            return typeof key === this.keyType;
        }
        if (typeof this.keyType === 'function') {
            return key instanceof this.keyType;
        }
        return true;
    }
    
    isValidValueType(value) {
        if (typeof this.valueType === 'string') {
            return typeof value === this.valueType;
        }
        if (typeof this.valueType === 'function') {
            return value instanceof this.valueType;
        }
        return true;
    }
    
    [Symbol.iterator]() {
        return this.data[Symbol.iterator]();
    }
}

// Sistema de inferência de tipos
class TypeInference {
    constructor() {
        this.constraints = new Map();
        this.solutions = new Map();
    }
    
    // Adicionar constraint de tipo
    addConstraint(variable, constraint) {
        if (!this.constraints.has(variable)) {
            this.constraints.set(variable, []);
        }
        this.constraints.get(variable).push(constraint);
    }
    
    // Resolver constraints e inferir tipos
    solve() {
        for (const [variable, constraints] of this.constraints) {
            const solution = this.unifyConstraints(constraints);
            this.solutions.set(variable, solution);
        }
        return this.solutions;
    }
    
    unifyConstraints(constraints) {
        if (constraints.length === 0) {
            return 'unknown';
        }
        
        if (constraints.length === 1) {
            return constraints[0];
        }
        
        // Algoritmo simples de unificação
        let unified = constraints[0];
        
        for (let i = 1; i < constraints.length; i++) {
            unified = this.unify(unified, constraints[i]);
            if (unified === null) {
                throw new QuasarRuntimeError('Type constraint conflict');
            }
        }
        
        return unified;
    }
    
    unify(type1, type2) {
        if (type1 === type2) return type1;
        
        // Regras específicas de unificação
        if (type1 === 'unknown') return type2;
        if (type2 === 'unknown') return type1;
        
        // Tipos numéricos são compatíveis
        if ((type1 === 'number' || type1 === 'integer') && 
            (type2 === 'number' || type2 === 'integer')) {
            return 'number';
        }
        
        return null; // Não pode unificar
    }
}

// Módulo para Quasar
class GenericsModule {
    static getFunctions() {
        return {
            // Criar lista genérica
            generic_list: {
                type: 'function',
                call: (interpreter, args) => {
                    const itemType = args[0] || 'any';
                    return new GenericList(itemType);
                }
            },
            
            // Criar mapa genérico
            generic_map: {
                type: 'function',
                call: (interpreter, args) => {
                    const keyType = args[0] || 'any';
                    const valueType = args[1] || 'any';
                    return new GenericMap(keyType, valueType);
                }
            },
            
            // Criar trait
            trait: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length < 1) {
                        throw new QuasarRuntimeError('trait() expects at least 1 argument (name)');
                    }
                    
                    const name = args[0];
                    const methods = args[1] || [];
                    const defaults = args[2] || {};
                    
                    return new Trait(name, methods, defaults);
                }
            },
            
            // Implementar trait para tipo
            implement: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length < 2) {
                        throw new QuasarRuntimeError('implement() expects at least 2 arguments');
                    }
                    
                    const trait = args[0];
                    const type = args[1];
                    const implementations = args[2] || {};
                    
                    trait.implement(type, implementations);
                    return type;
                }
            },
            
            // Verificar se tipo implementa trait
            implements: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 2) {
                        throw new QuasarRuntimeError('implements() expects exactly 2 arguments');
                    }
                    
                    const type = args[0];
                    const trait = args[1];
                    
                    return trait.implementedBy(type);
                }
            },
            
            // Função genérica helper
            generic_function: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length < 2) {
                        throw new QuasarRuntimeError('generic_function() expects at least 2 arguments');
                    }
                    
                    const typeParams = args[0].map(name => new TypeParameter(name));
                    const implementation = args[1];
                    
                    return new GenericFunction('anonymous', typeParams, implementation);
                }
            },
            
            // Inferência de tipos
            infer_type: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 1) {
                        throw new QuasarRuntimeError('infer_type() expects exactly 1 argument');
                    }
                    
                    const value = args[0];
                    
                    if (typeof value === 'number') return 'number';
                    if (typeof value === 'string') return 'string';
                    if (typeof value === 'boolean') return 'boolean';
                    if (Array.isArray(value)) return 'array';
                    if (value === null) return 'null';
                    if (typeof value === 'object') return 'object';
                    if (typeof value === 'function') return 'function';
                    
                    return 'unknown';
                }
            },
            
            // Verificação de tipo
            is_type: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 2) {
                        throw new QuasarRuntimeError('is_type() expects exactly 2 arguments');
                    }
                    
                    const value = args[0];
                    const expectedType = args[1];
                    
                    if (typeof expectedType === 'string') {
                        return typeof value === expectedType;
                    }
                    
                    if (typeof expectedType === 'function') {
                        return value instanceof expectedType;
                    }
                    
                    return false;
                }
            }
        };
    }
}

module.exports = {
    TypeParameter,
    GenericClass,
    GenericFunction,
    Trait,
    GenericList,
    GenericMap,
    TypeInference,
    GenericsModule
};