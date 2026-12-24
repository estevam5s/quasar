/**
 * Quasar Functional Programming Module
 * Sistema completo de programação funcional (map, filter, reduce, pure functions, etc.)
 */

const { QuasarCallable } = require('../../runtime/runtime');

// === FUNÇÕES FUNCIONAIS BÁSICAS ===

class MapFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const [array, mapFn] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("map() requires an array as first argument");
        }
        
        if (typeof mapFn !== 'function' && !(mapFn instanceof QuasarCallable)) {
            throw new Error("map() requires a function as second argument");
        }
        
        return array.map((item, index) => {
            if (mapFn instanceof QuasarCallable) {
                return mapFn.call(interpreter, [item, index]);
            } else {
                return mapFn(item, index);
            }
        });
    }
    toString() { return "<native fn map>"; }
}

class FilterFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const [array, filterFn] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("filter() requires an array as first argument");
        }
        
        if (typeof filterFn !== 'function' && !(filterFn instanceof QuasarCallable)) {
            throw new Error("filter() requires a function as second argument");
        }
        
        return array.filter((item, index) => {
            if (filterFn instanceof QuasarCallable) {
                return filterFn.call(interpreter, [item, index]);
            } else {
                return filterFn(item, index);
            }
        });
    }
    toString() { return "<native fn filter>"; }
}

class ReduceFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const [array, reduceFn, initial] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("reduce() requires an array as first argument");
        }
        
        if (typeof reduceFn !== 'function' && !(reduceFn instanceof QuasarCallable)) {
            throw new Error("reduce() requires a function as second argument");
        }
        
        const hasInitial = args.length >= 3;
        
        return array.reduce((acc, item, index) => {
            if (reduceFn instanceof QuasarCallable) {
                return reduceFn.call(interpreter, [acc, item, index]);
            } else {
                return reduceFn(acc, item, index);
            }
        }, hasInitial ? initial : undefined);
    }
    toString() { return "<native fn reduce>"; }
}

class ForEachFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const [array, forEachFn] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("forEach() requires an array as first argument");
        }
        
        if (typeof forEachFn !== 'function' && !(forEachFn instanceof QuasarCallable)) {
            throw new Error("forEach() requires a function as second argument");
        }
        
        array.forEach((item, index) => {
            if (forEachFn instanceof QuasarCallable) {
                forEachFn.call(interpreter, [item, index]);
            } else {
                forEachFn(item, index);
            }
        });
        
        return null; // forEach doesn't return anything
    }
    toString() { return "<native fn forEach>"; }
}

// === FUNÇÕES DE ALTA ORDEM ===

class ComposeFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        if (args.length === 0) {
            throw new Error("compose() requires at least one function");
        }
        
        const functions = args.reverse();
        
        return new QuasarCallable(-1, (interpreter, composedArgs) => {
            return functions.reduce((result, fn, index) => {
                if (index === 0) {
                    // First function gets all arguments
                    if (fn instanceof QuasarCallable) {
                        return fn.call(interpreter, composedArgs);
                    } else {
                        return fn(...composedArgs);
                    }
                } else {
                    // Subsequent functions get the result of the previous
                    if (fn instanceof QuasarCallable) {
                        return fn.call(interpreter, [result]);
                    } else {
                        return fn(result);
                    }
                }
            }, null);
        });
    }
    toString() { return "<native fn compose>"; }
}

class PipeFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        if (args.length === 0) {
            throw new Error("pipe() requires at least one function");
        }
        
        const functions = args;
        
        return new QuasarCallable(-1, (interpreter, pipedArgs) => {
            return functions.reduce((result, fn, index) => {
                if (index === 0) {
                    // First function gets all arguments
                    if (fn instanceof QuasarCallable) {
                        return fn.call(interpreter, pipedArgs);
                    } else {
                        return fn(...pipedArgs);
                    }
                } else {
                    // Subsequent functions get the result of the previous
                    if (fn instanceof QuasarCallable) {
                        return fn.call(interpreter, [result]);
                    } else {
                        return fn(result);
                    }
                }
            }, null);
        });
    }
    toString() { return "<native fn pipe>"; }
}

class CurryFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const [fn] = args;
        
        if (typeof fn !== 'function' && !(fn instanceof QuasarCallable)) {
            throw new Error("curry() requires a function");
        }
        
        const expectedArity = fn instanceof QuasarCallable ? fn.arity() : fn.length;
        
        function curried(...args) {
            if (args.length >= expectedArity) {
                if (fn instanceof QuasarCallable) {
                    return fn.call(interpreter, args);
                } else {
                    return fn(...args);
                }
            } else {
                return function(...nextArgs) {
                    return curried(...args, ...nextArgs);
                };
            }
        }
        
        return curried;
    }
    toString() { return "<native fn curry>"; }
}

class PartialFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        if (args.length < 1) {
            throw new Error("partial() requires at least one argument (the function)");
        }
        
        const [fn, ...partialArgs] = args;
        
        if (typeof fn !== 'function' && !(fn instanceof QuasarCallable)) {
            throw new Error("partial() requires a function as first argument");
        }
        
        return new QuasarCallable(-1, (interpreter, remainingArgs) => {
            const allArgs = [...partialArgs, ...remainingArgs];
            if (fn instanceof QuasarCallable) {
                return fn.call(interpreter, allArgs);
            } else {
                return fn(...allArgs);
            }
        });
    }
    toString() { return "<native fn partial>"; }
}

// === FUNÇÕES DE ARRAY AVANÇADAS ===

class FlatMapFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const [array, mapFn] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("flatMap() requires an array as first argument");
        }
        
        return array.flatMap((item, index) => {
            if (mapFn instanceof QuasarCallable) {
                return mapFn.call(interpreter, [item, index]);
            } else {
                return mapFn(item, index);
            }
        });
    }
    toString() { return "<native fn flatMap>"; }
}

class FindFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const [array, findFn] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("find() requires an array as first argument");
        }
        
        return array.find((item, index) => {
            if (findFn instanceof QuasarCallable) {
                return findFn.call(interpreter, [item, index]);
            } else {
                return findFn(item, index);
            }
        });
    }
    toString() { return "<native fn find>"; }
}

class SomeFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const [array, testFn] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("some() requires an array as first argument");
        }
        
        return array.some((item, index) => {
            if (testFn instanceof QuasarCallable) {
                return testFn.call(interpreter, [item, index]);
            } else {
                return testFn(item, index);
            }
        });
    }
    toString() { return "<native fn some>"; }
}

class EveryFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const [array, testFn] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("every() requires an array as first argument");
        }
        
        return array.every((item, index) => {
            if (testFn instanceof QuasarCallable) {
                return testFn.call(interpreter, [item, index]);
            } else {
                return testFn(item, index);
            }
        });
    }
    toString() { return "<native fn every>"; }
}

// === FUNÇÕES DE UTILIDADE ===

class ZipFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        if (args.length === 0) {
            return [];
        }
        
        // Verify all arguments are arrays
        for (const arg of args) {
            if (!Array.isArray(arg)) {
                throw new Error("zip() requires all arguments to be arrays");
            }
        }
        
        const minLength = Math.min(...args.map(arr => arr.length));
        const result = [];
        
        for (let i = 0; i < minLength; i++) {
            result.push(args.map(arr => arr[i]));
        }
        
        return result;
    }
    toString() { return "<native fn zip>"; }
}

class UnzipFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const [array] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("unzip() requires an array");
        }
        
        if (array.length === 0) {
            return [];
        }
        
        const firstItem = array[0];
        if (!Array.isArray(firstItem)) {
            throw new Error("unzip() requires an array of arrays");
        }
        
        const result = [];
        const length = firstItem.length;
        
        for (let i = 0; i < length; i++) {
            result.push(array.map(subArray => subArray[i]));
        }
        
        return result;
    }
    toString() { return "<native fn unzip>"; }
}

class GroupByFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const [array, keyFn] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("groupBy() requires an array as first argument");
        }
        
        const groups = {};
        
        array.forEach((item, index) => {
            let key;
            if (keyFn instanceof QuasarCallable) {
                key = keyFn.call(interpreter, [item, index]);
            } else {
                key = keyFn(item, index);
            }
            
            if (!groups[key]) {
                groups[key] = [];
            }
            groups[key].push(item);
        });
        
        return groups;
    }
    toString() { return "<native fn groupBy>"; }
}

class UniqueFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const [array, keyFn] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("unique() requires an array as first argument");
        }
        
        if (!keyFn) {
            // Simple unique without key function
            return [...new Set(array)];
        }
        
        const seen = new Set();
        const result = [];
        
        array.forEach((item, index) => {
            let key;
            if (keyFn instanceof QuasarCallable) {
                key = keyFn.call(interpreter, [item, index]);
            } else {
                key = keyFn(item, index);
            }
            
            if (!seen.has(key)) {
                seen.add(key);
                result.push(item);
            }
        });
        
        return result;
    }
    toString() { return "<native fn unique>"; }
}

// === MONADAS E FUNCTORES ===

class Maybe {
    constructor(value) {
        this.value = value;
    }
    
    static of(value) {
        return new Maybe(value);
    }
    
    static nothing() {
        return new Maybe(null);
    }
    
    isNothing() {
        return this.value === null || this.value === undefined;
    }
    
    map(fn) {
        if (this.isNothing()) {
            return Maybe.nothing();
        }
        return Maybe.of(fn(this.value));
    }
    
    flatMap(fn) {
        if (this.isNothing()) {
            return Maybe.nothing();
        }
        return fn(this.value);
    }
    
    filter(predicate) {
        if (this.isNothing() || !predicate(this.value)) {
            return Maybe.nothing();
        }
        return this;
    }
    
    getOrElse(defaultValue) {
        return this.isNothing() ? defaultValue : this.value;
    }
}

class MaybeFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const [value] = args;
        return Maybe.of(value);
    }
    toString() { return "<native fn maybe>"; }
}

// === LAZY EVALUATION ===

class Lazy {
    constructor(computation) {
        this.computation = computation;
        this.evaluated = false;
        this.value = null;
    }
    
    force() {
        if (!this.evaluated) {
            this.value = this.computation();
            this.evaluated = true;
        }
        return this.value;
    }
    
    map(fn) {
        return new Lazy(() => fn(this.force()));
    }
    
    flatMap(fn) {
        return new Lazy(() => fn(this.force()).force());
    }
}

class LazyFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const [computation] = args;
        
        if (typeof computation !== 'function' && !(computation instanceof QuasarCallable)) {
            throw new Error("lazy() requires a function");
        }
        
        return new Lazy(() => {
            if (computation instanceof QuasarCallable) {
                return computation.call(interpreter, []);
            } else {
                return computation();
            }
        });
    }
    toString() { return "<native fn lazy>"; }
}

// === MEMOIZAÇÃO ===

class MemoizeFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const [fn] = args;
        
        if (typeof fn !== 'function' && !(fn instanceof QuasarCallable)) {
            throw new Error("memoize() requires a function");
        }
        
        const cache = new Map();
        
        return new QuasarCallable(-1, (interpreter, memoizedArgs) => {
            const key = JSON.stringify(memoizedArgs);
            
            if (cache.has(key)) {
                return cache.get(key);
            }
            
            let result;
            if (fn instanceof QuasarCallable) {
                result = fn.call(interpreter, memoizedArgs);
            } else {
                result = fn(...memoizedArgs);
            }
            
            cache.set(key, result);
            return result;
        });
    }
    toString() { return "<native fn memoize>"; }
}

// === RANGE E SEQUÊNCIAS ===

class RangeFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        let start, end, step;
        
        if (args.length === 1) {
            [end] = args;
            start = 0;
            step = 1;
        } else if (args.length === 2) {
            [start, end] = args;
            step = 1;
        } else if (args.length === 3) {
            [start, end, step] = args;
        } else {
            throw new Error("range() expects 1, 2, or 3 arguments");
        }
        
        if (step === 0) {
            throw new Error("range() step cannot be zero");
        }
        
        const result = [];
        
        if (step > 0) {
            for (let i = start; i < end; i += step) {
                result.push(i);
            }
        } else {
            for (let i = start; i > end; i += step) {
                result.push(i);
            }
        }
        
        return result;
    }
    toString() { return "<native fn range>"; }
}

module.exports = {
    name: 'functional',
    version: '1.0.0',
    description: 'Comprehensive functional programming library for Quasar',
    
    functions: {
        // Core functional operations
        'map': MapFunction,
        'filter': FilterFunction,
        'reduce': ReduceFunction,
        'forEach': ForEachFunction,
        
        // Higher-order functions
        'compose': ComposeFunction,
        'pipe': PipeFunction,
        'curry': CurryFunction,
        'partial': PartialFunction,
        
        // Advanced array operations
        'flatMap': FlatMapFunction,
        'find': FindFunction,
        'some': SomeFunction,
        'every': EveryFunction,
        
        // Utility functions
        'zip': ZipFunction,
        'unzip': UnzipFunction,
        'groupBy': GroupByFunction,
        'unique': UniqueFunction,
        'range': RangeFunction,
        
        // Monads and functors
        'maybe': MaybeFunction,
        
        // Lazy evaluation
        'lazy': LazyFunction,
        
        // Memoization
        'memoize': MemoizeFunction
    },
    
    classes: {
        Maybe,
        Lazy
    }
};