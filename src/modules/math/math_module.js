/**
 * Quasar Math Module
 * Biblioteca matemática completa para a linguagem Quasar
 */

const { QuasarCallable } = require('../../runtime/runtime');

// === FUNÇÕES TRIGONOMÉTRICAS ===
class SinFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("sin() requires a number");
        return Math.sin(x);
    }
    toString() { return "<native fn sin>"; }
}

class CosFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("cos() requires a number");
        return Math.cos(x);
    }
    toString() { return "<native fn cos>"; }
}

class TanFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("tan() requires a number");
        return Math.tan(x);
    }
    toString() { return "<native fn tan>"; }
}

class AsinFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("asin() requires a number");
        return Math.asin(x);
    }
    toString() { return "<native fn asin>"; }
}

class AcosFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("acos() requires a number");
        return Math.acos(x);
    }
    toString() { return "<native fn acos>"; }
}

class AtanFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("atan() requires a number");
        return Math.atan(x);
    }
    toString() { return "<native fn atan>"; }
}

class Atan2Function extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const y = args[0];
        const x = args[1];
        if (typeof y !== 'number' || typeof x !== 'number') throw new Error("atan2() requires numbers");
        return Math.atan2(y, x);
    }
    toString() { return "<native fn atan2>"; }
}

// === FUNÇÕES LOGARÍTMICAS E EXPONENCIAIS ===
class LogFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("log() requires a number");
        return Math.log(x);
    }
    toString() { return "<native fn log>"; }
}

class Log10Function extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("log10() requires a number");
        return Math.log10(x);
    }
    toString() { return "<native fn log10>"; }
}

class Log2Function extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("log2() requires a number");
        return Math.log2(x);
    }
    toString() { return "<native fn log2>"; }
}

class ExpFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("exp() requires a number");
        return Math.exp(x);
    }
    toString() { return "<native fn exp>"; }
}

class PowFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const base = args[0];
        const exponent = args[1];
        if (typeof base !== 'number' || typeof exponent !== 'number') {
            throw new Error("pow() requires numbers");
        }
        return Math.pow(base, exponent);
    }
    toString() { return "<native fn pow>"; }
}

// === FUNÇÕES DE ARREDONDAMENTO ===
class FloorFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("floor() requires a number");
        return Math.floor(x);
    }
    toString() { return "<native fn floor>"; }
}

class CeilFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("ceil() requires a number");
        return Math.ceil(x);
    }
    toString() { return "<native fn ceil>"; }
}

class RoundFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("round() requires a number");
        return Math.round(x);
    }
    toString() { return "<native fn round>"; }
}

class TruncFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const x = args[0];
        if (typeof x !== 'number') throw new Error("trunc() requires a number");
        return Math.trunc(x);
    }
    toString() { return "<native fn trunc>"; }
}

// === FUNÇÕES ESTATÍSTICAS ===
class SumFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const arr = args[0];
        if (!Array.isArray(arr)) throw new Error("sum() requires an array");
        return arr.reduce((acc, val) => {
            if (typeof val !== 'number') throw new Error("sum() requires array of numbers");
            return acc + val;
        }, 0);
    }
    toString() { return "<native fn sum>"; }
}

class MeanFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const arr = args[0];
        if (!Array.isArray(arr) || arr.length === 0) {
            throw new Error("mean() requires non-empty array");
        }
        const sum = arr.reduce((acc, val) => {
            if (typeof val !== 'number') throw new Error("mean() requires array of numbers");
            return acc + val;
        }, 0);
        return sum / arr.length;
    }
    toString() { return "<native fn mean>"; }
}

class MedianFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const arr = args[0];
        if (!Array.isArray(arr) || arr.length === 0) {
            throw new Error("median() requires non-empty array");
        }
        const sorted = [...arr].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        return sorted.length % 2 === 0 
            ? (sorted[mid - 1] + sorted[mid]) / 2 
            : sorted[mid];
    }
    toString() { return "<native fn median>"; }
}

class StddevFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const arr = args[0];
        if (!Array.isArray(arr) || arr.length === 0) {
            throw new Error("stddev() requires non-empty array");
        }
        const mean = arr.reduce((acc, val) => acc + val, 0) / arr.length;
        const variance = arr.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / arr.length;
        return Math.sqrt(variance);
    }
    toString() { return "<native fn stddev>"; }
}

// === FUNÇÕES DE COMBINATÓRIA ===
class FactorialFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const n = args[0];
        if (typeof n !== 'number' || n < 0 || !Number.isInteger(n)) {
            throw new Error("factorial() requires non-negative integer");
        }
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    toString() { return "<native fn factorial>"; }
}

class PermutationFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const n = args[0];
        const r = args[1];
        if (typeof n !== 'number' || typeof r !== 'number' || !Number.isInteger(n) || !Number.isInteger(r)) {
            throw new Error("permutation() requires integers");
        }
        if (r > n || r < 0) throw new Error("Invalid permutation parameters");
        
        let result = 1;
        for (let i = n; i > n - r; i--) {
            result *= i;
        }
        return result;
    }
    toString() { return "<native fn permutation>"; }
}

class CombinationFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const n = args[0];
        const r = args[1];
        if (typeof n !== 'number' || typeof r !== 'number' || !Number.isInteger(n) || !Number.isInteger(r)) {
            throw new Error("combination() requires integers");
        }
        if (r > n || r < 0) throw new Error("Invalid combination parameters");
        
        const factorialN = this.factorial(n);
        const factorialR = this.factorial(r);
        const factorialNR = this.factorial(n - r);
        
        return factorialN / (factorialR * factorialNR);
    }
    
    factorial(n) {
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    
    toString() { return "<native fn combination>"; }
}

// === FUNÇÕES DE GEOMETRIA ===
class DistanceFunction extends QuasarCallable {
    arity() { return 4; }
    call(interpreter, args) {
        const [x1, y1, x2, y2] = args;
        if (args.some(arg => typeof arg !== 'number')) {
            throw new Error("distance() requires numbers");
        }
        return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    }
    toString() { return "<native fn distance>"; }
}

class RadiansFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const degrees = args[0];
        if (typeof degrees !== 'number') throw new Error("radians() requires a number");
        return degrees * (Math.PI / 180);
    }
    toString() { return "<native fn radians>"; }
}

class DegreesFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const radians = args[0];
        if (typeof radians !== 'number') throw new Error("degrees() requires a number");
        return radians * (180 / Math.PI);
    }
    toString() { return "<native fn degrees>"; }
}

// === FUNÇÕES ESPECIAIS ===
class GcdFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        let [a, b] = args;
        if (typeof a !== 'number' || typeof b !== 'number') {
            throw new Error("gcd() requires numbers");
        }
        a = Math.abs(a);
        b = Math.abs(b);
        while (b !== 0) {
            [a, b] = [b, a % b];
        }
        return a;
    }
    toString() { return "<native fn gcd>"; }
}

class LcmFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const [a, b] = args;
        if (typeof a !== 'number' || typeof b !== 'number') {
            throw new Error("lcm() requires numbers");
        }
        const gcd = this.gcd(Math.abs(a), Math.abs(b));
        return Math.abs(a * b) / gcd;
    }
    
    gcd(a, b) {
        while (b !== 0) {
            [a, b] = [b, a % b];
        }
        return a;
    }
    
    toString() { return "<native fn lcm>"; }
}

// === CONSTANTES MATEMÁTICAS ===
const MATH_CONSTANTS = {
    PI: Math.PI,
    E: Math.E,
    LN2: Math.LN2,
    LN10: Math.LN10,
    LOG2E: Math.LOG2E,
    LOG10E: Math.LOG10E,
    SQRT1_2: Math.SQRT1_2,
    SQRT2: Math.SQRT2,
    PHI: (1 + Math.sqrt(5)) / 2, // Golden ratio
    TAU: 2 * Math.PI
};

// === EXPORTAÇÃO DO MÓDULO ===
module.exports = {
    name: 'math',
    version: '1.0.0',
    description: 'Complete mathematical library for Quasar',
    
    functions: {
        // Trigonométricas
        'sin': SinFunction,
        'cos': CosFunction,
        'tan': TanFunction,
        'asin': AsinFunction,
        'acos': AcosFunction,
        'atan': AtanFunction,
        'atan2': Atan2Function,
        
        // Logarítmicas/Exponenciais
        'log': LogFunction,
        'log10': Log10Function,
        'log2': Log2Function,
        'exp': ExpFunction,
        'pow': PowFunction,
        
        // Arredondamento
        'floor': FloorFunction,
        'ceil': CeilFunction,
        'round': RoundFunction,
        'trunc': TruncFunction,
        
        // Estatísticas
        'sum': SumFunction,
        'mean': MeanFunction,
        'median': MedianFunction,
        'stddev': StddevFunction,
        
        // Combinatória
        'factorial': FactorialFunction,
        'permutation': PermutationFunction,
        'combination': CombinationFunction,
        
        // Geometria
        'distance': DistanceFunction,
        'radians': RadiansFunction,
        'degrees': DegreesFunction,
        
        // Especiais
        'gcd': GcdFunction,
        'lcm': LcmFunction
    },
    
    constants: MATH_CONSTANTS
};