/**
 * Quasar Module Loader
 * Sistema de carregamento de módulos da linguagem Quasar
 */

const fs = require('fs');
const path = require('path');

class ModuleLoader {
    constructor() {
        this.modules = new Map();
        this.modulePaths = new Map();
        this.loadedModules = new Set();
        
        // Diretório base dos módulos
        this.moduleDir = path.join(__dirname);
        
        // Registrar módulos built-in
        this.registerBuiltinModules();
    }
    
    registerBuiltinModules() {
        // Mapeamento de módulos para arquivos
        const builtinModules = {
            'math': './math/math_module.js',
            'cybersecurity': './cybersecurity/cybersecurity_module.js',
            'dataanalysis': './dataanalysis/dataanalysis_module.js',
            'bigdata': './bigdata/bigdata_module.js',
            'currency': './currency/currency_module.js',
            'stdlib': './stdlib/stdlib_module.js',
            'io': './io/io_module.js',
            'json': './json/json_module.js',
            'logging': './logging/logging_module.js',
            'validation': './validation/validation_module.js',
            'benchmark': './benchmark/benchmark_module.js',
            // New advanced modules
            'memory': './memory/memory_module.js',
            'meta': './meta/meta_module.js',
            'types': './types/types_module.js',
            'async': './async/async_module.js'
        };
        
        for (const [name, relativePath] of Object.entries(builtinModules)) {
            const fullPath = path.join(this.moduleDir, relativePath);
            this.modulePaths.set(name, fullPath);
        }
    }
    
    loadModule(moduleName) {
        if (this.modules.has(moduleName)) {
            return this.modules.get(moduleName);
        }
        
        const modulePath = this.modulePaths.get(moduleName);
        if (!modulePath) {
            throw new Error(`Module '${moduleName}' not found`);
        }
        
        try {
            // Verificar se o arquivo existe
            if (!fs.existsSync(modulePath)) {
                throw new Error(`Module file not found: ${modulePath}`);
            }
            
            // Carregar o módulo
            delete require.cache[require.resolve(modulePath)];
            const moduleExports = require(modulePath);
            
            // Registrar o módulo carregado
            this.modules.set(moduleName, moduleExports);
            this.loadedModules.add(moduleName);
            
            console.log(`✓ Module '${moduleName}' loaded successfully`);
            return moduleExports;
            
        } catch (error) {
            console.error(`✗ Failed to load module '${moduleName}': ${error.message}`);
            throw error;
        }
    }
    
    getAvailableModules() {
        return Array.from(this.modulePaths.keys());
    }
    
    getLoadedModules() {
        return Array.from(this.loadedModules);
    }
    
    isModuleLoaded(moduleName) {
        return this.loadedModules.has(moduleName);
    }
    
    reloadModule(moduleName) {
        if (this.modules.has(moduleName)) {
            this.modules.delete(moduleName);
            this.loadedModules.delete(moduleName);
        }
        return this.loadModule(moduleName);
    }
    
    // Função para importar módulo no contexto Quasar
    importModule(moduleName, interpreter) {
        const module = this.loadModule(moduleName);
        
        // Registrar funções do módulo no ambiente do interpretador
        if (module.functions) {
            for (const [funcName, funcClass] of Object.entries(module.functions)) {
                interpreter.globals.define(funcName, new funcClass());
            }
        }
        
        // Registrar constantes do módulo
        if (module.constants) {
            for (const [constName, constValue] of Object.entries(module.constants)) {
                interpreter.globals.define(constName, constValue);
            }
        }
        
        return module;
    }
}

// Instância global do carregador de módulos
const moduleLoader = new ModuleLoader();

module.exports = { ModuleLoader, moduleLoader };