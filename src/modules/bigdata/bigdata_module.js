/**
 * Quasar Big Data Module
 * Biblioteca de processamento de Big Data para a linguagem Quasar
 */

const fs = require('fs');
const { QuasarCallable } = require('../../runtime/runtime');

// === CLASSE STREAM PROCESSOR ===
class QuasarStreamProcessor {
    constructor() {
        this.transformations = [];
        this.batchSize = 1000;
    }
    
    setBatchSize(size) {
        this.batchSize = size;
        return this;
    }
    
    map(func) {
        this.transformations.push({ type: 'map', func });
        return this;
    }
    
    filter(func) {
        this.transformations.push({ type: 'filter', func });
        return this;
    }
    
    reduce(func, initial) {
        this.transformations.push({ type: 'reduce', func, initial });
        return this;
    }
    
    groupBy(keyFunc) {
        this.transformations.push({ type: 'groupBy', keyFunc });
        return this;
    }
    
    process(data) {
        let result = Array.isArray(data) ? data : [data];
        
        for (const transform of this.transformations) {
            switch (transform.type) {
                case 'map':
                    result = this.processInBatches(result, batch => batch.map(transform.func));
                    break;
                case 'filter':
                    result = this.processInBatches(result, batch => batch.filter(transform.func));
                    break;
                case 'reduce':
                    result = [result.reduce(transform.func, transform.initial)];
                    break;
                case 'groupBy':
                    result = this.processGroupBy(result, transform.keyFunc);
                    break;
            }
        }
        
        return result;
    }
    
    processInBatches(data, operation) {
        const results = [];
        for (let i = 0; i < data.length; i += this.batchSize) {
            const batch = data.slice(i, i + this.batchSize);
            const batchResult = operation(batch);
            results.push(...batchResult);
        }
        return results;
    }
    
    processGroupBy(data, keyFunc) {
        const groups = {};
        data.forEach(item => {
            const key = keyFunc(item);
            if (!groups[key]) groups[key] = [];
            groups[key].push(item);
        });
        
        return Object.keys(groups).map(key => ({
            key: key,
            values: groups[key],
            count: groups[key].length
        }));
    }
}

// === CLASSE DISTRIBUTED COMPUTING ===
class QuasarDistributedProcessor {
    constructor() {
        this.workers = [];
        this.maxWorkers = 4;
    }
    
    setMaxWorkers(count) {
        this.maxWorkers = count;
        return this;
    }
    
    async mapReduce(data, mapFunc, reduceFunc) {
        const chunkSize = Math.ceil(data.length / this.maxWorkers);
        const chunks = [];
        
        for (let i = 0; i < data.length; i += chunkSize) {
            chunks.push(data.slice(i, i + chunkSize));
        }
        
        // Map phase
        const mapPromises = chunks.map(chunk => 
            Promise.resolve(chunk.map(mapFunc))
        );
        
        const mappedResults = await Promise.all(mapPromises);
        
        // Reduce phase
        const flatResults = mappedResults.flat();
        return flatResults.reduce(reduceFunc);
    }
    
    async distributedSort(data) {
        const chunkSize = Math.ceil(data.length / this.maxWorkers);
        const chunks = [];
        
        for (let i = 0; i < data.length; i += chunkSize) {
            chunks.push(data.slice(i, i + chunkSize));
        }
        
        // Sort each chunk
        const sortPromises = chunks.map(chunk => 
            Promise.resolve([...chunk].sort((a, b) => a - b))
        );
        
        const sortedChunks = await Promise.all(sortPromises);
        
        // Merge sorted chunks
        return this.mergeSortedArrays(sortedChunks);
    }
    
    mergeSortedArrays(arrays) {
        if (arrays.length === 1) return arrays[0];
        
        while (arrays.length > 1) {
            const merged = [];
            for (let i = 0; i < arrays.length; i += 2) {
                const arr1 = arrays[i];
                const arr2 = arrays[i + 1] || [];
                merged.push(this.mergeTwo(arr1, arr2));
            }
            arrays = merged;
        }
        
        return arrays[0];
    }
    
    mergeTwo(arr1, arr2) {
        const result = [];
        let i = 0, j = 0;
        
        while (i < arr1.length && j < arr2.length) {
            if (arr1[i] <= arr2[j]) {
                result.push(arr1[i++]);
            } else {
                result.push(arr2[j++]);
            }
        }
        
        while (i < arr1.length) result.push(arr1[i++]);
        while (j < arr2.length) result.push(arr2[j++]);
        
        return result;
    }
}

// === FUNÇÕES BIG DATA ===
class CreateStreamProcessorFunction extends QuasarCallable {
    arity() { return 0; }
    call(interpreter, args) {
        return new QuasarStreamProcessor();
    }
    toString() { return "<native fn createStreamProcessor>"; }
}

class CreateDistributedProcessorFunction extends QuasarCallable {
    arity() { return 0; }
    call(interpreter, args) {
        return new QuasarDistributedProcessor();
    }
    toString() { return "<native fn createDistributedProcessor>"; }
}

class ProcessLargeFileFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const filePath = args[0];
        const processingFunc = args[1];
        const batchSize = args[2] || 1000;
        
        if (typeof filePath !== 'string') {
            throw new Error("processLargeFile() requires file path");
        }
        
        try {
            const data = fs.readFileSync(filePath, 'utf8');
            const lines = data.split('\n').filter(line => line.trim());
            
            const processor = new QuasarStreamProcessor();
            processor.setBatchSize(batchSize);
            
            if (processingFunc) {
                processor.map(processingFunc);
            }
            
            return processor.process(lines);
            
        } catch (error) {
            throw new Error(`Failed to process file: ${error.message}`);
        }
    }
    toString() { return "<native fn processLargeFile>"; }
}

class ParallelMapFunction extends QuasarCallable {
    arity() { return 2; }
    async call(interpreter, args) {
        const data = args[0];
        const mapFunc = args[1];
        
        if (!Array.isArray(data)) throw new Error("parallelMap() requires an array");
        
        const processor = new QuasarDistributedProcessor();
        return await processor.mapReduce(data, mapFunc, (acc, val) => acc.concat([val]));
    }
    toString() { return "<native fn parallelMap>"; }
}

class ParallelSortFunction extends QuasarCallable {
    arity() { return 1; }
    async call(interpreter, args) {
        const data = args[0];
        if (!Array.isArray(data)) throw new Error("parallelSort() requires an array");
        
        const processor = new QuasarDistributedProcessor();
        return await processor.distributedSort(data);
    }
    toString() { return "<native fn parallelSort>"; }
}

// === ANÁLISE DE LOGS ===
class LogAnalyzerFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const logData = args[0];
        if (!Array.isArray(logData)) throw new Error("logAnalyzer() requires array of log lines");
        
        const analysis = {
            totalLines: logData.length,
            errorCount: 0,
            warningCount: 0,
            infoCount: 0,
            ipAddresses: {},
            httpCodes: {},
            timePattern: {},
            topErrors: {},
            suspiciousActivity: []
        };
        
        logData.forEach(line => {
            if (typeof line !== 'string') return;
            
            // Count log levels
            if (line.toLowerCase().includes('error')) analysis.errorCount++;
            else if (line.toLowerCase().includes('warning') || line.toLowerCase().includes('warn')) analysis.warningCount++;
            else if (line.toLowerCase().includes('info')) analysis.infoCount++;
            
            // Extract IP addresses
            const ipMatch = line.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g);
            if (ipMatch) {
                ipMatch.forEach(ip => {
                    analysis.ipAddresses[ip] = (analysis.ipAddresses[ip] || 0) + 1;
                });
            }
            
            // Extract HTTP status codes
            const httpMatch = line.match(/\b(1\d\d|2\d\d|3\d\d|4\d\d|5\d\d)\b/g);
            if (httpMatch) {
                httpMatch.forEach(code => {
                    analysis.httpCodes[code] = (analysis.httpCodes[code] || 0) + 1;
                });
            }
            
            // Extract timestamps (basic pattern)
            const timeMatch = line.match(/\d{2}:\d{2}:\d{2}/);
            if (timeMatch) {
                const hour = timeMatch[0].substring(0, 2);
                analysis.timePattern[hour] = (analysis.timePattern[hour] || 0) + 1;
            }
            
            // Detect suspicious activity
            if (line.toLowerCase().includes('failed') || 
                line.toLowerCase().includes('unauthorized') ||
                line.toLowerCase().includes('forbidden')) {
                analysis.suspiciousActivity.push({
                    line: line.substring(0, 100),
                    type: 'Security Event'
                });
            }
        });
        
        // Sort results
        analysis.topIPs = Object.entries(analysis.ipAddresses)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);
            
        analysis.topHttpCodes = Object.entries(analysis.httpCodes)
            .sort((a, b) => b[1] - a[1]);
        
        return analysis;
    }
    toString() { return "<native fn logAnalyzer>"; }
}

// === CACHE DISTRIBUÍDO ===
class DistributedCacheFunction extends QuasarCallable {
    constructor() {
        super();
        this.cache = new Map();
        this.expirations = new Map();
        this.stats = {
            hits: 0,
            misses: 0,
            sets: 0,
            deletes: 0
        };
    }
    
    arity() { return -1; }
    call(interpreter, args) {
        const operation = args[0];
        
        switch (operation) {
            case 'set':
                return this.set(args[1], args[2], args[3]);
            case 'get':
                return this.get(args[1]);
            case 'delete':
                return this.delete(args[1]);
            case 'clear':
                return this.clear();
            case 'stats':
                return this.getStats();
            case 'size':
                return this.cache.size;
            default:
                throw new Error(`Unknown cache operation: ${operation}`);
        }
    }
    
    set(key, value, ttlSeconds = null) {
        this.cache.set(key, value);
        this.stats.sets++;
        
        if (ttlSeconds) {
            const expiration = Date.now() + (ttlSeconds * 1000);
            this.expirations.set(key, expiration);
            
            setTimeout(() => {
                if (this.expirations.has(key) && this.expirations.get(key) === expiration) {
                    this.cache.delete(key);
                    this.expirations.delete(key);
                }
            }, ttlSeconds * 1000);
        }
        
        return true;
    }
    
    get(key) {
        // Check expiration
        if (this.expirations.has(key)) {
            if (Date.now() > this.expirations.get(key)) {
                this.cache.delete(key);
                this.expirations.delete(key);
                this.stats.misses++;
                return null;
            }
        }
        
        if (this.cache.has(key)) {
            this.stats.hits++;
            return this.cache.get(key);
        } else {
            this.stats.misses++;
            return null;
        }
    }
    
    delete(key) {
        const existed = this.cache.delete(key);
        this.expirations.delete(key);
        if (existed) this.stats.deletes++;
        return existed;
    }
    
    clear() {
        const size = this.cache.size;
        this.cache.clear();
        this.expirations.clear();
        return size;
    }
    
    getStats() {
        const total = this.stats.hits + this.stats.misses;
        return {
            ...this.stats,
            hitRate: total > 0 ? (this.stats.hits / total) * 100 : 0,
            size: this.cache.size
        };
    }
    
    toString() { return "<native fn distributedCache>"; }
}

// === EXPORTAÇÃO DO MÓDULO ===
module.exports = {
    name: 'bigdata',
    version: '1.0.0',
    description: 'Big Data processing library for Quasar',
    
    functions: {
        // Stream processing
        'createStreamProcessor': CreateStreamProcessorFunction,
        'createDistributedProcessor': CreateDistributedProcessorFunction,
        'processLargeFile': ProcessLargeFileFunction,
        
        // Parallel processing
        'parallelMap': ParallelMapFunction,
        'parallelSort': ParallelSortFunction,
        
        // Log analysis
        'logAnalyzer': LogAnalyzerFunction,
        
        // Distributed cache
        'distributedCache': DistributedCacheFunction
    },
    
    classes: {
        'QuasarStreamProcessor': QuasarStreamProcessor,
        'QuasarDistributedProcessor': QuasarDistributedProcessor
    },
    
    constants: {
        DEFAULT_BATCH_SIZE: 1000,
        DEFAULT_WORKERS: 4,
        CACHE_DEFAULT_TTL: 3600, // 1 hour
        MAX_LOG_LINE_LENGTH: 1000
    }
};