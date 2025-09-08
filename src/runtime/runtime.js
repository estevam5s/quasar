/**
 * Quasar Language Runtime Classes
 * Callable objects and built-in types
 */

class QuasarCallable {
    arity() {
        throw new Error("Subclass must implement arity()");
    }

    call(interpreter, args) {
        throw new Error("Subclass must implement call()");
    }
}

class QuasarFunction extends QuasarCallable {
    constructor(declaration, closure, isInitializer = false) {
        super();
        this.declaration = declaration;
        this.closure = closure;
        this.isInitializer = isInitializer;
    }

    arity() {
        return this.declaration.params.length;
    }

    call(interpreter, args) {
        const Environment = require('../interpreter/environment');
        const environment = new Environment(this.closure);
        
        for (let i = 0; i < this.declaration.params.length; i++) {
            const param = this.declaration.params[i];
            const paramName = param && param.lexeme ? param.lexeme : param;
            const argValue = args[i];
            environment.define(paramName, argValue);
        }

        try {
            // Check if this is a lambda (has expression body) or regular function (has block body)
            if (this.declaration.body.statements) {
                // Regular function with block body
                interpreter.executeBlock(this.declaration.body.statements, environment);
            } else {
                // Lambda with expression body
                const previous = interpreter.environment;
                interpreter.environment = environment;
                const result = interpreter.evaluate(this.declaration.body);
                interpreter.environment = previous;
                return result;
            }
        } catch (returnValue) {
            if (returnValue instanceof ReturnException) {
                if (this.isInitializer) {
                    return this.closure.getAt(0, 'self');
                }
                return returnValue.value;
            }
            throw returnValue;
        }

        if (this.isInitializer) {
            return this.closure.getAt(0, 'self');
        }
        
        return null; // Quasar functions return null by default
    }

    bind(instance) {
        const Environment = require('../interpreter/environment');
        const environment = new Environment(this.closure);
        environment.define('self', instance);
        return new QuasarFunction(this.declaration, environment, this.isInitializer);
    }

    toString() {
        // Check if this is a lambda (no name) or regular function (has name)
        if (this.declaration.name && this.declaration.name.lexeme) {
            return `<orbit ${this.declaration.name.lexeme}>`;
        } else {
            // Lambda function
            return `<lambda>`;
        }
    }
}

class QuasarClass extends QuasarCallable {
    constructor(name, superclass, methods, isAbstract = false) {
        super();
        this.name = name;
        this.superclass = superclass;
        this.methods = methods;
        this.isAbstract = isAbstract;
    this.staticFields = new Map(); // campos estáticos
    }

    arity() {
        const initializer = this.findMethod('init');
        if (initializer === null) return 0;
        return initializer.arity();
    }

    call(interpreter, args) {
        if (this.isAbstract) {
            throw new Error(`Cannot instantiate abstract class '${this.name}'.`);
        }
        
        const instance = new QuasarInstance(this);
        const initializer = this.findMethod('init');
        if (initializer !== null) {
            initializer.bind(instance).call(interpreter, args);
        }
        return instance;
    }

    findMethod(name) {
        if (this.methods.has(name)) {
            return this.methods.get(name);
        }

        if (this.superclass !== null) {
            return this.superclass.findMethod(name);
        }

        return null;
    }

    toString() {
        return `<galaxy ${this.name}>`;
    }

    hasStatic(name) {
        return this.staticFields.has(name);
    }

    getStatic(name) {
        if (this.staticFields.has(name)) return this.staticFields.get(name);
        return undefined;
    }

    setStatic(name, value) {
        this.staticFields.set(name, value);
    }
}

class QuasarInstance {
    constructor(klass) {
        this.klass = klass;
        this.fields = new Map();
    }

    get(name, callerContext = null) {
        const propName = typeof name === 'string' ? name : name.lexeme;
        
        if (this.fields.has(propName)) {
            return this.fields.get(propName);
        }

        const method = this.klass.findMethod(propName);
        if (method !== null) {
            // Check access modifier
            const accessModifier = method.declaration.accessModifier || 'public';
            
            if (accessModifier === 'private' && callerContext !== this.klass) {
                throw new Error(`Cannot access private method '${propName}' from outside the class.`);
            }
            
            if (accessModifier === 'protected' && callerContext !== this.klass && 
                (!callerContext || !this.isSubclass(callerContext, this.klass))) {
                throw new Error(`Cannot access protected method '${propName}' from outside class hierarchy.`);
            }
            
            return method.bind(this);
        }

        throw new Error(`Undefined property '${propName}'.`);
    }
    
    isSubclass(potentialSubclass, baseClass) {
        let current = potentialSubclass;
        while (current) {
            if (current === baseClass) return true;
            current = current.superclass;
        }
        return false;
    }

    set(name, value) {
        const propName = typeof name === 'string' ? name : name.lexeme;
        this.fields.set(propName, value);
    }

    toString() {
        return `<${this.klass.name} instance>`;
    }
}

class QuasarModule {
    constructor(name, exports) {
        this.name = name;
        this.exports = new Map();
        
        // Add all exports to the module
        if (exports) {
            for (const [key, value] of Object.entries(exports)) {
                this.exports.set(key, value);
            }
        }
    }

    get(name) {
        const propName = typeof name === 'string' ? name : name.lexeme;
        
        if (this.exports.has(propName)) {
            return this.exports.get(propName);
        }

        throw new Error(`Module '${this.name}' has no export named '${propName}'.`);
    }

    set(name, value) {
        const propName = typeof name === 'string' ? name : name.lexeme;
        this.exports.set(propName, value);
    }

    toString() {
        return `<module ${this.name}>`;
    }
}

// Built-in list type
class QuasarList {
    constructor(elements = []) {
        this.elements = elements;
    }

    get(index) {
        // Support negative indices (Python-style)
        if (index < 0) {
            index = this.elements.length + index;
        }
        
        if (index < 0 || index >= this.elements.length) {
            throw new Error(`List index ${index} out of range`);
        }
        return this.elements[index];
    }

    set(index, value) {
        // Support negative indices (Python-style)
        if (index < 0) {
            index = this.elements.length + index;
        }
        
        if (index < 0 || index >= this.elements.length) {
            throw new Error(`List index ${index} out of range`);
        }
        this.elements[index] = value;
    }

    append(value) {
        this.elements.push(value);
    }

    length() {
        return this.elements.length;
    }

    toString() {
        return `[${this.elements.map(e => e === null ? 'space' : e.toString()).join(', ')}]`;
    }
}

// Built-in dictionary type
class QuasarDict {
    constructor(pairs = []) {
        this.map = new Map();
        for (const pair of pairs) {
            this.map.set(pair.key, pair.value);
        }
    }

    get(key) {
        if (!this.map.has(key)) {
            throw new Error(`Key '${key}' not found in dictionary`);
        }
        return this.map.get(key);
    }

    set(key, value) {
        this.map.set(key, value);
    }

    has(key) {
        return this.map.has(key);
    }

    keys() {
        return new QuasarList(Array.from(this.map.keys()));
    }

    values() {
        return new QuasarList(Array.from(this.map.values()));
    }

    size() {
        return this.map.size;
    }

    toString() {
        const pairs = Array.from(this.map.entries())
            .map(([k, v]) => `${k}: ${v === null ? 'space' : v.toString()}`);
        return `{${pairs.join(', ')}}`;
    }

    // Convert QuasarDict to plain JavaScript object
    toObject() {
        const obj = {};
        for (const [key, value] of this.map.entries()) {
            obj[key] = value;
        }
        return obj;
    }
}

// Set (Coleção única)
class QuasarSet {
    constructor(elements = []) {
        this.set = new Set();
        if (elements && elements.length > 0) {
            elements.forEach(element => this.set.add(element));
        }
    }

    add(element) {
        this.set.add(element);
        return this; // Para permitir chaining
    }

    remove(element) {
        return this.set.delete(element);
    }

    has(element) {
        return this.set.has(element);
    }

    clear() {
        this.set.clear();
    }

    size() {
        return this.set.size;
    }

    toList() {
        return new QuasarList(Array.from(this.set));
    }

    toArray() {
        return Array.from(this.set);
    }

    union(other) {
        if (!(other instanceof QuasarSet)) {
            throw new Error("Union requires another Set");
        }
        const result = new QuasarSet();
        this.set.forEach(item => result.add(item));
        other.set.forEach(item => result.add(item));
        return result;
    }

    intersection(other) {
        if (!(other instanceof QuasarSet)) {
            throw new Error("Intersection requires another Set");
        }
        const result = new QuasarSet();
        this.set.forEach(item => {
            if (other.has(item)) {
                result.add(item);
            }
        });
        return result;
    }

    difference(other) {
        if (!(other instanceof QuasarSet)) {
            throw new Error("Difference requires another Set");
        }
        const result = new QuasarSet();
        this.set.forEach(item => {
            if (!other.has(item)) {
                result.add(item);
            }
        });
        return result;
    }

    forEach(callback) {
        this.set.forEach(callback);
    }

    toString() {
        const items = Array.from(this.set).map(item => 
            item === null ? 'space' : 
            typeof item === 'string' ? `"${item}"` : 
            item.toString()
        );
        return `Set{${items.join(', ')}}`;
    }
}

// Exception classes
class ReturnException extends Error {
    constructor(value) {
        super();
        this.value = value;
    }
}

class BreakException extends Error {
    constructor() {
        super();
    }
}

class ContinueException extends Error {
    constructor() {
        super();
    }
}

class QuasarRuntimeError extends Error {
    constructor(message, token = null) {
        super(message);
        this.token = token;
    }
}

module.exports = {
    QuasarCallable,
    QuasarFunction,
    QuasarClass,
    QuasarInstance,
    QuasarModule,
    QuasarList,
    QuasarDict,
    QuasarSet,
    ReturnException,
    BreakException,
    ContinueException,
    QuasarRuntimeError
};
