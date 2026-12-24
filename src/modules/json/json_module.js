/**
 * Quasar JSON Module
 * Biblioteca completa de parser e serializer JSON para a linguagem Quasar
 */

const { QuasarCallable } = require('../../runtime/runtime');

// === FUNÇÕES JSON ===
class JsonParseFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const jsonString = args[0];
        if (typeof jsonString !== 'string') throw new Error("jsonParse() requires a string");
        
        try {
            return JSON.parse(jsonString);
        } catch (error) {
            throw new Error(`JSON parse error: ${error.message}`);
        }
    }
    toString() { return "<native fn jsonParse>"; }
}

class JsonStringifyFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const obj = args[0];
        const indent = args[1] || null;
        
        try {
            return JSON.stringify(obj, null, indent);
        } catch (error) {
            throw new Error(`JSON stringify error: ${error.message}`);
        }
    }
    toString() { return "<native fn jsonStringify>"; }
}

class JsonValidateFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const jsonString = args[0];
        if (typeof jsonString !== 'string') return false;
        
        try {
            JSON.parse(jsonString);
            return true;
        } catch (error) {
            return false;
        }
    }
    toString() { return "<native fn jsonValidate>"; }
}

class JsonQueryFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const obj = args[0];
        const path = args[1];
        
        if (typeof path !== 'string') throw new Error("jsonQuery() requires path as string");
        
        const pathParts = path.split('.').filter(part => part.length > 0);
        let current = obj;
        
        for (const part of pathParts) {
            if (current === null || current === undefined) return null;
            
            // Handle array indices
            if (/^\d+$/.test(part)) {
                const index = parseInt(part);
                if (Array.isArray(current) && index < current.length) {
                    current = current[index];
                } else {
                    return null;
                }
            } else {
                if (typeof current === 'object' && current.hasOwnProperty(part)) {
                    current = current[part];
                } else {
                    return null;
                }
            }
        }
        
        return current;
    }
    toString() { return "<native fn jsonQuery>"; }
}

class JsonMergeFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const obj1 = args[0];
        const obj2 = args[1];
        
        if (typeof obj1 !== 'object' || typeof obj2 !== 'object') {
            throw new Error("jsonMerge() requires objects");
        }
        
        return this.deepMerge(obj1, obj2);
    }
    
    deepMerge(obj1, obj2) {
        const result = { ...obj1 };
        
        for (const key in obj2) {
            if (obj2.hasOwnProperty(key)) {
                if (typeof obj2[key] === 'object' && obj2[key] !== null && 
                    typeof result[key] === 'object' && result[key] !== null &&
                    !Array.isArray(obj2[key]) && !Array.isArray(result[key])) {
                    result[key] = this.deepMerge(result[key], obj2[key]);
                } else {
                    result[key] = obj2[key];
                }
            }
        }
        
        return result;
    }
    
    toString() { return "<native fn jsonMerge>"; }
}

module.exports = {
    name: 'json',
    version: '1.0.0',
    description: 'JSON parser and serializer library for Quasar',
    
    functions: {
        'jsonParse': JsonParseFunction,
        'jsonStringify': JsonStringifyFunction,
        'jsonValidate': JsonValidateFunction,
        'jsonQuery': JsonQueryFunction,
        'jsonMerge': JsonMergeFunction
    }
};