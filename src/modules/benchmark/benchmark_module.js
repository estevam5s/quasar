/**
 * Quasar Benchmark Module
 * Biblioteca de benchmark de performance para a linguagem Quasar
 */

const { QuasarCallable } = require('../../runtime/runtime');

// === CLASSE BENCHMARK ===
class QuasarBenchmark {
    constructor(name = 'benchmark') {
        this.name = name;
        this.startTime = null;
        this.endTime = null;
        this.results = [];
        this.iterations = 1;
    }
    
    start() {
        this.startTime = process.hrtime.bigint();
        return this;
    }
    
    end() {
        this.endTime = process.hrtime.bigint();
        return this;
    }
    
    getDuration() {
        if (!this.startTime || !this.endTime) return null;
        return Number(this.endTime - this.startTime) / 1000000; // Convert to milliseconds
    }
    
    run(func, iterations = 1) {
        this.iterations = iterations;
        const results = [];
        
        for (let i = 0; i < iterations; i++) {
            this.start();
            func();
            this.end();
            results.push(this.getDuration());
        }
        
        this.results = results;
        return this.getStatistics();
    }
    
    getStatistics() {
        if (this.results.length === 0) return null;
        
        const sorted = [...this.results].sort((a, b) => a - b);
        const sum = this.results.reduce((acc, val) => acc + val, 0);
        
        return {
            iterations: this.results.length,
            total: sum,
            average: sum / this.results.length,
            median: sorted[Math.floor(sorted.length / 2)],
            min: sorted[0],
            max: sorted[sorted.length - 1],
            standardDeviation: this.calculateStdDev(),
            results: this.results
        };
    }
    
    calculateStdDev() {
        const mean = this.results.reduce((acc, val) => acc + val, 0) / this.results.length;
        const variance = this.results.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / this.results.length;
        return Math.sqrt(variance);
    }
}

// === FUNÇÕES DE BENCHMARK ===
class CreateBenchmarkFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const name = args[0] || 'benchmark';
        return new QuasarBenchmark(name);
    }
    toString() { return "<native fn createBenchmark>"; }
}

class BenchmarkFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const func = args[0];
        const iterations = args[1] || 1;
        const name = args[2] || 'benchmark';
        
        const benchmark = new QuasarBenchmark(name);
        return benchmark.run(func, iterations);
    }
    toString() { return "<native fn benchmark>"; }
}

class TimeFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const func = args[0];
        
        const start = process.hrtime.bigint();
        func();
        const end = process.hrtime.bigint();
        
        return Number(end - start) / 1000000; // milliseconds
    }
    toString() { return "<native fn time>"; }
}

module.exports = {
    name: 'benchmark',
    version: '1.0.0',
    description: 'Performance benchmark library for Quasar',
    
    functions: {
        'createBenchmark': CreateBenchmarkFunction,
        'benchmark': BenchmarkFunction,
        'time': TimeFunction
    },
    
    classes: {
        'QuasarBenchmark': QuasarBenchmark
    }
};