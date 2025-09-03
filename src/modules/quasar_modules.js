/**
 * Quasar Modules System
 * Sistema completo de módulos para linguagem Quasar com palavras-chave cósmicas
 * Keywords: quantum (import), dimension (export/module), wormhole (dynamic import)
 */

const fs = require('fs');
const path = require('path');
const { DimensionImportError } = require('../exceptions/quasar_exceptions');

// Cache global de módulos carregados
const cosmicModuleCache = new Map();
const dimensionRegistry = new Map();
const quantumLoadHistory = [];

// Classe principal do sistema de módulos
class QuantumModuleSystem {
    constructor() {
        this.moduleCache = new Map();
        this.loadQueue = [];
        this.circularDependencies = new Set();
        this.baseDirectory = process.cwd();
        this.moduleExtensions = ['.qs', '.quasar', '.js'];
        this.builtinModules = new Map();
        this.quantumPaths = ['./src', './lib', './node_modules'];
    }

    /**
     * quantum() - equivalente ao import
     * Carrega módulo de forma síncrona ou assíncrona
     */
    quantum(modulePath, options = {}) {
        const {
            alias = null,
            selective = null, // ['func1', 'func2'] para imports seletivos
            lazy = false,
            cache = true,
            version = null
        } = options;

        if (lazy) {
            return this.createLazyLoader(modulePath, options);
        }

        return this.loadModule(modulePath, { cache, selective, alias, version });
    }

    /**
     * quantum_from() - import seletivo equivalente a "from module import x, y"
     */
    quantum_from(modulePath, selectors) {
        const module = this.loadModule(modulePath);
        const selected = {};
        
        if (Array.isArray(selectors)) {
            selectors.forEach(selector => {
                if (typeof selector === 'string') {
                    selected[selector] = module[selector];
                } else if (typeof selector === 'object') {
                    // Permite aliases: [{ original: 'func', as: 'myFunc' }]
                    const key = selector.original || selector.name;
                    const alias = selector.as || selector.alias || key;
                    selected[alias] = module[key];
                }
            });
        } else if (typeof selectors === 'object') {
            Object.entries(selectors).forEach(([alias, original]) => {
                selected[alias] = module[original];
            });
        }

        return selected;
    }

    /**
     * quantum_all() - import * equivalente
     */
    quantum_all(modulePath, namespace = null) {
        const module = this.loadModule(modulePath);
        
        if (namespace) {
            return { [namespace]: module };
        }
        
        return module;
    }

    /**
     * wormhole() - dynamic import equivalente
     * Carregamento dinâmico e assíncrono de módulos
     */
    async wormhole(modulePath, options = {}) {
        const {
            timeout = 5000,
            retry = 3,
            fallback = null
        } = options;

        try {
            return await this.loadModuleAsync(modulePath, { timeout, retry });
        } catch (error) {
            if (fallback) {
                return fallback;
            }
            throw new DimensionImportError(
                `Wormhole import failed for ${modulePath}`, 
                modulePath
            );
        }
    }

    /**
     * dimension_create() - cria novo módulo/namespace
     */
    dimension_create(name, exports = {}) {
        const dimension = new QuasarDimension(name, exports);
        dimensionRegistry.set(name, dimension);
        return dimension;
    }

    /**
     * loadModule() - carrega módulo do sistema de arquivos
     */
    loadModule(modulePath, options = {}) {
        const { cache = true, selective = null, version = null } = options;
        
        // Normaliza caminho do módulo
        const normalizedPath = this.resolveDimensionPath(modulePath);
        const cacheKey = `${normalizedPath}:${version || 'latest'}`;

        // Verifica cache
        if (cache && this.moduleCache.has(cacheKey)) {
            const cached = this.moduleCache.get(cacheKey);
            return selective ? this.selectiveExport(cached, selective) : cached;
        }

        // Verifica dependências circulares
        if (this.circularDependencies.has(normalizedPath)) {
            throw new DimensionImportError(
                `Circular dependency detected: ${modulePath}`,
                modulePath
            );
        }

        this.circularDependencies.add(normalizedPath);

        try {
            // Carrega módulo
            let module;
            
            if (this.builtinModules.has(modulePath)) {
                module = this.builtinModules.get(modulePath);
            } else if (fs.existsSync(normalizedPath)) {
                module = this.loadFromFile(normalizedPath);
            } else {
                throw new DimensionImportError(
                    `Module not found: ${modulePath}`,
                    modulePath
                );
            }

            // Processa exportações
            const processedModule = this.processDimensionExports(module, normalizedPath);

            // Armazena no cache
            if (cache) {
                this.moduleCache.set(cacheKey, processedModule);
            }

            // Registra no histórico
            quantumLoadHistory.push({
                path: modulePath,
                normalizedPath,
                timestamp: new Date().toISOString(),
                cached: false,
                selective: !!selective
            });

            this.circularDependencies.delete(normalizedPath);
            
            return selective ? 
                this.selectiveExport(processedModule, selective) : 
                processedModule;

        } catch (error) {
            this.circularDependencies.delete(normalizedPath);
            throw error;
        }
    }

    /**
     * loadModuleAsync() - versão assíncrona do loadModule
     */
    async loadModuleAsync(modulePath, options = {}) {
        const { timeout = 5000, retry = 3 } = options;

        return new Promise((resolve, reject) => {
            const timeoutId = setTimeout(() => {
                reject(new DimensionImportError(
                    `Module load timeout: ${modulePath}`,
                    modulePath
                ));
            }, timeout);

            const attemptLoad = (attempt) => {
                try {
                    const result = this.loadModule(modulePath);
                    clearTimeout(timeoutId);
                    resolve(result);
                } catch (error) {
                    if (attempt < retry) {
                        setTimeout(() => attemptLoad(attempt + 1), 1000 * attempt);
                    } else {
                        clearTimeout(timeoutId);
                        reject(error);
                    }
                }
            };

            attemptLoad(1);
        });
    }

    /**
     * resolveDimensionPath() - resolve caminho do módulo
     */
    resolveDimensionPath(modulePath) {
        // Se é caminho absoluto
        if (path.isAbsolute(modulePath)) {
            return this.findFileWithExtension(modulePath);
        }

        // Se é caminho relativo
        if (modulePath.startsWith('./') || modulePath.startsWith('../')) {
            const fullPath = path.resolve(this.baseDirectory, modulePath);
            return this.findFileWithExtension(fullPath);
        }

        // Busca nos caminhos padrão
        for (const basePath of this.quantumPaths) {
            const fullPath = path.resolve(this.baseDirectory, basePath, modulePath);
            const resolvedPath = this.findFileWithExtension(fullPath);
            if (resolvedPath) {
                return resolvedPath;
            }
        }

        return null;
    }

    /**
     * findFileWithExtension() - encontra arquivo com extensões válidas
     */
    findFileWithExtension(basePath) {
        // Verifica se já tem extensão
        if (fs.existsSync(basePath)) {
            return basePath;
        }

        // Tenta com cada extensão
        for (const ext of this.moduleExtensions) {
            const fullPath = basePath + ext;
            if (fs.existsSync(fullPath)) {
                return fullPath;
            }
        }

        // Verifica se é diretório com index
        const indexPath = path.join(basePath, 'index');
        for (const ext of this.moduleExtensions) {
            const fullPath = indexPath + ext;
            if (fs.existsSync(fullPath)) {
                return fullPath;
            }
        }

        return null;
    }

    /**
     * loadFromFile() - carrega módulo de arquivo
     */
    loadFromFile(filePath) {
        const ext = path.extname(filePath);
        const content = fs.readFileSync(filePath, 'utf8');

        switch (ext) {
            case '.js':
                return this.evaluateJavaScriptModule(content, filePath);
            case '.qs':
            case '.quasar':
                return this.evaluateQuasarModule(content, filePath);
            default:
                throw new DimensionImportError(
                    `Unsupported file type: ${ext}`,
                    filePath
                );
        }
    }

    /**
     * evaluateJavaScriptModule() - executa módulo JavaScript
     */
    evaluateJavaScriptModule(content, filePath) {
        const module = { exports: {} };
        const exports = module.exports;
        const require = (path) => this.quantum(path);
        const __filename = filePath;
        const __dirname = path.dirname(filePath);

        // Cria função para executar módulo
        const moduleFunction = new Function(
            'module', 'exports', 'require', '__filename', '__dirname',
            content
        );

        moduleFunction(module, exports, require, __filename, __dirname);
        
        return module.exports;
    }

    /**
     * evaluateQuasarModule() - executa módulo Quasar
     */
    evaluateQuasarModule(content, filePath) {
        // Por enquanto, trata como JavaScript
        // Futuramente, implementar parser Quasar específico
        return this.evaluateJavaScriptModule(content, filePath);
    }

    /**
     * processDimensionExports() - processa exportações do módulo
     */
    processDimensionExports(module, filePath) {
        // Se módulo tem método dimension_exports, usa ele
        if (typeof module.dimension_exports === 'function') {
            return module.dimension_exports();
        }

        // Se módulo tem propriedade dimension_exports, usa ela
        if (module.dimension_exports) {
            return module.dimension_exports;
        }

        // Se módulo tem default export
        if (module.default) {
            return module.default;
        }

        // Retorna módulo como está
        return module;
    }

    /**
     * selectiveExport() - exportação seletiva
     */
    selectiveExport(module, selectors) {
        if (!Array.isArray(selectors)) {
            selectors = [selectors];
        }

        const result = {};
        selectors.forEach(selector => {
            if (module.hasOwnProperty(selector)) {
                result[selector] = module[selector];
            }
        });

        return result;
    }

    /**
     * createLazyLoader() - cria carregador lazy
     */
    createLazyLoader(modulePath, options) {
        return new Proxy({}, {
            get: (target, prop) => {
                if (!target._loaded) {
                    target._module = this.loadModule(modulePath, options);
                    target._loaded = true;
                }
                return target._module[prop];
            }
        });
    }

    /**
     * Métodos de gerenciamento do sistema
     */

    /**
     * stellar_clear_cache() - limpa cache de módulos
     */
    stellar_clear_cache(pattern = null) {
        if (pattern) {
            const regex = new RegExp(pattern);
            for (const [key] of this.moduleCache) {
                if (regex.test(key)) {
                    this.moduleCache.delete(key);
                }
            }
        } else {
            this.moduleCache.clear();
        }
        return this;
    }

    /**
     * cosmic_reload_module() - recarrega módulo específico
     */
    cosmic_reload_module(modulePath) {
        const normalizedPath = this.resolveDimensionPath(modulePath);
        
        // Remove do cache
        for (const [key] of this.moduleCache) {
            if (key.includes(normalizedPath)) {
                this.moduleCache.delete(key);
            }
        }

        // Recarrega
        return this.loadModule(modulePath, { cache: true });
    }

    /**
     * void_get_load_history() - obtém histórico de carregamentos
     */
    void_get_load_history() {
        return [...quantumLoadHistory];
    }

    /**
     * galaxy_list_cached() - lista módulos em cache
     */
    galaxy_list_cached() {
        return Array.from(this.moduleCache.keys());
    }

    /**
     * nebula_add_path() - adiciona caminho de busca
     */
    nebula_add_path(searchPath) {
        if (!this.quantumPaths.includes(searchPath)) {
            this.quantumPaths.push(searchPath);
        }
        return this;
    }

    /**
     * pulsar_register_builtin() - registra módulo built-in
     */
    pulsar_register_builtin(name, moduleObject) {
        this.builtinModules.set(name, moduleObject);
        return this;
    }
}

// Classe para representar uma dimensão (módulo/namespace)
class QuasarDimension {
    constructor(name, exports = {}) {
        this.name = name;
        this.exports = exports;
        this.metadata = {
            created: new Date().toISOString(),
            version: '1.0.0',
            dependencies: [],
            description: ''
        };
    }

    /**
     * stellar_export() - adiciona exportação
     */
    stellar_export(key, value) {
        this.exports[key] = value;
        return this;
    }

    /**
     * cosmic_export_all() - exporta objeto completo
     */
    cosmic_export_all(object) {
        Object.assign(this.exports, object);
        return this;
    }

    /**
     * galaxy_export_default() - define exportação padrão
     */
    galaxy_export_default(value) {
        this.exports.default = value;
        return this;
    }

    /**
     * void_get_exports() - obtém todas as exportações
     */
    void_get_exports() {
        return { ...this.exports };
    }

    /**
     * nebula_set_metadata() - define metadados
     */
    nebula_set_metadata(metadata) {
        Object.assign(this.metadata, metadata);
        return this;
    }

    /**
     * pulsar_get_metadata() - obtém metadados
     */
    pulsar_get_metadata() {
        return { ...this.metadata };
    }
}

// Sistema de plugins para módulos
class CosmicPluginSystem {
    constructor() {
        this.plugins = new Map();
        this.hooks = {
            beforeLoad: [],
            afterLoad: [],
            beforeCache: [],
            onError: []
        };
    }

    /**
     * asteroid_register_plugin() - registra plugin
     */
    asteroid_register_plugin(name, plugin) {
        this.plugins.set(name, plugin);
        
        // Registra hooks do plugin
        if (plugin.hooks) {
            Object.entries(plugin.hooks).forEach(([hookName, handler]) => {
                if (this.hooks[hookName]) {
                    this.hooks[hookName].push(handler);
                }
            });
        }

        return this;
    }

    /**
     * comet_execute_hook() - executa hooks
     */
    async comet_execute_hook(hookName, context) {
        const handlers = this.hooks[hookName] || [];
        
        for (const handler of handlers) {
            try {
                await handler(context);
            } catch (error) {
                console.error(`Hook ${hookName} failed:`, error);
            }
        }
    }
}

// Instância global do sistema de módulos
const globalQuantumSystem = new QuantumModuleSystem();
const globalPluginSystem = new CosmicPluginSystem();

// Funções de conveniência
function quantum(modulePath, options = {}) {
    return globalQuantumSystem.quantum(modulePath, options);
}

function quantum_from(modulePath, selectors) {
    return globalQuantumSystem.quantum_from(modulePath, selectors);
}

function wormhole(modulePath, options = {}) {
    return globalQuantumSystem.wormhole(modulePath, options);
}

function dimension_create(name, exports = {}) {
    return globalQuantumSystem.dimension_create(name, exports);
}

// Configuração de módulos built-in básicos
globalQuantumSystem.pulsar_register_builtin('cosmic_math', {
    stellar_pi: Math.PI,
    stellar_e: Math.E,
    nova_sqrt: Math.sqrt,
    galaxy_random: Math.random,
    pulsar_floor: Math.floor,
    pulsar_ceil: Math.ceil,
    dimension_max: Math.max,
    dimension_min: Math.min
});

globalQuantumSystem.pulsar_register_builtin('void_utils', {
    cosmic_typeof: (value) => Array.isArray(value) ? 'array' : typeof value,
    stellar_clone: (obj) => JSON.parse(JSON.stringify(obj)),
    galaxy_merge: (...objs) => Object.assign({}, ...objs),
    nebula_keys: Object.keys,
    pulsar_values: Object.values,
    dimension_entries: Object.entries
});

module.exports = {
    // Classes principais
    QuantumModuleSystem,
    QuasarDimension,
    CosmicPluginSystem,

    // Instâncias globais
    globalQuantumSystem,
    globalPluginSystem,

    // Funções de conveniência
    quantum,
    quantum_from,
    wormhole,
    dimension_create,

    // Cache e registro globais
    cosmicModuleCache,
    dimensionRegistry,
    quantumLoadHistory
};