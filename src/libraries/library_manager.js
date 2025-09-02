/**
 * Quasar Library Manager
 * Sistema para criação, distribuição e gerenciamento de bibliotecas Quasar
 */

const fs = require('fs');
const path = require('path');

class QuasarLibraryManager {
    constructor() {
        this.libraryPaths = [
            path.join(process.cwd(), 'quasar_modules'),
            path.join(process.env.HOME || process.env.USERPROFILE, '.quasar', 'libraries'),
            path.join(__dirname, '..', 'stdlib')
        ];
        this.loadedLibraries = new Map();
        this.libraryCache = new Map();
    }

    // Carregar biblioteca
    loadLibrary(libraryName, version = 'latest') {
        try {
            const cacheKey = `${libraryName}@${version}`;
            
            // Verificar cache
            if (this.libraryCache.has(cacheKey)) {
                return this.libraryCache.get(cacheKey);
            }
            
            const libraryPath = this.findLibrary(libraryName, version);
            
            if (!libraryPath) {
                throw new Error(`Biblioteca '${libraryName}' não encontrada`);
            }
            
            const library = this.parseLibrary(libraryPath);
            
            // Cache da biblioteca
            this.libraryCache.set(cacheKey, library);
            this.loadedLibraries.set(libraryName, library);
            
            console.log(`📚 Biblioteca ${libraryName}@${library.version} carregada`);
            return library;
            
        } catch (error) {
            throw new Error(`Erro ao carregar biblioteca ${libraryName}: ${error.message}`);
        }
    }

    // Encontrar biblioteca nos caminhos
    findLibrary(libraryName, version) {
        for (const basePath of this.libraryPaths) {
            const libraryPath = path.join(basePath, libraryName);
            
            if (fs.existsSync(libraryPath)) {
                const configPath = path.join(libraryPath, 'package.quasar');
                
                if (fs.existsSync(configPath)) {
                    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
                    
                    // Verificar versão
                    if (version === 'latest' || config.version === version) {
                        return libraryPath;
                    }
                }
            }
        }
        
        return null;
    }

    // Analisar estrutura da biblioteca
    parseLibrary(libraryPath) {
        const configPath = path.join(libraryPath, 'package.quasar');
        
        if (!fs.existsSync(configPath)) {
            throw new Error('package.quasar não encontrado na biblioteca');
        }
        
        const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        
        const library = {
            name: config.name,
            version: config.version,
            description: config.description,
            author: config.author,
            license: config.license,
            main: config.main,
            exports: {},
            functions: {},
            classes: {},
            constants: {},
            dependencies: config.dependencies || {},
            path: libraryPath
        };
        
        // Carregar arquivo principal
        const mainPath = path.join(libraryPath, config.main || 'main.qsr');
        
        if (fs.existsSync(mainPath)) {
            library.source = fs.readFileSync(mainPath, 'utf8');
            library.exports = this.parseExports(library.source);
        }
        
        // Carregar metadados adicionais
        this.loadLibraryMetadata(library);
        
        return library;
    }

    // Extrair exports do código fonte
    parseExports(sourceCode) {
        const exports = {
            functions: [],
            classes: [],
            constants: [],
            types: []
        };
        
        const lines = sourceCode.split('\n');
        
        for (const line of lines) {
            const trimmed = line.trim();
            
            // Funções exportadas
            if (trimmed.startsWith('orbit ')) {
                const match = trimmed.match(/orbit\s+(\w+)\s*\(/);
                if (match) {
                    exports.functions.push({
                        name: match[1],
                        line: line,
                        exported: true
                    });
                }
            }
            
            // Classes exportadas
            if (trimmed.startsWith('galaxy ')) {
                const match = trimmed.match(/galaxy\s+(\w+)/);
                if (match) {
                    exports.classes.push({
                        name: match[1],
                        line: line,
                        exported: true
                    });
                }
            }
            
            // Constantes exportadas
            if (trimmed.startsWith('star ')) {
                const match = trimmed.match(/star\s+(\w+)\s*=/);
                if (match) {
                    exports.constants.push({
                        name: match[1],
                        line: line,
                        exported: true
                    });
                }
            }
        }
        
        return exports;
    }

    // Carregar metadados da biblioteca
    loadLibraryMetadata(library) {
        const metadataPath = path.join(library.path, 'metadata.json');
        
        if (fs.existsSync(metadataPath)) {
            const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
            
            library.metadata = {
                tags: metadata.tags || [],
                categories: metadata.categories || [],
                keywords: metadata.keywords || [],
                compatibility: metadata.compatibility || [],
                performance: metadata.performance || {},
                documentation: metadata.documentation || {}
            };
        }
    }

    // Criar nova biblioteca
    createLibrary(name, options = {}) {
        try {
            const libraryPath = path.join(process.cwd(), name);
            
            if (fs.existsSync(libraryPath)) {
                throw new Error(`Biblioteca '${name}' já existe`);
            }
            
            // Criar estrutura
            const structure = [
                '',
                'src',
                'tests',
                'docs',
                'examples',
                '.quasar'
            ];
            
            structure.forEach(dir => {
                const dirPath = path.join(libraryPath, dir);
                fs.mkdirSync(dirPath, { recursive: true });
            });
            
            // Criar package.quasar
            const packageConfig = {
                name: name,
                version: options.version || '1.0.0',
                description: options.description || `Biblioteca Quasar: ${name}`,
                author: options.author || '',
                license: options.license || 'MIT',
                main: 'src/main.qsr',
                keywords: options.keywords || [],
                dependencies: {},
                devDependencies: {},
                scripts: {
                    test: 'quasar test',
                    build: 'quasar build',
                    lint: 'quasar lint',
                    docs: 'quasar docs generate'
                },
                quasar: {
                    minVersion: '1.0.0',
                    features: options.features || []
                }
            };
            
            fs.writeFileSync(
                path.join(libraryPath, 'package.quasar'),
                JSON.stringify(packageConfig, null, 2)
            );
            
            // Criar arquivo principal
            const mainContent = this.generateMainTemplate(name, options);
            fs.writeFileSync(
                path.join(libraryPath, 'src', 'main.qsr'),
                mainContent
            );
            
            // Criar metadata
            const metadata = {
                tags: options.tags || [],
                categories: options.categories || ['utility'],
                keywords: options.keywords || [],
                compatibility: ['quasar-1.0+'],
                performance: {
                    complexity: 'O(1)',
                    memoryUsage: 'low'
                },
                documentation: {
                    readme: 'README.md',
                    examples: 'examples/',
                    api: 'docs/api.md'
                }
            };
            
            fs.writeFileSync(
                path.join(libraryPath, 'metadata.json'),
                JSON.stringify(metadata, null, 2)
            );
            
            // Criar README
            const readme = this.generateReadmeTemplate(name, options);
            fs.writeFileSync(path.join(libraryPath, 'README.md'), readme);
            
            // Criar exemplo
            const example = this.generateExampleTemplate(name);
            fs.writeFileSync(path.join(libraryPath, 'examples', 'basic.qsr'), example);
            
            // Criar teste
            const test = this.generateTestTemplate(name);
            fs.writeFileSync(path.join(libraryPath, 'tests', 'test_main.qsr'), test);
            
            console.log(`📚 Biblioteca ${name} criada com sucesso em ${libraryPath}`);
            return true;
            
        } catch (error) {
            console.error(`❌ Erro ao criar biblioteca: ${error.message}`);
            return false;
        }
    }

    // Templates para geração de código
    generateMainTemplate(name, options) {
        return `# ${name} - Biblioteca Quasar
# ${options.description || `Biblioteca ${name} para linguagem Quasar`}

# Exportar funções principais
orbit init():
    emit "Biblioteca ${name} inicializada"

orbit get_version():
    warp "${options.version || '1.0.0'}"

orbit hello(nome):
    warp "Olá " + nome + " da biblioteca ${name}!"

# Constantes da biblioteca
star LIBRARY_NAME = "${name}"
star VERSION = "${options.version || '1.0.0'}"

# Classe principal (se necessário)
galaxy ${name.charAt(0).toUpperCase() + name.slice(1)}Manager:
    orbit init():
        self.initialized = energy
        
    orbit process(data):
        # Implementar lógica aqui
        warp data

# Inicializar biblioteca automaticamente
init()
`;
    }

    generateReadmeTemplate(name, options) {
        return `# ${name}

${options.description || `Biblioteca Quasar para ${name}`}

## Instalação

\`\`\`bash
qpm install ${name}
\`\`\`

## Uso Básico

\`\`\`quasar
quantum ${name}

# Usar funções da biblioteca
star resultado = hello("Mundo")
emit resultado

# Usar classes
star manager = ${name.charAt(0).toUpperCase() + name.slice(1)}Manager()
star dados = manager.process("exemplo")
emit dados
\`\`\`

## API

### Funções

- \`hello(nome)\` - Retorna saudação personalizada
- \`get_version()\` - Retorna versão da biblioteca
- \`init()\` - Inicializa a biblioteca

### Classes

- \`${name.charAt(0).toUpperCase() + name.slice(1)}Manager\` - Classe principal para gerenciamento

### Constantes

- \`LIBRARY_NAME\` - Nome da biblioteca
- \`VERSION\` - Versão atual

## Exemplos

Veja a pasta \`examples/\` para exemplos completos.

## Testes

\`\`\`bash
qpm test
\`\`\`

## Licença

${options.license || 'MIT'}
`;
    }

    generateExampleTemplate(name) {
        return `# Exemplo básico da biblioteca ${name}

quantum ${name}

# Testar função básica
star mensagem = hello("Usuário")
emit mensagem

# Testar classe
star manager = ${name.charAt(0).toUpperCase() + name.slice(1)}Manager()
star resultado = manager.process("dados de exemplo")
emit resultado

# Verificar versão
star version = get_version()
emit "Versão da biblioteca: " + version
`;
    }

    generateTestTemplate(name) {
        return `# Testes para biblioteca ${name}

quantum ${name}

# Teste função hello
star resultado_hello = hello("Teste")
nebula resultado_hello == "Olá Teste da biblioteca ${name}!":
    emit "✅ Teste hello passou"
comet:
    emit "❌ Teste hello falhou"

# Teste get_version
star version = get_version()
nebula version != space:
    emit "✅ Teste get_version passou"
comet:
    emit "❌ Teste get_version falhou"

# Teste classe
star manager = ${name.charAt(0).toUpperCase() + name.slice(1)}Manager()
star dados_teste = "exemplo"
star resultado_process = manager.process(dados_teste)

nebula resultado_process == dados_teste:
    emit "✅ Teste classe passou"
comet:
    emit "❌ Teste classe falhou"

emit "🧪 Testes da biblioteca ${name} concluídos"
`;
    }

    // Listar bibliotecas disponíveis
    listLibraries() {
        const libraries = [];
        
        for (const basePath of this.libraryPaths) {
            if (fs.existsSync(basePath)) {
                const items = fs.readdirSync(basePath, { withFileTypes: true });
                
                for (const item of items) {
                    if (item.isDirectory()) {
                        const libraryPath = path.join(basePath, item.name);
                        const configPath = path.join(libraryPath, 'package.quasar');
                        
                        if (fs.existsSync(configPath)) {
                            try {
                                const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
                                libraries.push({
                                    name: config.name,
                                    version: config.version,
                                    description: config.description,
                                    path: libraryPath,
                                    loaded: this.loadedLibraries.has(config.name)
                                });
                            } catch (error) {
                                // Ignorar bibliotecas com configuração inválida
                            }
                        }
                    }
                }
            }
        }
        
        return libraries;
    }

    // Obter informações de uma biblioteca
    getLibraryInfo(libraryName) {
        const library = this.loadedLibraries.get(libraryName);
        
        if (!library) {
            const libraryPath = this.findLibrary(libraryName);
            if (libraryPath) {
                return this.parseLibrary(libraryPath);
            }
            return null;
        }
        
        return library;
    }

    // Descarregar biblioteca
    unloadLibrary(libraryName) {
        if (this.loadedLibraries.has(libraryName)) {
            this.loadedLibraries.delete(libraryName);
            
            // Limpar cache relacionado
            for (const [key, value] of this.libraryCache.entries()) {
                if (key.startsWith(libraryName + '@')) {
                    this.libraryCache.delete(key);
                }
            }
            
            console.log(`📚 Biblioteca ${libraryName} descarregada`);
            return true;
        }
        
        return false;
    }

    // Validar biblioteca
    validateLibrary(libraryPath) {
        const errors = [];
        const warnings = [];
        
        // Verificar package.quasar
        const configPath = path.join(libraryPath, 'package.quasar');
        if (!fs.existsSync(configPath)) {
            errors.push('package.quasar não encontrado');
            return { errors, warnings, valid: false };
        }
        
        try {
            const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
            
            // Campos obrigatórios
            const required = ['name', 'version', 'main'];
            for (const field of required) {
                if (!config[field]) {
                    errors.push(`Campo obrigatório ausente: ${field}`);
                }
            }
            
            // Verificar arquivo principal
            const mainPath = path.join(libraryPath, config.main || 'main.qsr');
            if (!fs.existsSync(mainPath)) {
                errors.push(`Arquivo principal não encontrado: ${config.main}`);
            }
            
            // Verificar estrutura recomendada
            const recommendedDirs = ['tests', 'docs', 'examples'];
            for (const dir of recommendedDirs) {
                if (!fs.existsSync(path.join(libraryPath, dir))) {
                    warnings.push(`Diretório recomendado ausente: ${dir}`);
                }
            }
            
        } catch (error) {
            errors.push(`Erro ao ler package.quasar: ${error.message}`);
        }
        
        return {
            errors,
            warnings,
            valid: errors.length === 0
        };
    }
}

module.exports = QuasarLibraryManager;