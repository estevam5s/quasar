/**
 * Quasar Reactive Programming Module
 * Sistema completo de programação reativa e orientada a eventos
 */

const { QuasarCallable } = require('../../runtime/runtime');
const EventEmitter = require('events');

// === OBSERVABLE PATTERN ===

class QuasarObservable extends EventEmitter {
    constructor() {
        super();
        this.observers = new Set();
        this.value = undefined;
        this.hasValue = false;
    }

    // Emitir novo valor
    emit(value) {
        this.value = value;
        this.hasValue = true;
        
        this.observers.forEach(observer => {
            try {
                observer.next(value);
            } catch (error) {
                observer.error(error);
            }
        });
        
        super.emit('value', value);
    }

    // Subscrever observador
    subscribe(observer) {
        if (typeof observer === 'function') {
            observer = { next: observer };
        }
        
        this.observers.add(observer);
        
        // Se já tem valor, emitir imediatamente
        if (this.hasValue && observer.next) {
            observer.next(this.value);
        }
        
        // Retornar função de unsubscribe
        return () => {
            this.observers.delete(observer);
        };
    }

    // Operadores de transformação
    map(mapFn) {
        const mapped = new QuasarObservable();
        
        this.subscribe({
            next: value => mapped.emit(mapFn(value)),
            error: error => mapped.error(error)
        });
        
        return mapped;
    }

    filter(filterFn) {
        const filtered = new QuasarObservable();
        
        this.subscribe({
            next: value => {
                if (filterFn(value)) {
                    filtered.emit(value);
                }
            },
            error: error => filtered.error(error)
        });
        
        return filtered;
    }

    reduce(reduceFn, initial) {
        const reduced = new QuasarObservable();
        let accumulator = initial;
        
        this.subscribe({
            next: value => {
                accumulator = reduceFn(accumulator, value);
                reduced.emit(accumulator);
            },
            error: error => reduced.error(error)
        });
        
        return reduced;
    }

    // Combinar observables
    merge(other) {
        const merged = new QuasarObservable();
        
        this.subscribe(value => merged.emit(value));
        other.subscribe(value => merged.emit(value));
        
        return merged;
    }

    // Throttle/Debounce
    throttle(ms) {
        const throttled = new QuasarObservable();
        let lastEmit = 0;
        
        this.subscribe({
            next: value => {
                const now = Date.now();
                if (now - lastEmit >= ms) {
                    lastEmit = now;
                    throttled.emit(value);
                }
            },
            error: error => throttled.error(error)
        });
        
        return throttled;
    }

    debounce(ms) {
        const debounced = new QuasarObservable();
        let timeoutId;
        
        this.subscribe({
            next: value => {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    debounced.emit(value);
                }, ms);
            },
            error: error => debounced.error(error)
        });
        
        return debounced;
    }

    error(error) {
        this.observers.forEach(observer => {
            if (observer.error) {
                observer.error(error);
            }
        });
        super.emit('error', error);
    }

    complete() {
        this.observers.forEach(observer => {
            if (observer.complete) {
                observer.complete();
            }
        });
        super.emit('complete');
    }
}

// === SUBJECT (OBSERVABLE + OBSERVER) ===

class QuasarSubject extends QuasarObservable {
    constructor() {
        super();
    }

    next(value) {
        this.emit(value);
    }
}

// === BEHAVIOR SUBJECT (COM VALOR INICIAL) ===

class QuasarBehaviorSubject extends QuasarSubject {
    constructor(initialValue) {
        super();
        this.emit(initialValue);
    }
}

// === EVENT STREAM ===

class QuasarEventStream extends EventEmitter {
    constructor() {
        super();
        this.listeners = new Map();
    }

    // Emitir evento
    broadcast(eventName, data) {
        this.emit(eventName, data);
    }

    // Escutar evento específico
    listen(eventName, callback) {
        this.on(eventName, callback);
        return () => this.off(eventName, callback);
    }

    // Criar observable para evento específico
    fromEvent(eventName) {
        const observable = new QuasarObservable();
        
        this.on(eventName, data => {
            observable.emit(data);
        });
        
        return observable;
    }
}

// === REACTIVE STATE ===

class QuasarReactiveState {
    constructor(initialState = {}) {
        this.state = { ...initialState };
        this.observers = new Set();
        this.middleware = [];
    }

    // Obter estado atual
    getState() {
        return { ...this.state };
    }

    // Atualizar estado
    setState(updates) {
        const previousState = { ...this.state };
        const newState = { ...this.state, ...updates };
        
        // Executar middleware
        for (const middleware of this.middleware) {
            middleware(previousState, newState, updates);
        }
        
        this.state = newState;
        
        // Notificar observadores
        this.observers.forEach(observer => {
            observer(newState, previousState, updates);
        });
        
        return newState;
    }

    // Subscrever mudanças de estado
    subscribe(observer) {
        this.observers.add(observer);
        
        // Chamar imediatamente com estado atual
        observer(this.state, {}, {});
        
        return () => {
            this.observers.delete(observer);
        };
    }

    // Adicionar middleware
    use(middleware) {
        this.middleware.push(middleware);
    }

    // Criar observable para propriedade específica
    watch(property) {
        const observable = new QuasarObservable();
        
        this.subscribe((newState, previousState) => {
            if (newState[property] !== previousState[property]) {
                observable.emit(newState[property]);
            }
        });
        
        return observable;
    }
}

// === FUNÇÕES PARA QUASAR ===

class CreateObservableFunction extends QuasarCallable {
    arity() { return 0; }
    call(interpreter, args) {
        return new QuasarObservable();
    }
    toString() { return "<native fn createObservable>"; }
}

class CreateSubjectFunction extends QuasarCallable {
    arity() { return 0; }
    call(interpreter, args) {
        return new QuasarSubject();
    }
    toString() { return "<native fn createSubject>"; }
}

class CreateBehaviorSubjectFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const [initialValue] = args;
        return new QuasarBehaviorSubject(initialValue);
    }
    toString() { return "<native fn createBehaviorSubject>"; }
}

class CreateEventStreamFunction extends QuasarCallable {
    arity() { return 0; }
    call(interpreter, args) {
        return new QuasarEventStream();
    }
    toString() { return "<native fn createEventStream>"; }
}

class CreateReactiveStateFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const [initialState] = args;
        return new QuasarReactiveState(initialState || {});
    }
    toString() { return "<native fn createReactiveState>"; }
}

// Função para criar observable a partir de array
class FromArrayFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const [array] = args;
        
        if (!Array.isArray(array)) {
            throw new Error("fromArray() requires an array");
        }
        
        const observable = new QuasarObservable();
        
        // Emitir cada valor do array com delay
        setTimeout(() => {
            array.forEach((value, index) => {
                setTimeout(() => {
                    observable.emit(value);
                    if (index === array.length - 1) {
                        observable.complete();
                    }
                }, index * 10);
            });
        }, 0);
        
        return observable;
    }
    toString() { return "<native fn fromArray>"; }
}

// Função para criar observable de intervalo
class IntervalFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const [ms] = args;
        
        if (typeof ms !== 'number' || ms <= 0) {
            throw new Error("interval() requires a positive number");
        }
        
        const observable = new QuasarObservable();
        let count = 0;
        
        const intervalId = setInterval(() => {
            observable.emit(count++);
        }, ms);
        
        // Retornar observable com método para parar
        observable.stop = () => {
            clearInterval(intervalId);
            observable.complete();
        };
        
        return observable;
    }
    toString() { return "<native fn interval>"; }
}

// Função para combinar múltiplos observables
class CombineLatestFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        if (args.length === 0) {
            throw new Error("combineLatest() requires at least one observable");
        }
        
        const combined = new QuasarObservable();
        const values = new Array(args.length);
        const hasValues = new Array(args.length).fill(false);
        
        args.forEach((observable, index) => {
            observable.subscribe({
                next: value => {
                    values[index] = value;
                    hasValues[index] = true;
                    
                    // Só emitir quando todos observables tiverem valores
                    if (hasValues.every(Boolean)) {
                        combined.emit([...values]);
                    }
                },
                error: error => combined.error(error),
                complete: () => {
                    if (index === 0) combined.complete();
                }
            });
        });
        
        return combined;
    }
    toString() { return "<native fn combineLatest>"; }
}

// Função para criar observable que emite apenas uma vez
class OfFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const observable = new QuasarObservable();
        
        setTimeout(() => {
            args.forEach(value => {
                observable.emit(value);
            });
            observable.complete();
        }, 0);
        
        return observable;
    }
    toString() { return "<native fn of>"; }
}

module.exports = {
    name: 'reactive',
    version: '1.0.0',
    description: 'Reactive programming library for Quasar',
    
    functions: {
        'createObservable': CreateObservableFunction,
        'createSubject': CreateSubjectFunction,
        'createBehaviorSubject': CreateBehaviorSubjectFunction,
        'createEventStream': CreateEventStreamFunction,
        'createReactiveState': CreateReactiveStateFunction,
        'fromArray': FromArrayFunction,
        'interval': IntervalFunction,
        'combineLatest': CombineLatestFunction,
        'of': OfFunction
    },
    
    classes: {
        QuasarObservable,
        QuasarSubject,
        QuasarBehaviorSubject,
        QuasarEventStream,
        QuasarReactiveState
    }
};