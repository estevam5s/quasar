/**
 * Quasar Environment Manager
 * Sistema de configuração de ambientes (dev, staging, prod)
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

class QuasarEnvironmentManager {
    constructor() {
        this.environments = new Map();
        this.currentEnvironment = 'development';
        this.configPath = this.findConfigPath();
        this.environmentVariables = new Map();
        
        this.defaultEnvironments = {
            development: {
                name: 'development',
                debug: true,
                logging: {
                    level: 'debug',
                    console: true,
                    file: false
                },
                performance: {
                    optimizations: false,
                    profiling: true,
                    monitoring: true
                },
                database: {
                    host: 'localhost',
                    port: 5432,
                    pool: 10
                },
                security: {
                    strictMode: false,
                    cors: true,
                    rateLimiting: false
                }
            },
            staging: {
                name: 'staging',
                debug: false,
                logging: {
                    level: 'info',
                    console: true,
                    file: true
                },
                performance: {
                    optimizations: true,
                    profiling: false,
                    monitoring: true
                },
                database: {
                    host: 'staging-db.company.com',
                    port: 5432,
                    pool: 20
                },
                security: {
                    strictMode: true,
                    cors: false,
                    rateLimiting: true
                }
            },
            production: {
                name: 'production',
                debug: false,
                logging: {
                    level: 'error',
                    console: false,
                    file: true
                },
                performance: {
                    optimizations: true,
                    profiling: false,
                    monitoring: true
                },
                database: {
                    host: 'prod-db.company.com',
                    port: 5432,
                    pool: 50
                },
                security: {
                    strictMode: true,
                    cors: false,
                    rateLimiting: true
                }
            }
        };
        
        this.loadEnvironments();
    }

    // Encontrar caminho de configuração
    findConfigPath() {
        // Procurar por arquivo de configuração em vários locais
        const possiblePaths = [
            path.join(process.cwd(), '.quasar', 'environments.json'),
            path.join(process.cwd(), 'quasar.env.json'),
            path.join(os.homedir(), '.quasar', 'environments.json'),
            path.join(__dirname, '..', '..', 'config', 'environments.json')
        ];
        
        for (const configPath of possiblePaths) {
            if (fs.existsSync(configPath)) {
                return configPath;
            }
        }
        
        // Retornar primeiro caminho como padrão
        return possiblePaths[0];
    }

    // Carregar configurações de ambiente
    loadEnvironments() {
        if (fs.existsSync(this.configPath)) {
            try {
                const config = JSON.parse(fs.readFileSync(this.configPath, 'utf8'));
                
                for (const [name, envConfig] of Object.entries(config.environments || {})) {
                    this.environments.set(name, envConfig);
                }
                
                this.currentEnvironment = config.current || 'development';
                
                console.log(`⚙️  Configurações carregadas: ${this.environments.size} ambiente(s)`);
                
            } catch (error) {
                console.warn(`⚠️  Erro ao carregar configurações: ${error.message}`);
                this.loadDefaultEnvironments();
            }
        } else {
            this.loadDefaultEnvironments();
        }
        
        this.loadEnvironmentVariables();
    }

    // Carregar ambientes padrão
    loadDefaultEnvironments() {
        for (const [name, config] of Object.entries(this.defaultEnvironments)) {
            this.environments.set(name, config);
        }
        
        console.log('📋 Ambientes padrão carregados');
    }

    // Carregar variáveis de ambiente
    loadEnvironmentVariables() {
        // Carregar do processo
        for (const [key, value] of Object.entries(process.env)) {
            if (key.startsWith('QUASAR_')) {
                this.environmentVariables.set(key, value);
            }
        }
        
        // Carregar de arquivos .env
        this.loadDotEnvFiles();
    }

    // Carregar arquivos .env
    loadDotEnvFiles() {
        const envFiles = [
            '.env',
            `.env.${this.currentEnvironment}`,
            '.env.local',
            `.env.${this.currentEnvironment}.local`
        ];
        
        for (const envFile of envFiles) {
            const envPath = path.join(process.cwd(), envFile);
            
            if (fs.existsSync(envPath)) {
                try {
                    const content = fs.readFileSync(envPath, 'utf8');
                    const lines = content.split('\n');
                    
                    for (const line of lines) {
                        const trimmed = line.trim();
                        if (trimmed && !trimmed.startsWith('#')) {
                            const [key, ...valueParts] = trimmed.split('=');
                            const value = valueParts.join('=').replace(/^["']|["']$/g, '');
                            
                            if (key) {
                                this.environmentVariables.set(key.trim(), value);
                                // Também definir no process.env se não existir
                                if (!process.env[key.trim()]) {
                                    process.env[key.trim()] = value;
                                }
                            }
                        }
                    }
                    
                    console.log(`📄 Carregado: ${envFile}`);
                } catch (error) {
                    console.warn(`⚠️  Erro ao carregar ${envFile}: ${error.message}`);
                }
            }
        }
    }

    // Alterar ambiente atual
    switchEnvironment(environmentName) {
        if (!this.environments.has(environmentName)) {
            throw new Error(`Ambiente não encontrado: ${environmentName}`);
        }
        
        const previousEnv = this.currentEnvironment;
        this.currentEnvironment = environmentName;
        
        console.log(`🔄 Ambiente alterado: ${previousEnv} → ${environmentName}`);
        
        // Recarregar variáveis específicas do ambiente
        this.loadEnvironmentVariables();
        
        // Salvar configuração
        this.saveConfiguration();
        
        return this.getCurrentConfig();
    }

    // Obter configuração do ambiente atual
    getCurrentConfig() {
        return this.environments.get(this.currentEnvironment) || {};
    }

    // Obter configuração específica de um ambiente
    getEnvironmentConfig(environmentName) {
        return this.environments.get(environmentName) || null;
    }

    // Obter valor de configuração
    getConfig(key, defaultValue = null) {
        const config = this.getCurrentConfig();
        return this.getNestedValue(config, key) || defaultValue;
    }

    // Definir valor de configuração
    setConfig(key, value, environmentName = null) {
        const targetEnv = environmentName || this.currentEnvironment;
        
        if (!this.environments.has(targetEnv)) {
            throw new Error(`Ambiente não encontrado: ${targetEnv}`);
        }
        
        const config = this.environments.get(targetEnv);
        this.setNestedValue(config, key, value);
        
        console.log(`⚙️  Configuração definida: ${key} = ${value} (${targetEnv})`);
        
        this.saveConfiguration();
    }

    // Criar novo ambiente
    createEnvironment(name, baseConfig = null, baseEnvironment = 'development') {
        if (this.environments.has(name)) {
            throw new Error(`Ambiente já existe: ${name}`);
        }
        
        let config;
        
        if (baseConfig) {
            config = { ...baseConfig, name: name };
        } else {
            const base = this.environments.get(baseEnvironment) || this.defaultEnvironments.development;
            config = JSON.parse(JSON.stringify(base)); // Deep copy
            config.name = name;
        }
        
        this.environments.set(name, config);
        
        console.log(`✅ Ambiente criado: ${name}`);
        
        this.saveConfiguration();
        return config;
    }

    // Remover ambiente
    removeEnvironment(name) {
        if (!this.environments.has(name)) {
            throw new Error(`Ambiente não encontrado: ${name}`);
        }
        
        if (name === this.currentEnvironment) {
            throw new Error('Não é possível remover o ambiente atual');
        }
        
        this.environments.delete(name);
        
        console.log(`🗑️  Ambiente removido: ${name}`);
        
        this.saveConfiguration();
    }

    // Listar ambientes
    listEnvironments() {
        console.log('📋 Ambientes disponíveis:');
        
        for (const [name, config] of this.environments) {
            const current = name === this.currentEnvironment ? ' (atual)' : '';
            const debug = config.debug ? '🐛' : '🚀';
            
            console.log(`  ${debug} ${name}${current}`);
            console.log(`    Debug: ${config.debug ? 'habilitado' : 'desabilitado'}`);
            console.log(`    Log Level: ${config.logging?.level || 'info'}`);
            console.log('');
        }
        
        return Array.from(this.environments.keys());
    }

    // Obter informações do ambiente atual
    getEnvironmentInfo() {
        const config = this.getCurrentConfig();
        
        const info = {
            name: this.currentEnvironment,
            config: config,
            variables: Object.fromEntries(this.environmentVariables),
            system: {
                platform: process.platform,
                arch: process.arch,
                nodeVersion: process.version,
                pid: process.pid,
                uptime: process.uptime()
            }
        };
        
        return info;
    }

    // Validar configuração
    validateEnvironment(environmentName = null) {
        const targetEnv = environmentName || this.currentEnvironment;
        const config = this.environments.get(targetEnv);
        
        if (!config) {
            return { valid: false, errors: [`Ambiente não encontrado: ${targetEnv}`] };
        }
        
        const errors = [];
        const warnings = [];
        
        // Validações básicas
        if (!config.name) {
            errors.push('Nome do ambiente não definido');
        }
        
        if (typeof config.debug !== 'boolean') {
            warnings.push('Flag de debug deve ser boolean');
        }
        
        // Validar logging
        if (config.logging) {
            const validLevels = ['debug', 'info', 'warn', 'error'];
            if (!validLevels.includes(config.logging.level)) {
                errors.push(`Nível de log inválido: ${config.logging.level}`);
            }
        }
        
        // Validar database (se existir)
        if (config.database) {
            if (!config.database.host) {
                errors.push('Host do banco de dados não definido');
            }
            
            if (!config.database.port || isNaN(config.database.port)) {
                errors.push('Porta do banco de dados inválida');
            }
        }
        
        const result = {
            valid: errors.length === 0,
            errors: errors,
            warnings: warnings
        };
        
        if (result.valid) {
            console.log(`✅ Ambiente '${targetEnv}' é válido`);
        } else {
            console.log(`❌ Ambiente '${targetEnv}' tem erros:`);
            errors.forEach(error => console.log(`  • ${error}`));
        }
        
        if (warnings.length > 0) {
            console.log(`⚠️  Avisos:`);
            warnings.forEach(warning => console.log(`  • ${warning}`));
        }
        
        return result;
    }

    // Comparar ambientes
    compareEnvironments(env1, env2) {
        const config1 = this.environments.get(env1);
        const config2 = this.environments.get(env2);
        
        if (!config1 || !config2) {
            throw new Error('Um ou ambos os ambientes não foram encontrados');
        }
        
        const differences = this.findDifferences(config1, config2);
        
        console.log(`🔍 Comparando ${env1} vs ${env2}:`);
        
        if (differences.length === 0) {
            console.log('  ✅ Ambientes são idênticos');
        } else {
            console.log(`  📊 ${differences.length} diferença(s) encontrada(s):`);
            differences.forEach(diff => {
                console.log(`    • ${diff.path}: "${diff.value1}" → "${diff.value2}"`);
            });
        }
        
        return differences;
    }

    // Clonar ambiente
    cloneEnvironment(sourceEnv, newName) {
        if (!this.environments.has(sourceEnv)) {
            throw new Error(`Ambiente fonte não encontrado: ${sourceEnv}`);
        }
        
        if (this.environments.has(newName)) {
            throw new Error(`Ambiente de destino já existe: ${newName}`);
        }
        
        const sourceConfig = this.environments.get(sourceEnv);
        const newConfig = JSON.parse(JSON.stringify(sourceConfig)); // Deep copy
        newConfig.name = newName;
        
        this.environments.set(newName, newConfig);
        
        console.log(`📋 Ambiente clonado: ${sourceEnv} → ${newName}`);
        
        this.saveConfiguration();
        return newConfig;
    }

    // Exportar configurações
    exportConfiguration(environmentName = null, format = 'json') {
        const config = environmentName ? 
            { [environmentName]: this.environments.get(environmentName) } :
            Object.fromEntries(this.environments);
        
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `quasar-env-${environmentName || 'all'}-${timestamp}`;
        
        let content;
        let extension;
        
        switch (format.toLowerCase()) {
            case 'json':
                content = JSON.stringify(config, null, 2);
                extension = 'json';
                break;
            case 'yaml':
                // Implementação básica de YAML
                content = this.convertToYAML(config);
                extension = 'yml';
                break;
            case 'dotenv':
                content = this.convertToDotEnv(config);
                extension = 'env';
                break;
            default:
                throw new Error(`Formato não suportado: ${format}`);
        }
        
        const outputPath = `${filename}.${extension}`;
        fs.writeFileSync(outputPath, content);
        
        console.log(`📄 Configurações exportadas: ${outputPath}`);
        return outputPath;
    }

    // Salvar configurações
    saveConfiguration() {
        const configData = {
            current: this.currentEnvironment,
            environments: Object.fromEntries(this.environments),
            lastModified: new Date().toISOString()
        };
        
        // Garantir que o diretório existe
        const configDir = path.dirname(this.configPath);
        if (!fs.existsSync(configDir)) {
            fs.mkdirSync(configDir, { recursive: true });
        }
        
        fs.writeFileSync(this.configPath, JSON.stringify(configData, null, 2));
        
        console.log(`💾 Configurações salvas: ${this.configPath}`);
    }

    // Métodos auxiliares
    getNestedValue(obj, path) {
        return path.split('.').reduce((current, key) => current && current[key], obj);
    }

    setNestedValue(obj, path, value) {
        const keys = path.split('.');
        const lastKey = keys.pop();
        const target = keys.reduce((current, key) => {
            if (!current[key]) current[key] = {};
            return current[key];
        }, obj);
        target[lastKey] = value;
    }

    findDifferences(obj1, obj2, path = '') {
        const differences = [];
        
        const keys = new Set([...Object.keys(obj1 || {}), ...Object.keys(obj2 || {})]);
        
        for (const key of keys) {
            const currentPath = path ? `${path}.${key}` : key;
            const val1 = obj1 && obj1[key];
            const val2 = obj2 && obj2[key];
            
            if (typeof val1 === 'object' && typeof val2 === 'object' && val1 !== null && val2 !== null) {
                differences.push(...this.findDifferences(val1, val2, currentPath));
            } else if (val1 !== val2) {
                differences.push({
                    path: currentPath,
                    value1: val1,
                    value2: val2
                });
            }
        }
        
        return differences;
    }

    convertToYAML(obj, indent = 0) {
        const spaces = '  '.repeat(indent);
        let yaml = '';
        
        for (const [key, value] of Object.entries(obj)) {
            if (typeof value === 'object' && value !== null) {
                yaml += `${spaces}${key}:\n`;
                yaml += this.convertToYAML(value, indent + 1);
            } else {
                yaml += `${spaces}${key}: ${value}\n`;
            }
        }
        
        return yaml;
    }

    convertToDotEnv(config) {
        const lines = [];
        
        const flatten = (obj, prefix = '') => {
            for (const [key, value] of Object.entries(obj)) {
                const envKey = prefix ? `${prefix}_${key}`.toUpperCase() : key.toUpperCase();
                
                if (typeof value === 'object' && value !== null) {
                    flatten(value, envKey);
                } else {
                    lines.push(`${envKey}=${value}`);
                }
            }
        };
        
        for (const [envName, envConfig] of Object.entries(config)) {
            lines.push(`# Environment: ${envName}`);
            flatten(envConfig, `QUASAR_${envName}`.toUpperCase());
            lines.push('');
        }
        
        return lines.join('\n');
    }
}

module.exports = QuasarEnvironmentManager;