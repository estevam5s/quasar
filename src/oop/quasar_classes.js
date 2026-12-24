/**
 * Quasar Classes and Objects System
 * Sistema completo de orientação a objetos para linguagem Quasar com palavras-chave cósmicas
 * Keyword: galaxy (class), stellar (constructor), cosmic (method), void (private), pulsar (static)
 */

const { CosmicTypeError, AuroraValidationError } = require('../exceptions/quasar_exceptions');

// Símbolos para membros privados
const VOID_MEMBERS = Symbol('void_members');
const STELLAR_METADATA = Symbol('stellar_metadata');
const COSMIC_METHODS = Symbol('cosmic_methods');
const PULSAR_MEMBERS = Symbol('pulsar_members');

// Registry de todas as galaxies (classes)
const galaxyRegistry = new Map();
const cosmicInheritanceTree = new Map();

// Decorator para métodos cósmicos
function cosmic_method(target, propertyKey, descriptor) {
    if (!target[COSMIC_METHODS]) {
        target[COSMIC_METHODS] = new Set();
    }
    target[COSMIC_METHODS].add(propertyKey);
    
    const originalMethod = descriptor.value;
    descriptor.value = function(...args) {
        // Hook antes da execução
        this._cosmic_before_method?.(propertyKey, args);
        
        const result = originalMethod.apply(this, args);
        
        // Hook após a execução
        this._cosmic_after_method?.(propertyKey, args, result);
        
        return result;
    };
    
    return descriptor;
}

// Decorator para membros privados (void)
function void_member(target, propertyKey, descriptor) {
    if (!target[VOID_MEMBERS]) {
        target[VOID_MEMBERS] = new Set();
    }
    target[VOID_MEMBERS].add(propertyKey);
    
    if (descriptor.value) {
        const originalValue = descriptor.value;
        descriptor.value = function(...args) {
            if (this._cosmic_access_check && !this._cosmic_access_check(propertyKey)) {
                throw new CosmicTypeError(`Access denied to void member: ${propertyKey}`);
            }
            return originalValue.apply(this, args);
        };
    }
    
    return descriptor;
}

// Decorator para membros estáticos (pulsar)
function pulsar_member(target, propertyKey, descriptor) {
    if (!target[PULSAR_MEMBERS]) {
        target[PULSAR_MEMBERS] = new Map();
    }
    target[PULSAR_MEMBERS].set(propertyKey, descriptor.value);
    return descriptor;
}

// Classe base para todas as galaxies Quasar
class QuasarGalaxyBase {
    constructor() {
        this[VOID_MEMBERS] = new Set();
        this[STELLAR_METADATA] = {
            created: new Date().toISOString(),
            galaxy_name: this.constructor.name,
            cosmic_id: this._generate_cosmic_id(),
            instance_number: QuasarGalaxyBase._instance_counter++
        };
        
        // Inicialização dos métodos void
        this._init_void_access();
        
        // Hook de inicialização
        if (this.stellar_init) {
            this.stellar_init();
        }
    }

    static _instance_counter = 0;

    /**
     * _generate_cosmic_id() - gera ID único cósmico
     */
    _generate_cosmic_id() {
        return `galaxy_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * _init_void_access() - inicializa controle de acesso void
     */
    _init_void_access() {
        this._cosmic_access_check = (memberName) => {
            // Verifica se é chamada interna (mesmo objeto)
            const stack = new Error().stack;
            return stack.includes(this.constructor.name);
        };
    }

    /**
     * stellar_metadata() - obtém metadados da instância
     */
    stellar_metadata() {
        return { ...this[STELLAR_METADATA] };
    }

    /**
     * cosmic_instanceof(GalaxyClass) - verifica tipo
     */
    cosmic_instanceof(GalaxyClass) {
        return this instanceof GalaxyClass;
    }

    /**
     * void_clone() - clonagem profunda
     */
    void_clone() {
        const clone = Object.create(Object.getPrototypeOf(this));
        
        // Copia propriedades não-void
        for (const [key, value] of Object.entries(this)) {
            if (!key.startsWith('_') && !this[VOID_MEMBERS]?.has(key)) {
                clone[key] = this._deep_copy(value);
            }
        }
        
        return clone;
    }

    /**
     * _deep_copy() - cópia profunda auxiliar
     */
    _deep_copy(obj) {
        if (obj === null || typeof obj !== 'object') return obj;
        if (obj instanceof Date) return new Date(obj.getTime());
        if (obj instanceof Array) return obj.map(item => this._deep_copy(item));
        if (obj instanceof QuasarGalaxyBase) return obj.void_clone();
        
        const copy = {};
        for (const [key, value] of Object.entries(obj)) {
            copy[key] = this._deep_copy(value);
        }
        return copy;
    }

    /**
     * galaxy_equals(other) - comparação de igualdade
     */
    galaxy_equals(other) {
        if (!(other instanceof QuasarGalaxyBase)) return false;
        if (this.constructor !== other.constructor) return false;
        
        return this._deep_equals(this, other);
    }

    /**
     * _deep_equals() - comparação profunda auxiliar
     */
    _deep_equals(obj1, obj2) {
        if (obj1 === obj2) return true;
        if (obj1 == null || obj2 == null) return obj1 === obj2;
        if (typeof obj1 !== typeof obj2) return false;
        
        if (typeof obj1 === 'object') {
            const keys1 = Object.keys(obj1).filter(k => !k.startsWith('_'));
            const keys2 = Object.keys(obj2).filter(k => !k.startsWith('_'));
            
            if (keys1.length !== keys2.length) return false;
            
            return keys1.every(key => 
                keys2.includes(key) && this._deep_equals(obj1[key], obj2[key])
            );
        }
        
        return obj1 === obj2;
    }

    /**
     * toString() - representação em string
     */
    toString() {
        return `${this.constructor.name}(${this[STELLAR_METADATA].cosmic_id})`;
    }

    /**
     * inspect() - para debug
     */
    inspect() {
        return `Galaxy(${this.constructor.name}) ${JSON.stringify(this, null, 2)}`;
    }
}

// Builder para criar galaxies (classes)
class GalaxyBuilder {
    constructor(name) {
        this.name = name;
        this.stellar_constructor = null;
        this.cosmic_methods = {};
        this.void_methods = {};
        this.pulsar_methods = {};
        this.properties = {};
        this.inheritance = null;
        this.mixins = [];
        this.interfaces = [];
    }

    /**
     * stellar() - define construtor
     */
    stellar(constructorFn) {
        this.stellar_constructor = constructorFn;
        return this;
    }

    /**
     * cosmic() - adiciona método público
     */
    cosmic(name, methodFn) {
        this.cosmic_methods[name] = methodFn;
        return this;
    }

    /**
     * void() - adiciona método privado
     */
    void(name, methodFn) {
        this.void_methods[name] = methodFn;
        return this;
    }

    /**
     * pulsar() - adiciona método estático
     */
    pulsar(name, methodFn) {
        this.pulsar_methods[name] = methodFn;
        return this;
    }

    /**
     * nebula() - adiciona propriedade
     */
    nebula(name, initialValue, options = {}) {
        this.properties[name] = {
            value: initialValue,
            writable: options.writable !== false,
            enumerable: options.enumerable !== false,
            getter: options.getter,
            setter: options.setter
        };
        return this;
    }

    /**
     * dimension() - define herança
     */
    dimension(ParentGalaxy) {
        this.inheritance = ParentGalaxy;
        return this;
    }

    /**
     * quantum() - adiciona mixin
     */
    quantum(mixin) {
        this.mixins.push(mixin);
        return this;
    }

    /**
     * aurora() - implementa interface
     */
    aurora(interfaceDefinition) {
        this.interfaces.push(interfaceDefinition);
        return this;
    }

    /**
     * warp() - constrói a galaxy (classe)
     */
    warp() {
        // Classe base ou herança
        const BaseClass = this.inheritance || QuasarGalaxyBase;
        
        // Cria classe dinâmica
        const GalaxyClass = class extends BaseClass {
            constructor(...args) {
                super();
                
                // Inicializa propriedades
                this._init_properties();
                
                // Chama construtor stellar
                if (this.constructor._stellar_constructor) {
                    this.constructor._stellar_constructor.apply(this, args);
                }
                
                // Valida interfaces
                this._validate_interfaces();
            }

            _init_properties() {
                Object.entries(this.constructor._properties || {}).forEach(([name, config]) => {
                    if (config.getter || config.setter) {
                        Object.defineProperty(this, name, {
                            get: config.getter,
                            set: config.setter,
                            enumerable: config.enumerable
                        });
                    } else {
                        this[name] = typeof config.value === 'function' ? 
                            config.value() : config.value;
                    }
                });
            }

            _validate_interfaces() {
                (this.constructor._interfaces || []).forEach(interfaceDefinition => {
                    Object.entries(interfaceDefinition).forEach(([method, signature]) => {
                        if (typeof this[method] !== 'function') {
                            throw new AuroraValidationError(
                                `Interface violation: missing method ${method}`
                            );
                        }
                        // Validação de assinatura pode ser adicionada aqui
                    });
                });
            }
        };

        // Define nome da classe
        Object.defineProperty(GalaxyClass, 'name', { value: this.name });

        // Adiciona metadados
        GalaxyClass._stellar_constructor = this.stellar_constructor;
        GalaxyClass._properties = this.properties;
        GalaxyClass._interfaces = this.interfaces;
        GalaxyClass._mixins = this.mixins;

        // Adiciona métodos cósmicos
        Object.entries(this.cosmic_methods).forEach(([name, method]) => {
            GalaxyClass.prototype[name] = method;
        });

        // Adiciona métodos void
        Object.entries(this.void_methods).forEach(([name, method]) => {
            const voidMethod = function(...args) {
                if (this._cosmic_access_check && !this._cosmic_access_check(name)) {
                    throw new CosmicTypeError(`Access denied to void method: ${name}`);
                }
                return method.apply(this, args);
            };
            GalaxyClass.prototype[name] = voidMethod;
            
            if (!GalaxyClass.prototype[VOID_MEMBERS]) {
                GalaxyClass.prototype[VOID_MEMBERS] = new Set();
            }
            GalaxyClass.prototype[VOID_MEMBERS].add(name);
        });

        // Adiciona métodos pulsar (estáticos)
        Object.entries(this.pulsar_methods).forEach(([name, method]) => {
            GalaxyClass[name] = method;
        });

        // Aplica mixins
        this.mixins.forEach(mixin => {
            Object.entries(mixin).forEach(([name, method]) => {
                if (typeof method === 'function') {
                    GalaxyClass.prototype[name] = method;
                }
            });
        });

        // Registra galaxy
        galaxyRegistry.set(this.name, GalaxyClass);
        
        if (this.inheritance) {
            cosmicInheritanceTree.set(GalaxyClass, this.inheritance);
        }

        return GalaxyClass;
    }
}

// Factory para criar galaxies
function galaxy(name) {
    return new GalaxyBuilder(name);
}

// Classe para interfaces
class CosmicInterface {
    constructor(name, definition) {
        this.name = name;
        this.definition = definition;
        this.required_methods = Object.keys(definition);
    }

    /**
     * stellar_validate(instance) - valida se instância implementa interface
     */
    stellar_validate(instance) {
        const missing = this.required_methods.filter(method => 
            typeof instance[method] !== 'function'
        );

        if (missing.length > 0) {
            throw new AuroraValidationError(
                `Interface ${this.name} not implemented: missing methods ${missing.join(', ')}`
            );
        }

        return true;
    }
}

// Factory para criar interfaces
function cosmic_interface(name, definition) {
    return new CosmicInterface(name, definition);
}

// Sistema de mixins
class QuantumMixin {
    constructor(name, methods) {
        this.name = name;
        this.methods = methods;
    }

    /**
     * aurora_apply(targetClass) - aplica mixin à classe
     */
    aurora_apply(targetClass) {
        Object.entries(this.methods).forEach(([name, method]) => {
            targetClass.prototype[name] = method;
        });
        return targetClass;
    }
}

// Factory para criar mixins
function quantum_mixin(name, methods) {
    return new QuantumMixin(name, methods);
}

// Sistema de decorators
class CosmicDecorator {
    static method_timer(target, propertyKey, descriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = function(...args) {
            const start = performance.now();
            const result = originalMethod.apply(this, args);
            const end = performance.now();
            console.log(`Method ${propertyKey} took ${end - start} milliseconds`);
            return result;
        };
        return descriptor;
    }

    static cosmic_cache(target, propertyKey, descriptor) {
        const cache = new Map();
        const originalMethod = descriptor.value;
        
        descriptor.value = function(...args) {
            const key = JSON.stringify(args);
            if (cache.has(key)) {
                return cache.get(key);
            }
            const result = originalMethod.apply(this, args);
            cache.set(key, result);
            return result;
        };
        return descriptor;
    }

    static void_readonly(target, propertyKey, descriptor) {
        if (descriptor.set) {
            descriptor.set = function() {
                throw new CosmicTypeError(`Property ${propertyKey} is readonly`);
            };
        }
        return descriptor;
    }
}

// Utilitários para reflexão
class GalaxyReflection {
    /**
     * stellar_get_methods(instance) - obtém todos os métodos
     */
    static stellar_get_methods(instance) {
        const methods = new Set();
        let obj = instance;
        
        do {
            Object.getOwnPropertyNames(obj).forEach(name => {
                if (typeof instance[name] === 'function' && name !== 'constructor') {
                    methods.add(name);
                }
            });
        } while (obj = Object.getPrototypeOf(obj));
        
        return Array.from(methods);
    }

    /**
     * cosmic_get_properties(instance) - obtém todas as propriedades
     */
    static cosmic_get_properties(instance) {
        const properties = new Set();
        let obj = instance;
        
        do {
            Object.getOwnPropertyNames(obj).forEach(name => {
                if (typeof instance[name] !== 'function' && name !== 'constructor') {
                    properties.add(name);
                }
            });
        } while (obj = Object.getPrototypeOf(obj));
        
        return Array.from(properties);
    }

    /**
     * void_get_hierarchy(GalaxyClass) - obtém hierarquia de herança
     */
    static void_get_hierarchy(GalaxyClass) {
        const hierarchy = [];
        let currentClass = GalaxyClass;
        
        while (currentClass && currentClass !== QuasarGalaxyBase) {
            hierarchy.push(currentClass.name);
            currentClass = Object.getPrototypeOf(currentClass);
        }
        
        return hierarchy;
    }

    /**
     * galaxy_has_method(instance, methodName) - verifica se tem método
     */
    static galaxy_has_method(instance, methodName) {
        return typeof instance[methodName] === 'function';
    }

    /**
     * pulsar_invoke_method(instance, methodName, args) - invoca método dinamicamente
     */
    static pulsar_invoke_method(instance, methodName, args = []) {
        if (!this.galaxy_has_method(instance, methodName)) {
            throw new CosmicTypeError(`Method ${methodName} not found`);
        }
        return instance[methodName](...args);
    }
}

// Sistema de eventos para objetos
class CosmicEventSystem {
    constructor() {
        this.listeners = new Map();
    }

    /**
     * stellar_on(event, callback) - adiciona listener
     */
    stellar_on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
        return this;
    }

    /**
     * cosmic_emit(event, data) - emite evento
     */
    cosmic_emit(event, data) {
        const callbacks = this.listeners.get(event) || [];
        callbacks.forEach(callback => {
            try {
                callback(data);
            } catch (error) {
                console.error(`Event handler error for ${event}:`, error);
            }
        });
        return this;
    }

    /**
     * void_off(event, callback) - remove listener
     */
    void_off(event, callback) {
        const callbacks = this.listeners.get(event) || [];
        const index = callbacks.indexOf(callback);
        if (index !== -1) {
            callbacks.splice(index, 1);
        }
        return this;
    }
}

// Adiciona sistema de eventos à classe base
QuasarGalaxyBase.prototype.stellar_events = function() {
    if (!this._cosmic_events) {
        this._cosmic_events = new CosmicEventSystem();
    }
    return this._cosmic_events;
};

module.exports = {
    // Classes principais
    QuasarGalaxyBase,
    GalaxyBuilder,
    CosmicInterface,
    QuantumMixin,
    CosmicDecorator,
    GalaxyReflection,
    CosmicEventSystem,

    // Factories
    galaxy,
    cosmic_interface,
    quantum_mixin,

    // Decorators
    cosmic_method,
    void_member,
    pulsar_member,

    // Registros globais
    galaxyRegistry,
    cosmicInheritanceTree,

    // Símbolos
    VOID_MEMBERS,
    STELLAR_METADATA,
    COSMIC_METHODS,
    PULSAR_MEMBERS
};