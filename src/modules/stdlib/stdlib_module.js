/**
 * Quasar Standard Library Module
 * Biblioteca padrão estendida para a linguagem Quasar
 */

const { QuasarCallable } = require('../../runtime/runtime');

// === FUNÇÕES UTILITÁRIAS ===
class SleepFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const ms = args[0];
        if (typeof ms !== 'number') throw new Error("sleep() requires milliseconds");
        
        const start = Date.now();
        while (Date.now() - start < ms) {
            // Busy wait
        }
        return ms;
    }
    toString() { return "<native fn sleep>"; }
}

class UuidFunction extends QuasarCallable {
    arity() { return 0; }
    call(interpreter, args) {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
    toString() { return "<native fn uuid>"; }
}

class GetEnvironmentFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const key = args[0];
        
        if (key) {
            return process.env[key] || null;
        } else {
            return process.env;
        }
    }
    toString() { return "<native fn getEnvironment>"; }
}

class ExitFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const code = args[0] || 0;
        process.exit(code);
    }
    toString() { return "<native fn exit>"; }
}

// === FUNÇÕES DE SISTEMA ===
class GetPlatformFunction extends QuasarCallable {
    arity() { return 0; }
    call(interpreter, args) {
        return {
            platform: process.platform,
            architecture: process.arch,
            nodeVersion: process.version,
            pid: process.pid,
            uptime: process.uptime(),
            memoryUsage: process.memoryUsage()
        };
    }
    toString() { return "<native fn getPlatform>"; }
}

class GetTimestampFunction extends QuasarCallable {
    arity() { return 0; }
    call(interpreter, args) {
        return Date.now();
    }
    toString() { return "<native fn getTimestamp>"; }
}

module.exports = {
    name: 'stdlib',
    version: '1.0.0',
    description: 'Extended standard library for Quasar',
    
    functions: {
        'sleep': SleepFunction,
        'uuid': UuidFunction,
        'getEnvironment': GetEnvironmentFunction,
        'exit': ExitFunction,
        'getPlatform': GetPlatformFunction,
        'getTimestamp': GetTimestampFunction
    }
};