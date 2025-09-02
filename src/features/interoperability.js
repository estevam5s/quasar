/**
 * Quasar Interoperability System
 * Sistema de interoperabilidade com Python, C, JavaScript e outras linguagens
 */

const { QuasarRuntimeError, QuasarCallable } = require('../runtime/runtime');
const { spawn, exec, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Interface base para bridges de linguagem
class LanguageBridge {
    constructor(language) {
        this.language = language;
        this.isAvailable = false;
        this.version = null;
        this.setup();
    }
    
    async setup() {
        try {
            await this.checkAvailability();
            this.isAvailable = true;
        } catch (error) {
            console.warn(`${this.language} bridge not available:`, error.message);
            this.isAvailable = false;
        }
    }
    
    async checkAvailability() {
        throw new Error('checkAvailability() must be implemented by subclass');
    }
    
    async callFunction(functionName, args) {
        throw new Error('callFunction() must be implemented by subclass');
    }
    
    async executeCode(code) {
        throw new Error('executeCode() must be implemented by subclass');
    }
    
    convertFromQuasar(value) {
        if (value === null || value === undefined) {
            return null;
        }
        
        if (typeof value === 'number' || typeof value === 'string' || typeof value === 'boolean') {
            return value;
        }
        
        if (Array.isArray(value)) {
            return value.map(item => this.convertFromQuasar(item));
        }
        
        if (typeof value === 'object') {
            const converted = {};
            for (const [key, val] of Object.entries(value)) {
                converted[key] = this.convertFromQuasar(val);
            }
            return converted;
        }
        
        return value;
    }
    
    convertToQuasar(value) {
        // Conversão básica - subclasses podem sobrescrever
        return value;
    }
}

// Bridge para Python
class PythonBridge extends LanguageBridge {
    constructor() {
        super('Python');
        this.pythonExecutable = 'python3';
        this.tempDir = path.join(__dirname, '../../temp_python');
        
        if (!fs.existsSync(this.tempDir)) {
            fs.mkdirSync(this.tempDir, { recursive: true });
        }
    }
    
    async checkAvailability() {
        return new Promise((resolve, reject) => {
            exec(`${this.pythonExecutable} --version`, (error, stdout, stderr) => {
                if (error) {
                    reject(new Error(`Python not found: ${error.message}`));
                } else {
                    this.version = stdout.trim();
                    resolve();
                }
            });
        });
    }
    
    async executeCode(code, args = []) {
        return new Promise((resolve, reject) => {
            const tempFile = path.join(this.tempDir, `quasar_bridge_${Date.now()}.py`);
            
            // Preparar código Python com bridge
            const bridgeCode = `
import sys
import json

# Argumentos do Quasar
quasar_args = ${JSON.stringify(args)}

# Código do usuário
${code}

# Se não houve print explícito, tentar retornar resultado
if 'result' in locals():
    print(json.dumps(result))
elif 'return_value' in locals():
    print(json.dumps(return_value))
`;
            
            fs.writeFileSync(tempFile, bridgeCode);
            
            exec(`${this.pythonExecutable} "${tempFile}"`, (error, stdout, stderr) => {
                // Limpar arquivo temporário
                try {
                    fs.unlinkSync(tempFile);
                } catch (e) {}
                
                if (error) {
                    reject(new Error(`Python execution error: ${stderr || error.message}`));
                } else {
                    try {
                        const result = JSON.parse(stdout.trim());
                        resolve(this.convertToQuasar(result));
                    } catch (e) {
                        // Se não conseguir parsear JSON, retornar stdout
                        resolve(stdout.trim());
                    }
                }
            });
        });
    }
    
    async callFunction(functionName, args) {
        const code = `
result = ${functionName}(*quasar_args)
`;
        return this.executeCode(code, args);
    }
    
    // Instalar pacote Python
    async installPackage(packageName) {
        return new Promise((resolve, reject) => {
            exec(`${this.pythonExecutable} -m pip install ${packageName}`, (error, stdout, stderr) => {
                if (error) {
                    reject(new Error(`Failed to install ${packageName}: ${stderr || error.message}`));
                } else {
                    resolve(stdout);
                }
            });
        });
    }
    
    // Executar NumPy/Pandas operations
    async executeNumPy(code, arrays = {}) {
        const numpyCode = `
import numpy as np
import json

# Arrays do Quasar
${Object.entries(arrays).map(([name, array]) => 
    `${name} = np.array(${JSON.stringify(array)})`
).join('\n')}

# Código do usuário
${code}

# Converter resultado de volta
if 'result' in locals():
    if hasattr(result, 'tolist'):
        result = result.tolist()
    print(json.dumps(result))
`;
        
        return this.executeCode(numpyCode);
    }
}

// Bridge para Node.js/JavaScript
class JavaScriptBridge extends LanguageBridge {
    constructor() {
        super('JavaScript');
        this.nodeExecutable = 'node';
        this.tempDir = path.join(__dirname, '../../temp_js');
        
        if (!fs.existsSync(this.tempDir)) {
            fs.mkdirSync(this.tempDir, { recursive: true });
        }
    }
    
    async checkAvailability() {
        return new Promise((resolve, reject) => {
            exec(`${this.nodeExecutable} --version`, (error, stdout, stderr) => {
                if (error) {
                    reject(new Error(`Node.js not found: ${error.message}`));
                } else {
                    this.version = stdout.trim();
                    resolve();
                }
            });
        });
    }
    
    async executeCode(code, args = []) {
        return new Promise((resolve, reject) => {
            const tempFile = path.join(this.tempDir, `quasar_bridge_${Date.now()}.js`);
            
            const bridgeCode = `
// Argumentos do Quasar
const quasarArgs = ${JSON.stringify(args)};

// Código do usuário
${code}

// Retornar resultado
if (typeof result !== 'undefined') {
    console.log(JSON.stringify(result));
} else if (typeof returnValue !== 'undefined') {
    console.log(JSON.stringify(returnValue));
}
`;
            
            fs.writeFileSync(tempFile, bridgeCode);
            
            exec(`${this.nodeExecutable} "${tempFile}"`, (error, stdout, stderr) => {
                try {
                    fs.unlinkSync(tempFile);
                } catch (e) {}
                
                if (error) {
                    reject(new Error(`JavaScript execution error: ${stderr || error.message}`));
                } else {
                    try {
                        const result = JSON.parse(stdout.trim());
                        resolve(this.convertToQuasar(result));
                    } catch (e) {
                        resolve(stdout.trim());
                    }
                }
            });
        });
    }
    
    async callFunction(functionName, args) {
        const code = `
const result = ${functionName}(...quasarArgs);
`;
        return this.executeCode(code, args);
    }
    
    // Executar código com NPM packages
    async executeWithPackages(code, packages = []) {
        const requires = packages.map(pkg => `const ${pkg.replace('-', '_')} = require('${pkg}');`).join('\n');
        const fullCode = `${requires}\n${code}`;
        return this.executeCode(fullCode);
    }
}

// Bridge para C (via compilação)
class CBridge extends LanguageBridge {
    constructor() {
        super('C');
        this.compiler = 'gcc';
        this.tempDir = path.join(__dirname, '../../temp_c');
        
        if (!fs.existsSync(this.tempDir)) {
            fs.mkdirSync(this.tempDir, { recursive: true });
        }
    }
    
    async checkAvailability() {
        return new Promise((resolve, reject) => {
            exec(`${this.compiler} --version`, (error, stdout, stderr) => {
                if (error) {
                    reject(new Error(`GCC not found: ${error.message}`));
                } else {
                    this.version = stdout.split('\n')[0];
                    resolve();
                }
            });
        });
    }
    
    async executeCode(code, args = [], headers = ['stdio.h', 'stdlib.h']) {
        return new Promise((resolve, reject) => {
            const timestamp = Date.now();
            const sourceFile = path.join(this.tempDir, `quasar_bridge_${timestamp}.c`);
            const execFile = path.join(this.tempDir, `quasar_bridge_${timestamp}`);
            
            const cCode = `
#include <${headers.join('>\n#include <')}>
#include <string.h>

${code}

int main(int argc, char *argv[]) {
    // Processar argumentos se necessário
    ${args.length > 0 ? `
    // Argumentos disponíveis em argv[1] até argv[${args.length}]
    ` : ''}
    
    return 0;
}
`;
            
            fs.writeFileSync(sourceFile, cCode);
            
            // Compilar
            exec(`${this.compiler} -o "${execFile}" "${sourceFile}"`, (compileError, compileStdout, compileStderr) => {
                if (compileError) {
                    this.cleanup(sourceFile, execFile);
                    reject(new Error(`C compilation error: ${compileStderr}`));
                    return;
                }
                
                // Executar
                const stringArgs = args.map(arg => String(arg));
                exec(`"${execFile}" ${stringArgs.join(' ')}`, (runError, runStdout, runStderr) => {
                    this.cleanup(sourceFile, execFile);
                    
                    if (runError) {
                        reject(new Error(`C execution error: ${runStderr}`));
                    } else {
                        resolve(runStdout.trim());
                    }
                });
            });
        });
    }
    
    cleanup(sourceFile, execFile) {
        try {
            if (fs.existsSync(sourceFile)) fs.unlinkSync(sourceFile);
            if (fs.existsSync(execFile)) fs.unlinkSync(execFile);
        } catch (e) {}
    }
    
    async callFunction(functionName, args) {
        // Para C, precisamos definir a função no código
        throw new Error('Direct function calls not supported for C bridge. Use executeCode instead.');
    }
}

// Bridge para Rust
class RustBridge extends LanguageBridge {
    constructor() {
        super('Rust');
        this.compiler = 'rustc';
        this.tempDir = path.join(__dirname, '../../temp_rust');
        
        if (!fs.existsSync(this.tempDir)) {
            fs.mkdirSync(this.tempDir, { recursive: true });
        }
    }
    
    async checkAvailability() {
        return new Promise((resolve, reject) => {
            exec(`${this.compiler} --version`, (error, stdout, stderr) => {
                if (error) {
                    reject(new Error(`Rust compiler not found: ${error.message}`));
                } else {
                    this.version = stdout.trim();
                    resolve();
                }
            });
        });
    }
    
    async executeCode(code, args = []) {
        return new Promise((resolve, reject) => {
            const timestamp = Date.now();
            const sourceFile = path.join(this.tempDir, `quasar_bridge_${timestamp}.rs`);
            const execFile = path.join(this.tempDir, `quasar_bridge_${timestamp}`);
            
            const rustCode = `
use std::env;

${code}

fn main() {
    let args: Vec<String> = env::args().collect();
    // Argumentos disponíveis em args[1..]
}
`;
            
            fs.writeFileSync(sourceFile, rustCode);
            
            exec(`${this.compiler} -o "${execFile}" "${sourceFile}"`, (compileError, compileStdout, compileStderr) => {
                if (compileError) {
                    this.cleanup(sourceFile, execFile);
                    reject(new Error(`Rust compilation error: ${compileStderr}`));
                    return;
                }
                
                const stringArgs = args.map(arg => String(arg));
                exec(`"${execFile}" ${stringArgs.join(' ')}`, (runError, runStdout, runStderr) => {
                    this.cleanup(sourceFile, execFile);
                    
                    if (runError) {
                        reject(new Error(`Rust execution error: ${runStderr}`));
                    } else {
                        resolve(runStdout.trim());
                    }
                });
            });
        });
    }
    
    cleanup(sourceFile, execFile) {
        try {
            if (fs.existsSync(sourceFile)) fs.unlinkSync(sourceFile);
            if (fs.existsSync(execFile)) fs.unlinkSync(execFile);
        } catch (e) {}
    }
    
    async callFunction(functionName, args) {
        throw new Error('Direct function calls not supported for Rust bridge. Use executeCode instead.');
    }
}

// Sistema de FFI (Foreign Function Interface)
class FFISystem {
    constructor() {
        this.loadedLibraries = new Map();
        this.functionSignatures = new Map();
    }
    
    // Carregar biblioteca nativa
    loadLibrary(name, path, functions = {}) {
        try {
            // Em Node.js real seria algo como:
            // const ffi = require('ffi-napi');
            // const lib = ffi.Library(path, functions);
            
            // Simulação para desenvolvimento
            const mockLib = {};
            for (const [funcName, signature] of Object.entries(functions)) {
                mockLib[funcName] = (...args) => {
                    throw new Error(`FFI function ${funcName} not implemented in mock mode`);
                };
            }
            
            this.loadedLibraries.set(name, mockLib);
            this.functionSignatures.set(name, functions);
            
            return mockLib;
        } catch (error) {
            throw new QuasarRuntimeError(`Failed to load library ${name}: ${error.message}`);
        }
    }
    
    // Chamar função de biblioteca nativa
    callNativeFunction(library, functionName, args) {
        if (!this.loadedLibraries.has(library)) {
            throw new QuasarRuntimeError(`Library ${library} not loaded`);
        }
        
        const lib = this.loadedLibraries.get(library);
        
        if (!lib[functionName]) {
            throw new QuasarRuntimeError(`Function ${functionName} not found in library ${library}`);
        }
        
        return lib[functionName](...args);
    }
}

// Gerenciador de bridges
class InteropManager {
    constructor() {
        this.bridges = new Map();
        this.ffi = new FFISystem();
        this.initialize();
    }
    
    async initialize() {
        // Inicializar bridges disponíveis
        const pythonBridge = new PythonBridge();
        const jsBridge = new JavaScriptBridge();
        const cBridge = new CBridge();
        const rustBridge = new RustBridge();
        
        await Promise.all([
            pythonBridge.setup(),
            jsBridge.setup(),
            cBridge.setup(),
            rustBridge.setup()
        ]);
        
        this.bridges.set('python', pythonBridge);
        this.bridges.set('javascript', jsBridge);
        this.bridges.set('js', jsBridge); // alias
        this.bridges.set('c', cBridge);
        this.bridges.set('rust', rustBridge);
    }
    
    getBridge(language) {
        const bridge = this.bridges.get(language.toLowerCase());
        if (!bridge) {
            throw new QuasarRuntimeError(`No bridge available for language: ${language}`);
        }
        if (!bridge.isAvailable) {
            throw new QuasarRuntimeError(`Bridge for ${language} is not available on this system`);
        }
        return bridge;
    }
    
    async executeInLanguage(language, code, args) {
        const bridge = this.getBridge(language);
        return bridge.executeCode(code, args);
    }
    
    async callForeignFunction(language, functionName, args) {
        const bridge = this.getBridge(language);
        return bridge.callFunction(functionName, args);
    }
    
    listAvailableLanguages() {
        const available = [];
        for (const [name, bridge] of this.bridges) {
            if (bridge.isAvailable) {
                available.push({
                    name,
                    version: bridge.version
                });
            }
        }
        return available;
    }
}

// Módulo para Quasar
class InteroperabilityModule {
    static getFunctions() {
        const interopManager = new InteropManager();
        
        return {
            // Executar código em outra linguagem
            interop_exec: {
                type: 'function',
                call: async (interpreter, args) => {
                    if (args.length < 2) {
                        throw new QuasarRuntimeError('interop_exec() expects at least 2 arguments');
                    }
                    
                    const language = args[0];
                    const code = args[1];
                    const codeArgs = args.slice(2);
                    
                    return await interopManager.executeInLanguage(language, code, codeArgs);
                }
            },
            
            // Chamar função de outra linguagem
            interop_call: {
                type: 'function',
                call: async (interpreter, args) => {
                    if (args.length < 2) {
                        throw new QuasarRuntimeError('interop_call() expects at least 2 arguments');
                    }
                    
                    const language = args[0];
                    const functionName = args[1];
                    const functionArgs = args.slice(2);
                    
                    return await interopManager.callForeignFunction(language, functionName, functionArgs);
                }
            },
            
            // Listar linguagens disponíveis
            interop_available: {
                type: 'function',
                call: (interpreter, args) => {
                    return interopManager.listAvailableLanguages();
                }
            },
            
            // Python específico
            python: {
                type: 'object',
                value: {
                    exec: {
                        type: 'function',
                        call: async (interpreter, args) => {
                            if (args.length < 1) {
                                throw new QuasarRuntimeError('python.exec() expects at least 1 argument');
                            }
                            return await interopManager.executeInLanguage('python', args[0], args.slice(1));
                        }
                    },
                    
                    numpy: {
                        type: 'function',
                        call: async (interpreter, args) => {
                            if (args.length < 1) {
                                throw new QuasarRuntimeError('python.numpy() expects at least 1 argument');
                            }
                            
                            const bridge = interopManager.getBridge('python');
                            const code = args[0];
                            const arrays = args[1] || {};
                            
                            return await bridge.executeNumPy(code, arrays);
                        }
                    },
                    
                    install: {
                        type: 'function',
                        call: async (interpreter, args) => {
                            if (args.length !== 1) {
                                throw new QuasarRuntimeError('python.install() expects exactly 1 argument');
                            }
                            
                            const bridge = interopManager.getBridge('python');
                            return await bridge.installPackage(args[0]);
                        }
                    }
                }
            },
            
            // JavaScript específico
            javascript: {
                type: 'object',
                value: {
                    exec: {
                        type: 'function',
                        call: async (interpreter, args) => {
                            if (args.length < 1) {
                                throw new QuasarRuntimeError('javascript.exec() expects at least 1 argument');
                            }
                            return await interopManager.executeInLanguage('javascript', args[0], args.slice(1));
                        }
                    },
                    
                    with_packages: {
                        type: 'function',
                        call: async (interpreter, args) => {
                            if (args.length < 2) {
                                throw new QuasarRuntimeError('javascript.with_packages() expects at least 2 arguments');
                            }
                            
                            const bridge = interopManager.getBridge('javascript');
                            const code = args[0];
                            const packages = args[1];
                            
                            return await bridge.executeWithPackages(code, packages);
                        }
                    }
                }
            },
            
            // C específico
            c: {
                type: 'object',
                value: {
                    exec: {
                        type: 'function',
                        call: async (interpreter, args) => {
                            if (args.length < 1) {
                                throw new QuasarRuntimeError('c.exec() expects at least 1 argument');
                            }
                            
                            const code = args[0];
                            const cArgs = args.slice(1);
                            const headers = args[args.length - 1];
                            
                            const bridge = interopManager.getBridge('c');
                            return await bridge.executeCode(code, cArgs, Array.isArray(headers) ? headers : undefined);
                        }
                    }
                }
            },
            
            // FFI
            ffi: {
                type: 'object',
                value: {
                    load: {
                        type: 'function',
                        call: (interpreter, args) => {
                            if (args.length < 2) {
                                throw new QuasarRuntimeError('ffi.load() expects at least 2 arguments');
                            }
                            
                            const name = args[0];
                            const path = args[1];
                            const functions = args[2] || {};
                            
                            return interopManager.ffi.loadLibrary(name, path, functions);
                        }
                    },
                    
                    call: {
                        type: 'function',
                        call: (interpreter, args) => {
                            if (args.length < 2) {
                                throw new QuasarRuntimeError('ffi.call() expects at least 2 arguments');
                            }
                            
                            const library = args[0];
                            const functionName = args[1];
                            const functionArgs = args.slice(2);
                            
                            return interopManager.ffi.callNativeFunction(library, functionName, functionArgs);
                        }
                    }
                }
            }
        };
    }
}

module.exports = {
    LanguageBridge,
    PythonBridge,
    JavaScriptBridge,
    CBridge,
    RustBridge,
    FFISystem,
    InteropManager,
    InteroperabilityModule
};