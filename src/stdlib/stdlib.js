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

class SqrtFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'number') throw new Error("Sqrt requires a number");
        return Math.sqrt(value);
    }
    
    toString() { return "<native fn sqrt>"; }
}

// String functions
class UpperFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'string') throw new Error("Upper requires a string");
        return value.toUpperCase();
    }
    
    toString() { return "<native fn upper>"; }
}

class LowerFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'string') throw new Error("Lower requires a string");
        return value.toLowerCase();
    }
    
    toString() { return "<native fn lower>"; }
}

class SplitFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const str = args[0];
        const delimiter = args[1];
        if (typeof str !== 'string') throw new Error("Split requires a string");
        if (typeof delimiter !== 'string') throw new Error("Split delimiter must be a string");
        
        const parts = str.split(delimiter);
        return new QuasarList(parts);
    }
    
    toString() { return "<native fn split>"; }
}

class JoinFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const list = args[0];
        const separator = args[1];
        if (!(list instanceof QuasarList)) throw new Error("Join requires a list");
        if (typeof separator !== 'string') throw new Error("Join separator must be a string");
        
        return list.elements.join(separator);
    }
    
    toString() { return "<native fn join>"; }
}

// List functions
class PushFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const list = args[0];
        const element = args[1];
        if (!(list instanceof QuasarList)) throw new Error("Push requires a list");
        
        list.elements.push(element);
        return list;
    }
    
    toString() { return "<native fn push>"; }
}

class PopFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const list = args[0];
        if (!(list instanceof QuasarList)) throw new Error("Pop requires a list");
        if (list.elements.length === 0) throw new Error("Cannot pop from empty list");
        
        return list.elements.pop();
    }
    
    toString() { return "<native fn pop>"; }
}

class SortFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const list = args[0];
        if (!(list instanceof QuasarList)) throw new Error("Sort requires a list");
        
        const sorted = [...list.elements].sort((a, b) => {
            if (typeof a === 'number' && typeof b === 'number') return a - b;
            return String(a).localeCompare(String(b));
        });
        
        return new QuasarList(sorted);
    }
    
    toString() { return "<native fn sort>"; }
}

class ReverseFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const list = args[0];
        if (!(list instanceof QuasarList)) throw new Error("Reverse requires a list");
        
        const reversed = [...list.elements].reverse();
        return new QuasarList(reversed);
    }
    
    toString() { return "<native fn reverse>"; }
}

// Date and time functions
class NowFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return Date.now();
    }
    
    toString() { return "<native fn now>"; }
}

class DateFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    }
    
    toString() { return "<native fn date>"; }
}

class TimeFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return new Date().toTimeString().split(' ')[0]; // HH:MM:SS format
    }
    
    toString() { return "<native fn time>"; }
}

// Random functions
class RandomFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return Math.random();
    }
    
    toString() { return "<native fn random>"; }
}

class RandomIntFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const min = args[0];
        const max = args[1];
        if (typeof min !== 'number' || typeof max !== 'number') {
            throw new Error("RandomInt requires two numbers");
        }
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    toString() { return "<native fn random_int>"; }
}

// Export all standard library functions
const stdlib = new Map([
    // Basic functions
    ['length', new LengthFunction()],
    ['type', new TypeFunction()],
    ['range', new RangeFunction()],
    ['input', new InputFunction()],
    ['str', new StrFunction()],
    ['int', new IntFunction()],
    ['float', new FloatFunction()],
    
    // Math functions
    ['abs', new AbsFunction()],
    ['max', new MaxFunction()],
    ['min', new MinFunction()],
    ['sqrt', new SqrtFunction()],
    
    // String functions
    ['upper', new UpperFunction()],
    ['lower', new LowerFunction()],
    ['split', new SplitFunction()],
    ['join', new JoinFunction()],
    
    // List functions
    ['push', new PushFunction()],
    ['pop', new PopFunction()],
    ['sort', new SortFunction()],
    ['reverse', new ReverseFunction()],
    
    // Date and time functions
    ['now', new NowFunction()],
    ['date', new DateFunction()],
    ['time', new TimeFunction()],
    
    // Random functions
    ['random', new RandomFunction()],
    ['random_int', new RandomIntFunction()]
]);

module.exports = stdlib;
