/**
 * Quasar Advanced Type System Module
 * Static typing, type checking, generics, and union types
 */

const { QuasarCallable } = require('../../runtime/runtime');

// Type definitions and constraints
class TypeDefinition {
    constructor(name, constraints = {}) {
        this.name = name;
        this.constraints = constraints;
        this.isGeneric = false;
        this.typeParameters = [];
    }

    validate(value) {
        // Basic type validation logic
        const actualType = typeof value;
        
        if (this.constraints.type && actualType !== this.constraints.type) {
            return false;
        }

        if (this.constraints.min !== undefined && value < this.constraints.min) {
            return false;
        }

        if (this.constraints.max !== undefined && value > this.constraints.max) {
            return false;
        }

        if (this.constraints.pattern && typeof value === 'string') {
            const regex = new RegExp(this.constraints.pattern);
            return regex.test(value);
        }

        return true;
    }
}

// Generic type system
class GenericType extends TypeDefinition {
    constructor(name, typeParameters) {
        super(name);
        this.isGeneric = true;
        this.typeParameters = Array.isArray(typeParameters) ? typeParameters : [];
        this.instantiations = new Map();
    }

    instantiate(typeArgs) {
        if (typeArgs.length !== this.typeParameters.length) {
            throw new Error(`Generic type ${this.name} expects ${this.typeParameters.length} type arguments, got ${typeArgs.length}`);
        }

        const key = typeArgs.join(',');
        
        if (!this.instantiations.has(key)) {
            const instance = new TypeDefinition(`${this.name}<${key}>`, {
                genericBase: this.name,
                typeArgs: typeArgs
            });
            this.instantiations.set(key, instance);
        }

        return this.instantiations.get(key);
    }
}

// Union type system
class UnionType extends TypeDefinition {
    constructor(name, types) {
        super(name);
        this.unionTypes = Array.isArray(types) ? types : [];
    }

    validate(value) {
        return this.unionTypes.some(type => {
            if (typeof type === 'string') {
                return typeof value === type;
            } else if (type instanceof TypeDefinition) {
                return type.validate(value);
            }
            return false;
        });
    }
}

// Type system manager
class TypeSystem {
    constructor() {
        this.types = new Map();
        this.strictMode = false;
        this.typeChecking = true;

        // Initialize built-in types
        this.initBuiltInTypes();
    }

    initBuiltInTypes() {
        this.defineType('string', { type: 'string' });
        this.defineType('number', { type: 'number' });
        this.defineType('integer', { type: 'number', integer: true });
        this.defineType('float', { type: 'number', integer: false });
        this.defineType('boolean', { type: 'boolean' });
        this.defineType('array', { type: 'object', array: true });
        this.defineType('object', { type: 'object' });
        this.defineType('function', { type: 'function' });
        this.defineType('null', { type: 'null' });
        this.defineType('undefined', { type: 'undefined' });
    }

    defineType(name, constraints) {
        const type = new TypeDefinition(name, constraints);
        this.types.set(name, type);
        return type;
    }

    defineGeneric(name, typeParameters) {
        const generic = new GenericType(name, typeParameters);
        this.types.set(name, generic);
        return generic;
    }

    defineUnion(name, types) {
        const union = new UnionType(name, types);
        this.types.set(name, union);
        return union;
    }

    getType(name) {
        return this.types.get(name);
    }

    checkType(value, expectedType) {
        if (!this.typeChecking) return true;

        const type = this.getType(expectedType);
        if (!type) {
            if (this.strictMode) {
                throw new Error(`Unknown type: ${expectedType}`);
            }
            return true;
        }

        return type.validate(value);
    }

    inferType(value) {
        const baseType = typeof value;
        
        if (baseType === 'number') {
            return Number.isInteger(value) ? 'integer' : 'float';
        } else if (baseType === 'object' && value !== null) {
            if (Array.isArray(value)) {
                // Try to infer homogeneous array type
                if (value.length > 0) {
                    const firstType = this.inferType(value[0]);
                    const isHomogeneous = value.every(item => this.inferType(item) === firstType);
                    return isHomogeneous ? `Array<${firstType}>` : 'Array<mixed>';
                }
                return 'Array<any>';
            }
            return 'object';
        }
        
        return baseType;
    }

    setStrictMode(enabled) {
        this.strictMode = enabled;
    }

    setTypeChecking(enabled) {
        this.typeChecking = enabled;
    }
}

const globalTypeSystem = new TypeSystem();

// Type definition function
class DefineTypeFunction extends QuasarCallable {
    arity() { return 2; }

    call(interpreter, args) {
        const [name, constraints] = args;
        
        if (typeof name !== 'string') {
            throw new Error("defineType() requires a string name");
        }
        
        const constraintsObj = constraints || {};
        const type = globalTypeSystem.defineType(name, constraintsObj);
        
        return {
            name: type.name,
            constraints: type.constraints,
            type: 'type_definition'
        };
    }

    toString() { return "<native fn defineType>"; }
}

// Generic type definition
class DefineGenericFunction extends QuasarCallable {
    arity() { return 2; }

    call(interpreter, args) {
        const [name, typeParameters] = args;
        
        if (typeof name !== 'string') {
            throw new Error("defineGeneric() requires a string name");
        }
        
        const params = Array.isArray(typeParameters) ? typeParameters : [];
        const generic = globalTypeSystem.defineGeneric(name, params);
        
        return {
            name: generic.name,
            typeParameters: generic.typeParameters,
            type: 'generic_type'
        };
    }

    toString() { return "<native fn defineGeneric>"; }
}

// Union type definition
class DefineUnionFunction extends QuasarCallable {
    arity() { return 2; }

    call(interpreter, args) {
        const [name, types] = args;
        
        if (typeof name !== 'string') {
            throw new Error("defineUnion() requires a string name");
        }
        
        const unionTypes = Array.isArray(types) ? types : [];
        const union = globalTypeSystem.defineUnion(name, unionTypes);
        
        return {
            name: union.name,
            unionTypes: union.unionTypes,
            type: 'union_type'
        };
    }

    toString() { return "<native fn defineUnion>"; }
}

// Type checking function
class CheckTypeFunction extends QuasarCallable {
    arity() { return 2; }

    call(interpreter, args) {
        const [value, expectedType] = args;
        
        if (typeof expectedType !== 'string') {
            throw new Error("checkType() requires a string type name");
        }
        
        return globalTypeSystem.checkType(value, expectedType);
    }

    toString() { return "<native fn checkType>"; }
}

// Type inference function
class InferTypeFunction extends QuasarCallable {
    arity() { return 1; }

    call(interpreter, args) {
        const [value] = args;
        return globalTypeSystem.inferType(value);
    }

    toString() { return "<native fn inferType>"; }
}

// Type assertion/casting
class AssertTypeFunction extends QuasarCallable {
    arity() { return 2; }

    call(interpreter, args) {
        const [value, expectedType] = args;
        
        if (typeof expectedType !== 'string') {
            throw new Error("assertType() requires a string type name");
        }
        
        const isValid = globalTypeSystem.checkType(value, expectedType);
        
        if (!isValid) {
            const actualType = globalTypeSystem.inferType(value);
            throw new Error(`Type assertion failed: expected ${expectedType}, got ${actualType}`);
        }
        
        return value;
    }

    toString() { return "<native fn assertType>"; }
}

// Safe type casting
class CastTypeFunction extends QuasarCallable {
    arity() { return 2; }

    call(interpreter, args) {
        const [value, targetType] = args;
        
        if (typeof targetType !== 'string') {
            throw new Error("castType() requires a string type name");
        }
        
        try {
            switch (targetType) {
                case 'string':
                    return String(value);
                case 'number':
                case 'float':
                    return Number(value);
                case 'integer':
                    return Math.floor(Number(value));
                case 'boolean':
                    return Boolean(value);
                case 'array':
                    return Array.isArray(value) ? value : [value];
                default:
                    return value;
            }
        } catch (error) {
            throw new Error(`Failed to cast to ${targetType}: ${error.message}`);
        }
    }

    toString() { return "<native fn castType>"; }
}

// Type system configuration
class SetStrictModeFunction extends QuasarCallable {
    arity() { return 1; }

    call(interpreter, args) {
        const [enabled] = args;
        globalTypeSystem.setStrictMode(Boolean(enabled));
        return Boolean(enabled);
    }

    toString() { return "<native fn setStrictMode>"; }
}

class SetTypeCheckingFunction extends QuasarCallable {
    arity() { return 1; }

    call(interpreter, args) {
        const [enabled] = args;
        globalTypeSystem.setTypeChecking(Boolean(enabled));
        return Boolean(enabled);
    }

    toString() { return "<native fn setTypeChecking>"; }
}

// List all defined types
class ListTypesFunction extends QuasarCallable {
    arity() { return 0; }

    call(interpreter, args) {
        const types = [];
        
        for (const [name, type] of globalTypeSystem.types) {
            types.push({
                name: type.name,
                isGeneric: type.isGeneric,
                constraints: type.constraints,
                typeParameters: type.typeParameters || null
            });
        }
        
        return types;
    }

    toString() { return "<native fn listTypes>"; }
}

// Nullable type helper
class NullableFunction extends QuasarCallable {
    arity() { return 1; }

    call(interpreter, args) {
        const [baseType] = args;
        
        if (typeof baseType !== 'string') {
            throw new Error("nullable() requires a string type name");
        }
        
        const nullableTypeName = `${baseType}?`;
        globalTypeSystem.defineUnion(nullableTypeName, [baseType, 'null']);
        
        return nullableTypeName;
    }

    toString() { return "<native fn nullable>"; }
}

module.exports = {
    name: 'types',
    functions: {
        // Type definitions
        'defineType': DefineTypeFunction,
        'defineGeneric': DefineGenericFunction,
        'defineUnion': DefineUnionFunction,
        
        // Type checking and inference
        'checkType': CheckTypeFunction,
        'inferType': InferTypeFunction,
        'assertType': AssertTypeFunction,
        'castType': CastTypeFunction,
        
        // Type system configuration
        'setStrictMode': SetStrictModeFunction,
        'setTypeChecking': SetTypeCheckingFunction,
        
        // Utilities
        'listTypes': ListTypesFunction,
        'nullable': NullableFunction
    },
    classes: {
        TypeDefinition,
        GenericType,
        UnionType,
        TypeSystem
    }
};