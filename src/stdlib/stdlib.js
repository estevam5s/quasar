/**
 * Quasar Language Standard Library
 * Built-in functions and utilities
 */

const { QuasarCallable, QuasarList, QuasarDict } = require('../runtime/runtime');

// Built-in functions
class LengthFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const obj = args[0];
        if (obj instanceof QuasarList) {
            return obj.length();
        }
        if (obj instanceof QuasarDict) {
            return obj.size();
        }
        if (typeof obj === 'string') {
            return obj.length;
        }
        throw new Error("Object does not support length operation");
    }
    
    toString() { return "<native fn length>"; }
}

class TypeFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (value === null) return 'space';
        if (value instanceof QuasarList) return 'list';
        if (value instanceof QuasarDict) return 'dict';
        if (typeof value === 'boolean') return value ? 'energy' : 'matter';
        return typeof value;
    }
    
    toString() { return "<native fn type>"; }
}

class RangeFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const limit = args[0];
        if (typeof limit !== 'number') {
            throw new Error("Range argument must be a number");
        }
        
        const elements = [];
        for (let i = 0; i < limit; i++) {
            elements.push(i);
        }
        
        return new QuasarList(elements);
    }
    
    toString() { return "<native fn range>"; }
}

class InputFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        // Simplified input - in real implementation would use readline
        return "user_input_placeholder";
    }
    
    toString() { return "<native fn input>"; }
}

class StrFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (value === null) return 'space';
        if (value === true) return 'energy';
        if (value === false) return 'matter';
        return value.toString();
    }
    
    toString() { return "<native fn str>"; }
}

class IntFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value === 'number') return Math.floor(value);
        if (typeof value === 'string') {
            const num = parseInt(value);
            if (isNaN(num)) throw new Error("Invalid number format");
            return num;
        }
        throw new Error("Cannot convert to int");
    }
    
    toString() { return "<native fn int>"; }
}

class FloatFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value === 'number') return value;
        if (typeof value === 'string') {
            const num = parseFloat(value);
            if (isNaN(num)) throw new Error("Invalid number format");
            return num;
        }
        throw new Error("Cannot convert to float");
    }
    
    toString() { return "<native fn float>"; }
}

// Math functions
class AbsFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'number') throw new Error("Abs requires a number");
        return Math.abs(value);
    }
    
    toString() { return "<native fn abs>"; }
}

class MaxFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const a = args[0], b = args[1];
        if (typeof a !== 'number' || typeof b !== 'number') {
            throw new Error("Max requires numbers");
        }
        return Math.max(a, b);
    }
    
    toString() { return "<native fn max>"; }
}

class MinFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const a = args[0], b = args[1];
        if (typeof a !== 'number' || typeof b !== 'number') {
            throw new Error("Min requires numbers");
        }
        return Math.min(a, b);
    }
    
    toString() { return "<native fn min>"; }
}

// Export all standard library functions
const stdlib = new Map([
    ['length', new LengthFunction()],
    ['type', new TypeFunction()],
    ['range', new RangeFunction()],
    ['input', new InputFunction()],
    ['str', new StrFunction()],
    ['int', new IntFunction()],
    ['float', new FloatFunction()],
    ['abs', new AbsFunction()],
    ['max', new MaxFunction()],
    ['min', new MinFunction()]
]);

module.exports = stdlib;
