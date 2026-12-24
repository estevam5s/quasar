/**
 * Quasar Memory Management Module
 * Advanced memory manipulation and management features
 */

const { QuasarCallable } = require('../../runtime/runtime');

// Memory Block Management
class MemoryBlock {
    constructor(size, data = null) {
        this.size = size;
        this.data = data;
        this.allocated = true;
        this.id = Math.floor(Math.random() * 100000);
        this.timestamp = Date.now();
    }

    deallocate() {
        this.allocated = false;
        this.data = null;
    }

    isAllocated() {
        return this.allocated;
    }
}

class MemoryManager {
    constructor() {
        this.blocks = new Map();
        this.totalAllocated = 0;
        this.maxMemory = 1024 * 1024 * 100; // 100MB limit
        this.gcThreshold = 0.8;
    }

    allocate(size, data = null) {
        if (this.totalAllocated + size > this.maxMemory) {
            this.garbageCollect();
            if (this.totalAllocated + size > this.maxMemory) {
                throw new Error("Out of memory");
            }
        }

        const block = new MemoryBlock(size, data);
        this.blocks.set(block.id, block);
        this.totalAllocated += size;
        
        return block;
    }

    deallocate(blockId) {
        const block = this.blocks.get(blockId);
        if (block && block.isAllocated()) {
            this.totalAllocated -= block.size;
            block.deallocate();
        }
    }

    garbageCollect() {
        let collected = 0;
        const now = Date.now();
        
        for (const [id, block] of this.blocks) {
            if (!block.allocated || (now - block.timestamp > 60000)) { // 1 minute timeout
                this.totalAllocated -= block.size;
                this.blocks.delete(id);
                collected++;
            }
        }
        
        return collected;
    }

    getStats() {
        return {
            totalBlocks: this.blocks.size,
            totalAllocated: this.totalAllocated,
            maxMemory: this.maxMemory,
            memoryUsage: this.totalAllocated / this.maxMemory
        };
    }
}

// Global memory manager instance
const memoryManager = new MemoryManager();

// Memory allocation function
class AllocateFunction extends QuasarCallable {
    arity() { return 2; }

    call(interpreter, args) {
        const [size, data] = args;
        if (typeof size !== 'number' || size <= 0) {
            throw new Error("allocate() requires a positive number for size");
        }
        
        try {
            const block = memoryManager.allocate(size, data);
            return {
                id: block.id,
                size: block.size,
                allocated: block.allocated
            };
        } catch (error) {
            throw new Error(`Memory allocation failed: ${error.message}`);
        }
    }

    toString() { return "<native fn allocate>"; }
}

// Memory deallocation function
class DeallocateFunction extends QuasarCallable {
    arity() { return 1; }

    call(interpreter, args) {
        const [blockId] = args;
        if (typeof blockId !== 'number') {
            throw new Error("deallocate() requires a block ID");
        }
        
        memoryManager.deallocate(blockId);
        return true;
    }

    toString() { return "<native fn deallocate>"; }
}

// Garbage collection trigger
class GarbageCollectFunction extends QuasarCallable {
    arity() { return 0; }

    call(interpreter, args) {
        const collected = memoryManager.garbageCollect();
        return collected;
    }

    toString() { return "<native fn gc>"; }
}

// Memory statistics
class MemoryStatsFunction extends QuasarCallable {
    arity() { return 0; }

    call(interpreter, args) {
        const stats = memoryManager.getStats();
        const processMemory = process.memoryUsage();
        
        return {
            // Quasar memory management
            quasar: stats,
            // Node.js process memory
            process: {
                rss: Math.round(processMemory.rss / 1024 / 1024),
                heapTotal: Math.round(processMemory.heapTotal / 1024 / 1024),
                heapUsed: Math.round(processMemory.heapUsed / 1024 / 1024),
                external: Math.round(processMemory.external / 1024 / 1024)
            }
        };
    }

    toString() { return "<native fn memoryStats>"; }
}

// Memory pool for object reuse
class ObjectPool {
    constructor(factory, resetFn = null, initialSize = 10) {
        this.factory = factory;
        this.resetFn = resetFn;
        this.available = [];
        this.inUse = [];
        
        // Pre-allocate objects
        for (let i = 0; i < initialSize; i++) {
            this.available.push(this.factory());
        }
    }

    acquire() {
        let obj;
        if (this.available.length > 0) {
            obj = this.available.pop();
        } else {
            obj = this.factory();
        }
        
        this.inUse.push(obj);
        return obj;
    }

    release(obj) {
        const index = this.inUse.indexOf(obj);
        if (index > -1) {
            this.inUse.splice(index, 1);
            
            if (this.resetFn) {
                this.resetFn(obj);
            }
            
            this.available.push(obj);
        }
    }

    getStats() {
        return {
            available: this.available.length,
            inUse: this.inUse.length,
            total: this.available.length + this.inUse.length
        };
    }
}

class CreatePoolFunction extends QuasarCallable {
    arity() { return 2; }

    call(interpreter, args) {
        const [factory, initialSize] = args;
        
        if (typeof factory !== 'function' && !(factory instanceof QuasarCallable)) {
            throw new Error("createPool() requires a factory function");
        }
        
        const size = typeof initialSize === 'number' ? initialSize : 10;
        
        const factoryFn = () => {
            if (factory instanceof QuasarCallable) {
                return factory.call(interpreter, []);
            } else {
                return factory();
            }
        };
        
        const pool = new ObjectPool(factoryFn, null, size);
        
        return {
            acquire: () => pool.acquire(),
            release: (obj) => pool.release(obj),
            stats: () => pool.getStats(),
            type: 'object_pool'
        };
    }

    toString() { return "<native fn createPool>"; }
}

// Stack frame monitoring
class CallStack {
    constructor() {
        this.frames = [];
        this.maxDepth = 1000;
    }

    push(functionName, args = []) {
        if (this.frames.length >= this.maxDepth) {
            throw new Error("Stack overflow - maximum call depth exceeded");
        }
        
        this.frames.push({
            function: functionName,
            args: args,
            timestamp: Date.now(),
            locals: {}
        });
    }

    pop() {
        return this.frames.pop();
    }

    getCurrentDepth() {
        return this.frames.length;
    }

    getStackTrace() {
        return this.frames.map(frame => `${frame.function}(${frame.args.join(', ')})`);
    }
}

const globalCallStack = new CallStack();

class GetStackTraceFunction extends QuasarCallable {
    arity() { return 0; }

    call(interpreter, args) {
        return globalCallStack.getStackTrace();
    }

    toString() { return "<native fn getStackTrace>"; }
}

class GetStackDepthFunction extends QuasarCallable {
    arity() { return 0; }

    call(interpreter, args) {
        return globalCallStack.getCurrentDepth();
    }

    toString() { return "<native fn getStackDepth>"; }
}

module.exports = {
    name: 'memory',
    functions: {
        // Memory management
        'allocate': AllocateFunction,
        'deallocate': DeallocateFunction,
        'gc': GarbageCollectFunction,
        'memoryStats': MemoryStatsFunction,
        
        // Object pooling
        'createPool': CreatePoolFunction,
        
        // Stack management
        'getStackTrace': GetStackTraceFunction,
        'getStackDepth': GetStackDepthFunction
    },
    classes: {
        MemoryManager,
        ObjectPool,
        CallStack
    }
};