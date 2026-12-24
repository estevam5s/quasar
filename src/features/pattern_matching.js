/**
 * Quasar Pattern Matching System
 * Sistema de pattern matching similar ao Rust, ML e Scala
 */

const { QuasarRuntimeError } = require('../runtime/runtime');

// Tipos de patterns
class Pattern {
    constructor(type) {
        this.type = type;
    }
    
    matches(value) {
        throw new Error('Pattern.matches() must be implemented by subclass');
    }
    
    extract(value) {
        return {};
    }
}

// Pattern literal (valores exatos)
class LiteralPattern extends Pattern {
    constructor(literal) {
        super('literal');
        this.literal = literal;
    }
    
    matches(value) {
        return value === this.literal;
    }
}

// Pattern wildcard (_ em Rust)
class WildcardPattern extends Pattern {
    constructor() {
        super('wildcard');
    }
    
    matches(value) {
        return true; // Sempre corresponde
    }
}

// Pattern de variável (captura o valor)
class VariablePattern extends Pattern {
    constructor(name) {
        super('variable');
        this.name = name;
    }
    
    matches(value) {
        return true; // Sempre corresponde e captura
    }
    
    extract(value) {
        return { [this.name]: value };
    }
}

// Pattern de array/lista
class ArrayPattern extends Pattern {
    constructor(patterns, hasRest = false) {
        super('array');
        this.patterns = patterns;
        this.hasRest = hasRest;
    }
    
    matches(value) {
        if (!Array.isArray(value)) {
            return false;
        }
        
        if (this.hasRest) {
            return value.length >= this.patterns.length - 1;
        } else {
            return value.length === this.patterns.length;
        }
    }
    
    extract(value) {
        const bindings = {};
        
        for (let i = 0; i < this.patterns.length; i++) {
            if (this.patterns[i].type === 'rest') {
                // Rest pattern captura elementos restantes
                bindings[this.patterns[i].name] = value.slice(i);
                break;
            } else {
                const subBindings = this.patterns[i].extract(value[i]);
                Object.assign(bindings, subBindings);
            }
        }
        
        return bindings;
    }
}

// Pattern de objeto/record
class ObjectPattern extends Pattern {
    constructor(patterns) {
        super('object');
        this.patterns = patterns; // { key: pattern, ... }
    }
    
    matches(value) {
        if (typeof value !== 'object' || value === null) {
            return false;
        }
        
        for (const key in this.patterns) {
            if (!(key in value)) {
                return false;
            }
            
            if (!this.patterns[key].matches(value[key])) {
                return false;
            }
        }
        
        return true;
    }
    
    extract(value) {
        const bindings = {};
        
        for (const key in this.patterns) {
            const subBindings = this.patterns[key].extract(value[key]);
            Object.assign(bindings, subBindings);
        }
        
        return bindings;
    }
}

// Pattern condicional (guard)
class GuardPattern extends Pattern {
    constructor(pattern, condition) {
        super('guard');
        this.pattern = pattern;
        this.condition = condition; // Função que retorna boolean
    }
    
    matches(value) {
        return this.pattern.matches(value) && this.condition(value);
    }
    
    extract(value) {
        return this.pattern.extract(value);
    }
}

// Pattern de range (ex: 1..10)
class RangePattern extends Pattern {
    constructor(start, end, inclusive = true) {
        super('range');
        this.start = start;
        this.end = end;
        this.inclusive = inclusive;
    }
    
    matches(value) {
        if (typeof value !== 'number') {
            return false;
        }
        
        return this.inclusive 
            ? value >= this.start && value <= this.end
            : value >= this.start && value < this.end;
    }
}

// Pattern de tipo
class TypePattern extends Pattern {
    constructor(type) {
        super('type');
        this.expectedType = type;
    }
    
    matches(value) {
        if (typeof this.expectedType === 'string') {
            return typeof value === this.expectedType;
        }
        
        if (typeof this.expectedType === 'function') {
            return value instanceof this.expectedType;
        }
        
        return false;
    }
}

// Pattern de OR (alternativas)
class OrPattern extends Pattern {
    constructor(patterns) {
        super('or');
        this.patterns = patterns;
    }
    
    matches(value) {
        return this.patterns.some(pattern => pattern.matches(value));
    }
    
    extract(value) {
        for (const pattern of this.patterns) {
            if (pattern.matches(value)) {
                return pattern.extract(value);
            }
        }
        return {};
    }
}

// Pattern REST (para arrays)
class RestPattern extends Pattern {
    constructor(name) {
        super('rest');
        this.name = name;
    }
    
    matches(value) {
        return Array.isArray(value);
    }
    
    extract(value) {
        return { [this.name]: value };
    }
}

// Engine de Pattern Matching
class PatternMatcher {
    constructor() {
        this.patterns = [];
    }
    
    // Adicionar um case
    case(pattern, handler) {
        this.patterns.push({ pattern, handler });
        return this;
    }
    
    // Executar o matching
    match(value) {
        for (const { pattern, handler } of this.patterns) {
            if (pattern.matches(value)) {
                const bindings = pattern.extract(value);
                
                // Executar handler com bindings
                if (typeof handler === 'function') {
                    return handler(bindings, value);
                } else {
                    return handler;
                }
            }
        }
        
        throw new QuasarRuntimeError('No matching pattern found');
    }
    
    // Verificar se há match (sem executar)
    hasMatch(value) {
        return this.patterns.some(({ pattern }) => pattern.matches(value));
    }
}

// Builder para construir patterns mais facilmente
class PatternBuilder {
    static literal(value) {
        return new LiteralPattern(value);
    }
    
    static wildcard() {
        return new WildcardPattern();
    }
    
    static variable(name) {
        return new VariablePattern(name);
    }
    
    static array(...patterns) {
        return new ArrayPattern(patterns);
    }
    
    static object(patterns) {
        return new ObjectPattern(patterns);
    }
    
    static range(start, end, inclusive = true) {
        return new RangePattern(start, end, inclusive);
    }
    
    static type(type) {
        return new TypePattern(type);
    }
    
    static or(...patterns) {
        return new OrPattern(patterns);
    }
    
    static rest(name) {
        return new RestPattern(name);
    }
    
    static guard(pattern, condition) {
        return new GuardPattern(pattern, condition);
    }
}

// Implementação de um enum/union type para Quasar
class UnionType {
    constructor(name, variants = {}) {
        this.name = name;
        this.variants = variants;
    }
    
    // Criar uma instância de uma variante
    create(variant, data = null) {
        if (!(variant in this.variants)) {
            throw new QuasarRuntimeError(`Unknown variant '${variant}' for union type '${this.name}'`);
        }
        
        return {
            __type: this.name,
            __variant: variant,
            __data: data
        };
    }
    
    // Pattern para match em union types
    variant(name, dataPattern = null) {
        return new class extends Pattern {
            constructor() {
                super('union_variant');
                this.variantName = name;
                this.dataPattern = dataPattern;
            }
            
            matches(value) {
                return value && 
                       value.__type === this.parent.name && 
                       value.__variant === this.variantName &&
                       (this.dataPattern === null || this.dataPattern.matches(value.__data));
            }
            
            extract(value) {
                if (this.dataPattern) {
                    return this.dataPattern.extract(value.__data);
                }
                return {};
            }
        };
    }
}

// Módulo para Quasar
class PatternMatchingModule {
    static getFunctions() {
        return {
            // Criar matcher
            match: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 1) {
                        throw new QuasarRuntimeError('match() expects exactly 1 argument');
                    }
                    
                    return {
                        value: args[0],
                        matcher: new PatternMatcher(),
                        
                        case: function(pattern, handler) {
                            this.matcher.case(pattern, handler);
                            return this;
                        },
                        
                        execute: function() {
                            return this.matcher.match(this.value);
                        }
                    };
                }
            },
            
            // Patterns básicos
            _: {
                type: 'pattern',
                value: PatternBuilder.wildcard()
            },
            
            // Builders de patterns
            pattern: {
                type: 'object',
                value: {
                    literal: {
                        type: 'function',
                        call: (interpreter, args) => {
                            if (args.length !== 1) {
                                throw new QuasarRuntimeError('pattern.literal() expects exactly 1 argument');
                            }
                            return PatternBuilder.literal(args[0]);
                        }
                    },
                    
                    variable: {
                        type: 'function',
                        call: (interpreter, args) => {
                            if (args.length !== 1) {
                                throw new QuasarRuntimeError('pattern.variable() expects exactly 1 argument');
                            }
                            return PatternBuilder.variable(args[0]);
                        }
                    },
                    
                    array: {
                        type: 'function',
                        call: (interpreter, args) => {
                            return PatternBuilder.array(...args);
                        }
                    },
                    
                    object: {
                        type: 'function',
                        call: (interpreter, args) => {
                            if (args.length !== 1 || typeof args[0] !== 'object') {
                                throw new QuasarRuntimeError('pattern.object() expects exactly 1 object argument');
                            }
                            return PatternBuilder.object(args[0]);
                        }
                    },
                    
                    range: {
                        type: 'function',
                        call: (interpreter, args) => {
                            if (args.length < 2 || args.length > 3) {
                                throw new QuasarRuntimeError('pattern.range() expects 2 or 3 arguments');
                            }
                            return PatternBuilder.range(args[0], args[1], args[2] !== false);
                        }
                    },
                    
                    type: {
                        type: 'function',
                        call: (interpreter, args) => {
                            if (args.length !== 1) {
                                throw new QuasarRuntimeError('pattern.type() expects exactly 1 argument');
                            }
                            return PatternBuilder.type(args[0]);
                        }
                    },
                    
                    or: {
                        type: 'function',
                        call: (interpreter, args) => {
                            if (args.length < 2) {
                                throw new QuasarRuntimeError('pattern.or() expects at least 2 arguments');
                            }
                            return PatternBuilder.or(...args);
                        }
                    },
                    
                    rest: {
                        type: 'function',
                        call: (interpreter, args) => {
                            if (args.length !== 1) {
                                throw new QuasarRuntimeError('pattern.rest() expects exactly 1 argument');
                            }
                            return PatternBuilder.rest(args[0]);
                        }
                    },
                    
                    guard: {
                        type: 'function',
                        call: (interpreter, args) => {
                            if (args.length !== 2) {
                                throw new QuasarRuntimeError('pattern.guard() expects exactly 2 arguments');
                            }
                            return PatternBuilder.guard(args[0], args[1]);
                        }
                    }
                }
            },
            
            // Union types
            union_type: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length < 1 || args.length > 2) {
                        throw new QuasarRuntimeError('union_type() expects 1 or 2 arguments');
                    }
                    
                    const name = args[0];
                    const variants = args[1] || {};
                    
                    return new UnionType(name, variants);
                }
            }
        };
    }
}

module.exports = {
    Pattern,
    LiteralPattern,
    WildcardPattern,
    VariablePattern,
    ArrayPattern,
    ObjectPattern,
    GuardPattern,
    RangePattern,
    TypePattern,
    OrPattern,
    RestPattern,
    PatternMatcher,
    PatternBuilder,
    UnionType,
    PatternMatchingModule
};