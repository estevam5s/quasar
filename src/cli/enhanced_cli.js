#!/usr/bin/env node

/**
 * Quasar Enhanced CLI
 * Interface de linha de comando aprimorada para linguagem Quasar
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { spawn } = require('child_process');

class QuasarEnhancedCLI {
    constructor() {
        this.commands = {
            'run': this.runScript.bind(this),
            'repl': this.startRepl.bind(this),
            'build': this.buildProject.bind(this),
            'test': this.runTests.bind(this),
            'lint': this.lintCode.bind(this),
            'format': this.formatCode.bind(this),
            'init': this.initProject.bind(this),
            'new': this.newProject.bind(this),
            'add': this.addDependency.bind(this),
            'remove': this.removeDependency.bind(this),
            'install': this.installDependencies.bind(this),
            'update': this.updateDependencies.bind(this),
            'publish': this.publishPackage.bind(this),
            'docs': this.generateDocs.bind(this),
            'serve': this.serveDocs.bind(this),
            'benchmark': this.runBenchmark.bind(this),
            'profile': this.profileCode.bind(this),
            'analyze': this.analyzeCode.bind(this),
            'check': this.checkCode.bind(this),
            'watch': this.watchFiles.bind(this),
            'debug': this.debugCode.bind(this),
            'config': this.manageConfig.bind(this),
            'clean': this.cleanProject.bind(this),
            'info': this.showInfo.bind(this),
            'version': this.showVersion.bind(this),
            'help': this.showHelp.bind(this)
        };
        
        this.config = this.loadConfig();
        this.projectRoot = this.findProjectRoot();
    }

    async run() {
        const args = process.argv.slice(2);
        
        if (args.length === 0) {
            this.showHelp();
            return;
        }
        
        const command = args[0];
        const handler = this.commands[command];
        
        if (!handler) {
            console.error(`❌ Comando desconhecido: ${command}`);
            console.log('Use "quasar help" para ver comandos disponíveis');
            process.exit(1);
        }
        
        try {
            await handler(args.slice(1));
        } catch (error) {
            console.error(`❌ Erro: ${error.message}`);
            process.exit(1);
        }
    }

    // Executar script
    async runScript(args) {
        if (args.length === 0) {
            console.error('❌ Especifique um arquivo para executar');
            return;
        }
        
        const scriptPath = args[0];
        const scriptArgs = args.slice(1);
        
        if (!fs.existsSync(scriptPath)) {
            console.error(`❌ Arquivo não encontrado: ${scriptPath}`);
            return;
        }
        
        console.log(`🚀 Executando ${scriptPath}...`);
        
        // Usar o interpretador principal
        const interpreterPath = path.join(__dirname, '..', '..', 'index.js');
        const child = spawn('node', [interpreterPath, scriptPath, ...scriptArgs], {
            stdio: 'inherit',
            env: { ...process.env, QUASAR_CLI: 'true' }
        });
        
        child.on('close', (code) => {
            if (code !== 0) {
                console.error(`❌ Erro na execução (código: ${code})`);
                process.exit(code);
            }
        });
    }

    // Iniciar REPL
    async startRepl(args) {
        console.log('🌌 Iniciando Quasar REPL...');
        
        const interpreterPath = path.join(__dirname, '..', '..', 'index.js');
        const replArgs = ['--interactive', ...args];
        
        const child = spawn('node', [interpreterPath, ...replArgs], {
            stdio: 'inherit',
            env: { ...process.env, QUASAR_CLI: 'true', QUASAR_REPL: 'true' }
        });
        
        child.on('close', (code) => {
            console.log('👋 REPL encerrado');
            process.exit(code);
        });
    }

    // Construir projeto
    async buildProject(args) {
        console.log('🔨 Construindo projeto...');
        
        const buildConfig = this.getBuildConfig(args);
        
        // Verificar estrutura do projeto
        if (!this.projectRoot) {
            console.error('❌ Não foi possível encontrar um projeto Quasar');
            return;
        }
        
        // Criar diretório de build
        const buildDir = path.join(this.projectRoot, 'build');
        if (!fs.existsSync(buildDir)) {
            fs.mkdirSync(buildDir, { recursive: true });
        }
        
        // Copiar arquivos fonte
        const srcDir = path.join(this.projectRoot, 'src');
        if (fs.existsSync(srcDir)) {
            await this.copyDirectory(srcDir, path.join(buildDir, 'src'));
        }
        
        // Gerar manifesto
        const manifest = {
            name: this.getProjectName(),
            version: this.getProjectVersion(),
            buildTime: new Date().toISOString(),
            config: buildConfig
        };
        
        fs.writeFileSync(
            path.join(buildDir, 'manifest.json'),
            JSON.stringify(manifest, null, 2)
        );
        
        console.log('✅ Build concluído com sucesso');
        console.log(`📁 Arquivos em: ${buildDir}`);
    }

    // Executar testes
    async runTests(args) {
        console.log('🧪 Executando testes...');
        
        const testDir = path.join(this.projectRoot || process.cwd(), 'tests');
        
        if (!fs.existsSync(testDir)) {
            console.log('⚠️  Diretório de testes não encontrado');
            return;
        }
        
        const testFiles = this.findTestFiles(testDir);
        
        if (testFiles.length === 0) {
            console.log('⚠️  Nenhum arquivo de teste encontrado');
            return;
        }
        
        console.log(`📋 Encontrados ${testFiles.length} arquivo(s) de teste`);
        
        let passed = 0;
        let failed = 0;
        
        for (const testFile of testFiles) {
            console.log(`\n🔍 Executando: ${path.basename(testFile)}`);
            
            try {
                const result = await this.runSingleTest(testFile);
                if (result.success) {
                    passed++;
                    console.log(`  ✅ Passou (${result.duration}ms)`);
                } else {
                    failed++;
                    console.log(`  ❌ Falhou: ${result.error}`);
                }
            } catch (error) {
                failed++;
                console.log(`  💥 Erro: ${error.message}`);
            }
        }
        
        console.log(`\n📊 Resultados:`);
        console.log(`  ✅ Passou: ${passed}`);
        console.log(`  ❌ Falhou: ${failed}`);
        console.log(`  📈 Taxa: ${((passed / (passed + failed)) * 100).toFixed(1)}%`);
        
        if (failed > 0) {
            process.exit(1);
        }
    }

    // Verificar e formatar código
    async lintCode(args) {
        console.log('🔍 Analisando código...');
        
        const files = args.length > 0 ? args : this.findQuasarFiles();
        
        for (const file of files) {
            console.log(`📄 Verificando: ${file}`);
            
            const issues = await this.lintFile(file);
            
            if (issues.length === 0) {
                console.log('  ✅ Nenhum problema encontrado');
            } else {
                console.log(`  ⚠️  ${issues.length} problema(s) encontrado(s):`);
                issues.forEach(issue => {
                    console.log(`    Linha ${issue.line}: ${issue.message} (${issue.severity})`);
                });
            }
        }
    }

    async formatCode(args) {
        console.log('✨ Formatando código...');
        
        const files = args.length > 0 ? args : this.findQuasarFiles();
        
        for (const file of files) {
            console.log(`📄 Formatando: ${file}`);
            
            const originalContent = fs.readFileSync(file, 'utf8');
            const formattedContent = await this.formatFile(originalContent);
            
            if (originalContent !== formattedContent) {
                fs.writeFileSync(file, formattedContent);
                console.log('  ✅ Formatado');
            } else {
                console.log('  ℹ️  Já está formatado');
            }
        }
    }

    // Inicializar projeto
    async initProject(args) {
        const projectName = args[0] || path.basename(process.cwd());
        
        console.log(`🌟 Inicializando projeto Quasar: ${projectName}`);
        
        // Criar package.quasar
        const packageConfig = {
            name: projectName,
            version: '1.0.0',
            description: '',
            main: 'src/main.qsr',
            scripts: {
                start: 'quasar run src/main.qsr',
                test: 'quasar test',
                build: 'quasar build',
                lint: 'quasar lint',
                format: 'quasar format'
            },
            dependencies: {},
            devDependencies: {}
        };
        
        fs.writeFileSync('package.quasar', JSON.stringify(packageConfig, null, 2));
        
        // Criar estrutura de diretórios
        const dirs = ['src', 'tests', 'docs', '.quasar'];
        dirs.forEach(dir => {
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
        });
        
        // Criar arquivo principal
        const mainContent = `# ${projectName}
# Programa principal

emit "Olá, Quasar!"
`;
        fs.writeFileSync(path.join('src', 'main.qsr'), mainContent);
        
        // Criar teste básico
        const testContent = `# Teste básico
emit "🧪 Executando testes básicos..."

# Implementar testes aqui
`;
        fs.writeFileSync(path.join('tests', 'test_main.qsr'), testContent);
        
        // Criar README
        const readmeContent = `# ${projectName}

Projeto criado com Quasar Language.

## Executar

\`\`\`bash
quasar run src/main.qsr
\`\`\`

## Testar

\`\`\`bash
quasar test
\`\`\`

## Build

\`\`\`bash
quasar build
\`\`\`
`;
        fs.writeFileSync('README.md', readmeContent);
        
        console.log('✅ Projeto inicializado com sucesso!');
        console.log('📂 Estrutura criada:');
        console.log('  📁 src/');
        console.log('  📁 tests/');
        console.log('  📁 docs/');
        console.log('  📄 package.quasar');
        console.log('  📄 README.md');
    }

    // Configuração
    async manageConfig(args) {
        const action = args[0];
        
        switch (action) {
            case 'set':
                if (args.length < 3) {
                    console.error('❌ Uso: quasar config set <chave> <valor>');
                    return;
                }
                this.config[args[1]] = args[2];
                this.saveConfig();
                console.log(`✅ ${args[1]} = ${args[2]}`);
                break;
                
            case 'get':
                if (args.length < 2) {
                    console.error('❌ Uso: quasar config get <chave>');
                    return;
                }
                console.log(this.config[args[1]] || 'undefined');
                break;
                
            case 'list':
                console.log('⚙️  Configurações:');
                for (const [key, value] of Object.entries(this.config)) {
                    console.log(`  ${key} = ${value}`);
                }
                break;
                
            default:
                console.log('❌ Ação inválida. Use: set, get, list');
        }
    }

    // Informações do sistema
    showInfo() {
        console.log('🌌 Informações do Sistema Quasar:');
        console.log('================================');
        console.log(`📍 Versão: 1.0.0`);
        console.log(`📂 Projeto: ${this.getProjectName() || 'Não detectado'}`);
        console.log(`🏠 Diretório: ${this.projectRoot || process.cwd()}`);
        console.log(`⚙️  Node.js: ${process.version}`);
        console.log(`💻 Plataforma: ${process.platform} ${process.arch}`);
        console.log(`🔧 Configurações: ${Object.keys(this.config).length} item(s)`);
    }

    showVersion() {
        console.log('🌌 Quasar Language v1.0.0');
    }

    showHelp() {
        console.log(`
🌌 QUASAR ENHANCED CLI
=====================

USAGE:
  quasar <command> [options]

PROJETO:
  init [nome]                 Inicializar novo projeto
  new <nome> [template]       Criar projeto com template
  build [--target=web|native] Construir projeto
  clean                       Limpar arquivos temporários

DESENVOLVIMENTO:
  run <arquivo>               Executar script
  repl                        Iniciar REPL interativo  
  watch [padrão]              Executar em modo watch
  debug <arquivo>             Executar em modo debug

QUALIDADE:
  test [padrão]               Executar testes
  lint [arquivos...]          Verificar código
  format [arquivos...]        Formatar código
  check                       Verificar projeto completo
  analyze                     Análise de código avançada

PACOTES:
  add <pacote>                Adicionar dependência
  remove <pacote>             Remover dependência
  install                     Instalar dependências
  update                      Atualizar dependências
  publish                     Publicar pacote

DOCUMENTAÇÃO:
  docs                        Gerar documentação
  serve                       Servir docs localmente

PERFORMANCE:
  benchmark [arquivo]         Executar benchmarks
  profile <arquivo>           Profile de performance

CONFIGURAÇÃO:
  config <set|get|list>       Gerenciar configurações
  info                        Informações do sistema
  version                     Mostrar versão
  help                        Mostrar esta ajuda

EXEMPLOS:
  quasar init meu-projeto     # Criar projeto
  quasar run src/main.qsr     # Executar script
  quasar test                 # Executar testes
  quasar build                # Construir projeto
  quasar add quasar-http      # Instalar pacote

Para mais informações: https://docs.quasar-lang.org
        `);
    }

    // Métodos auxiliares
    loadConfig() {
        const configPath = path.join(
            process.env.HOME || process.env.USERPROFILE,
            '.quasar',
            'config.json'
        );
        
        if (fs.existsSync(configPath)) {
            try {
                return JSON.parse(fs.readFileSync(configPath, 'utf8'));
            } catch (error) {
                console.warn('⚠️  Erro ao carregar configuração, usando padrões');
            }
        }
        
        return {
            editor: 'code',
            theme: 'dark',
            autoSave: true,
            linting: true,
            formatting: true
        };
    }

    saveConfig() {
        const configDir = path.join(
            process.env.HOME || process.env.USERPROFILE,
            '.quasar'
        );
        
        if (!fs.existsSync(configDir)) {
            fs.mkdirSync(configDir, { recursive: true });
        }
        
        const configPath = path.join(configDir, 'config.json');
        fs.writeFileSync(configPath, JSON.stringify(this.config, null, 2));
    }

    findProjectRoot() {
        let currentDir = process.cwd();
        
        while (currentDir !== path.dirname(currentDir)) {
            if (fs.existsSync(path.join(currentDir, 'package.quasar'))) {
                return currentDir;
            }
            currentDir = path.dirname(currentDir);
        }
        
        return null;
    }

    getProjectName() {
        if (!this.projectRoot) return null;
        
        const packagePath = path.join(this.projectRoot, 'package.quasar');
        if (fs.existsSync(packagePath)) {
            try {
                const config = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
                return config.name;
            } catch (error) {
                // Ignorar erro
            }
        }
        
        return path.basename(this.projectRoot);
    }

    getProjectVersion() {
        if (!this.projectRoot) return '1.0.0';
        
        const packagePath = path.join(this.projectRoot, 'package.quasar');
        if (fs.existsSync(packagePath)) {
            try {
                const config = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
                return config.version || '1.0.0';
            } catch (error) {
                // Ignorar erro
            }
        }
        
        return '1.0.0';
    }

    findQuasarFiles(dir = process.cwd()) {
        const files = [];
        
        const scan = (currentDir) => {
            const items = fs.readdirSync(currentDir, { withFileTypes: true });
            
            for (const item of items) {
                const fullPath = path.join(currentDir, item.name);
                
                if (item.isDirectory() && !item.name.startsWith('.') && item.name !== 'node_modules') {
                    scan(fullPath);
                } else if (item.isFile() && item.name.endsWith('.qsr')) {
                    files.push(fullPath);
                }
            }
        };
        
        scan(dir);
        return files;
    }

    async copyDirectory(src, dest) {
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest, { recursive: true });
        }
        
        const items = fs.readdirSync(src, { withFileTypes: true });
        
        for (const item of items) {
            const srcPath = path.join(src, item.name);
            const destPath = path.join(dest, item.name);
            
            if (item.isDirectory()) {
                await this.copyDirectory(srcPath, destPath);
            } else {
                fs.copyFileSync(srcPath, destPath);
            }
        }
    }

    getBuildConfig(args) {
        return {
            target: args.includes('--target=web') ? 'web' : 
                   args.includes('--target=native') ? 'native' : 'default',
            minify: args.includes('--minify'),
            sourcemap: args.includes('--sourcemap'),
            production: !args.includes('--dev')
        };
    }

    findTestFiles(testDir) {
        const files = [];
        
        const scan = (dir) => {
            const items = fs.readdirSync(dir, { withFileTypes: true });
            
            for (const item of items) {
                const fullPath = path.join(dir, item.name);
                
                if (item.isDirectory()) {
                    scan(fullPath);
                } else if (item.name.startsWith('test_') && item.name.endsWith('.qsr')) {
                    files.push(fullPath);
                }
            }
        };
        
        scan(testDir);
        return files;
    }

    async runSingleTest(testFile) {
        const startTime = Date.now();
        
        return new Promise((resolve) => {
            const interpreterPath = path.join(__dirname, '..', '..', 'index.js');
            const child = spawn('node', [interpreterPath, testFile], {
                stdio: ['pipe', 'pipe', 'pipe'],
                env: { ...process.env, QUASAR_TEST: 'true' }
            });
            
            let output = '';
            let error = '';
            
            child.stdout.on('data', (data) => {
                output += data.toString();
            });
            
            child.stderr.on('data', (data) => {
                error += data.toString();
            });
            
            child.on('close', (code) => {
                resolve({
                    success: code === 0,
                    duration: Date.now() - startTime,
                    output,
                    error: error || (code !== 0 ? 'Teste falhou' : null)
                });
            });
        });
    }

    async lintFile(file) {
        // Implementação básica de linting
        const content = fs.readFileSync(file, 'utf8');
        const issues = [];
        const lines = content.split('\n');
        
        lines.forEach((line, index) => {
            // Verificar linhas muito longas
            if (line.length > 120) {
                issues.push({
                    line: index + 1,
                    message: 'Linha muito longa (>120 caracteres)',
                    severity: 'warning'
                });
            }
            
            // Verificar espaços em branco no final
            if (line.endsWith(' ') || line.endsWith('\t')) {
                issues.push({
                    line: index + 1,
                    message: 'Espaços em branco no final da linha',
                    severity: 'info'
                });
            }
        });
        
        return issues;
    }

    async formatFile(content) {
        // Implementação básica de formatação
        const lines = content.split('\n');
        const formatted = [];
        
        for (const line of lines) {
            // Remover espaços no final
            const trimmed = line.trimEnd();
            formatted.push(trimmed);
        }
        
        return formatted.join('\n');
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    const cli = new QuasarEnhancedCLI();
    cli.run().catch(error => {
        console.error(`❌ Erro fatal: ${error.message}`);
        process.exit(1);
    });
}

module.exports = QuasarEnhancedCLI;