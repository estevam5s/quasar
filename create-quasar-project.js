#!/usr/bin/env node

/**
 * Create Quasar Project - CLI Tool
 * Gera estruturas completas de projeto para a linguagem Quasar
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Cores para terminal
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    dim: '\x1b[2m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m',
    white: '\x1b[37m'
};

// Função para colorir texto
function colorize(text, color) {
    return colors[color] + text + colors.reset;
}

// Interface readline
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Função para fazer perguntas
function ask(question) {
    return new Promise(resolve => {
        rl.question(question, answer => {
            resolve(answer.trim());
        });
    });
}

// Templates de projeto disponíveis
const PROJECT_TEMPLATES = {
    'basic': {
        name: 'Projeto Básico',
        description: 'Estrutura básica com main.qsr e configurações essenciais',
        files: ['main.qsr', 'README.md', '.gitignore', 'quasar.json']
    },
    'console-app': {
        name: 'Aplicação Console',
        description: 'Aplicação completa para linha de comando com menus e funcionalidades',
        files: ['main.qsr', 'src/', 'config/', 'docs/', 'tests/', 'README.md', '.gitignore', 'quasar.json']
    },
    'web-api': {
        name: 'API Web Quasar',
        description: 'API web com rotas, middlewares e estrutura modular',
        files: ['server.qsr', 'src/', 'routes/', 'middleware/', 'config/', 'docs/', 'tests/', 'README.md']
    },
    'data-analysis': {
        name: 'Análise de Dados',
        description: 'Projeto para análise de dados com CSV, estatísticas e relatórios',
        files: ['analyze.qsr', 'src/', 'data/', 'reports/', 'utils/', 'config/', 'README.md']
    },
    'game': {
        name: 'Jogo em Quasar',
        description: 'Estrutura para desenvolvimento de jogos com engine básica',
        files: ['game.qsr', 'src/', 'assets/', 'scenes/', 'entities/', 'utils/', 'README.md']
    },
    'full-stack': {
        name: 'Full Stack',
        description: 'Projeto completo com frontend, backend, banco de dados e APIs',
        files: ['index.qsr', 'frontend/', 'backend/', 'database/', 'api/', 'config/', 'docs/', 'tests/', 'README.md']
    }
};

class QuasarProjectGenerator {
    constructor() {
        this.projectName = '';
        this.projectType = '';
        this.projectPath = '';
        this.author = '';
        this.description = '';
        this.features = [];
    }

    // Exibe banner inicial
    showBanner() {
        console.log(colorize('\n🌟 ============================================== 🌟', 'cyan'));
        console.log(colorize('      📦 CREATE QUASAR PROJECT GENERATOR 📦      ', 'bright'));
        console.log(colorize('       Gerador Avançado de Projetos Quasar       ', 'cyan'));
        console.log(colorize('🌟 ============================================== 🌟\n', 'cyan'));
    }

    // Lista templates disponíveis
    showTemplates() {
        console.log(colorize('📋 TEMPLATES DISPONÍVEIS:', 'bright'));
        console.log(colorize('========================\n', 'bright'));
        
        Object.entries(PROJECT_TEMPLATES).forEach(([key, template], index) => {
            console.log(colorize(`${index + 1}. ${template.name}`, 'green'));
            console.log(colorize(`   Key: ${key}`, 'dim'));
            console.log(colorize(`   ${template.description}`, 'white'));
            console.log();
        });
    }

    // Coleta informações do projeto
    async collectProjectInfo() {
        console.log(colorize('📝 CONFIGURAÇÃO DO PROJETO', 'bright'));
        console.log(colorize('=========================\n', 'bright'));

        // Nome do projeto
        this.projectName = await ask(colorize('Digite o nome do projeto: ', 'cyan'));
        if (!this.projectName) {
            console.log(colorize('❌ Nome do projeto é obrigatório!', 'red'));
            process.exit(1);
        }

        // Tipo do projeto
        this.showTemplates();
        const templateKey = await ask(colorize('Digite o tipo de projeto (basic/console-app/web-api/data-analysis/game/full-stack): ', 'cyan'));
        
        if (!PROJECT_TEMPLATES[templateKey]) {
            console.log(colorize('❌ Template inválido! Usando template básico.', 'yellow'));
            this.projectType = 'basic';
        } else {
            this.projectType = templateKey;
        }

        // Autor
        this.author = await ask(colorize('Nome do autor (opcional): ', 'cyan')) || 'Quasar Developer';

        // Descrição
        this.description = await ask(colorize('Descrição do projeto (opcional): ', 'cyan')) || `Projeto ${this.projectName} em Quasar`;

        // Recursos adicionais
        const addFeatures = await ask(colorize('Adicionar recursos extras? (y/n): ', 'cyan'));
        if (addFeatures.toLowerCase() === 'y') {
            await this.selectFeatures();
        }

        this.projectPath = path.join(process.cwd(), this.projectName);
    }

    // Seleção de recursos extras
    async selectFeatures() {
        console.log(colorize('\n📦 RECURSOS OPCIONAIS:', 'bright'));
        console.log(colorize('===================\n', 'bright'));

        const availableFeatures = [
            'testing',      // Framework de testes
            'linting',      // Linting e formatação
            'git-hooks',    // Git hooks pré-configurados
            'docker',       // Dockerização
            'ci-cd',        // CI/CD com GitHub Actions
            'docs',         // Documentação automática
            'logging',      // Sistema de logs
            'database'      // Integração com banco de dados
        ];

        for (const feature of availableFeatures) {
            const add = await ask(colorize(`Adicionar ${feature}? (y/n): `, 'yellow'));
            if (add.toLowerCase() === 'y') {
                this.features.push(feature);
            }
        }
    }

    // Cria estrutura do projeto
    async generateProject() {
        console.log(colorize(`\n🚀 GERANDO PROJETO "${this.projectName}"...`, 'bright'));
        console.log(colorize('=====================================\n', 'bright'));

        // Criar diretório principal
        if (fs.existsSync(this.projectPath)) {
            console.log(colorize(`❌ Diretório "${this.projectName}" já existe!`, 'red'));
            process.exit(1);
        }

        fs.mkdirSync(this.projectPath, { recursive: true });
        console.log(colorize(`📁 Criado diretório: ${this.projectName}`, 'green'));

        // Gerar arquivos baseado no template
        await this.generateTemplate();

        // Aplicar recursos extras
        if (this.features.length > 0) {
            await this.applyFeatures();
        }

        // Finalizar
        this.showCompletionMessage();
    }

    // Gera arquivos do template
    async generateTemplate() {
        const template = PROJECT_TEMPLATES[this.projectType];
        
        console.log(colorize(`📋 Template: ${template.name}`, 'cyan'));
        console.log(colorize(`📝 ${template.description}\n`, 'dim'));

        // Gerar arquivos específicos do template
        switch(this.projectType) {
            case 'basic':
                await this.generateBasicProject();
                break;
            case 'console-app':
                await this.generateConsoleApp();
                break;
            case 'web-api':
                await this.generateWebAPI();
                break;
            case 'data-analysis':
                await this.generateDataAnalysis();
                break;
            case 'game':
                await this.generateGameProject();
                break;
            case 'full-stack':
                await this.generateFullStack();
                break;
        }
    }

    // Gera projeto básico
    async generateBasicProject() {
        // main.qsr
        const mainContent = this.getMainQuasarContent();
        this.writeFile('main.qsr', mainContent);

        // README.md
        const readmeContent = this.getReadmeContent();
        this.writeFile('README.md', readmeContent);

        // quasar.json
        const configContent = this.getConfigContent();
        this.writeFile('quasar.json', configContent);

        // .gitignore
        const gitignoreContent = this.getGitignoreContent();
        this.writeFile('.gitignore', gitignoreContent);
    }

    // Gera aplicação console
    async generateConsoleApp() {
        // Estrutura de diretórios
        this.createDir('src');
        this.createDir('src/modules');
        this.createDir('src/utils');
        this.createDir('config');
        this.createDir('docs');
        this.createDir('tests');

        // main.qsr
        const mainContent = `# 🖥️ ${this.projectName} - Aplicação Console
# ${this.description}
# Autor: ${this.author}

import src/app as App

emit "🚀 Iniciando ${this.projectName}..."
star app = App.create()
app.run()
`;
        this.writeFile('main.qsr', mainContent);

        // src/app.qsr
        const appContent = `# 📱 Aplicação Principal
# Sistema de menus e controle principal

import src/modules/menu as Menu
import src/modules/commands as Commands
import config/settings as Settings

galaxy App:
    orbit init():
        self.menu = Menu.create()
        self.commands = Commands.create()
        self.settings = Settings.load()
        self.running = energy
    
    orbit run():
        self.show_welcome()
        
        void self.running == energy:
            self.menu.show()
            star choice = self.menu.get_input()
            self.process_command(choice)
    
    orbit show_welcome():
        emit ""
        emit "🌟 ================================== 🌟"
        emit "         ${this.projectName.toUpperCase()}         "
        emit "    ${this.description}    "
        emit "🌟 ================================== 🌟"
        emit ""
    
    orbit process_command(command):
        nebula command == "exit":
            self.running = matter
            emit "👋 Saindo... Obrigado por usar ${this.projectName}!"
        nebula not command == "exit":
            self.commands.execute(command)

orbit create():
    warp App()
`;
        this.writeFile('src/app.qsr', appContent);

        // src/modules/menu.qsr
        const menuContent = `# 📋 Sistema de Menu
# Interface de usuário para aplicação console

galaxy Menu:
    orbit init():
        self.options = [
            "1. Opção 1",
            "2. Opção 2", 
            "3. Configurações",
            "0. Sair"
        ]
    
    orbit show():
        emit "📋 MENU PRINCIPAL:"
        star i = 0
        void i < length(self.options):
            emit self.options[i]
            i = i + 1
        emit ""
    
    orbit get_input():
        star choice = absorb("Digite sua opção: ")
        warp choice

orbit create():
    warp Menu()
`;
        this.writeFile('src/modules/menu.qsr', menuContent);

        // src/modules/commands.qsr
        const commandsContent = `# ⚡ Sistema de Comandos
# Processamento de comandos da aplicação

galaxy Commands:
    orbit init():
        self.handlers = {}
    
    orbit execute(command):
        emit "⚡ Executando comando: " + command
        # Implementar lógica dos comandos aqui

orbit create():
    warp Commands()
`;
        this.writeFile('src/modules/commands.qsr', commandsContent);

        // config/settings.qsr
        const settingsContent = `# ⚙️ Configurações da Aplicação

star APP_NAME = "${this.projectName}"
star APP_VERSION = "1.0.0"
star APP_AUTHOR = "${this.author}"
star DEBUG_MODE = energy

orbit load():
    star config = {}
    config["name"] = APP_NAME
    config["version"] = APP_VERSION
    config["author"] = APP_AUTHOR
    config["debug"] = DEBUG_MODE
    warp config
`;
        this.writeFile('config/settings.qsr', settingsContent);

        // Arquivos básicos
        this.writeFile('README.md', this.getConsoleAppReadme());
        this.writeFile('quasar.json', this.getConfigContent());
        this.writeFile('.gitignore', this.getGitignoreContent());
    }

    // Gera API Web
    async generateWebAPI() {
        this.createDir('src');
        this.createDir('src/controllers');
        this.createDir('src/middleware');
        this.createDir('src/models');
        this.createDir('routes');
        this.createDir('config');
        this.createDir('docs');
        this.createDir('tests');

        const serverContent = `# 🌐 ${this.projectName} - Web API Server
# API RESTful em Quasar
# Autor: ${this.author}

import src/app as App
import config/server as ServerConfig

emit "🚀 Iniciando servidor ${this.projectName}..."

star server = App.create_server()
star config = ServerConfig.load()

server.configure(config)
server.start()

emit "✅ Servidor rodando na porta " + str(config["port"])
`;
        this.writeFile('server.qsr', serverContent);

        // Outros arquivos da API...
        this.generateAPIFiles();
        this.writeFile('README.md', this.getAPIReadme());
        this.writeFile('quasar.json', this.getConfigContent());
    }

    // Gera projeto de análise de dados
    async generateDataAnalysis() {
        this.createDir('src');
        this.createDir('src/analysis');
        this.createDir('src/visualization');
        this.createDir('data');
        this.createDir('data/raw');
        this.createDir('data/processed');
        this.createDir('reports');
        this.createDir('utils');
        this.createDir('config');

        const analyzeContent = `# 📊 ${this.projectName} - Análise de Dados
# Sistema completo de análise de dados em Quasar
# Autor: ${this.author}

import src/analysis/data_processor as DataProcessor
import src/analysis/statistics as Statistics
import src/visualization/charts as Charts
import config/analysis_config as Config

emit "📊 Iniciando análise de dados - ${this.projectName}"

star processor = DataProcessor.create()
star stats = Statistics.create()
star charts = Charts.create()
star config = Config.load()

# Carregar dados
star data = processor.load_csv("data/raw/dataset.csv")
emit "📁 Dados carregados: " + str(length(data)) + " registros"

# Análise estatística
star analysis = stats.analyze(data)
stats.show_summary(analysis)

# Gerar relatório
star report = processor.generate_report(analysis)
processor.save_report(report, "reports/analysis_report.txt")

emit "✅ Análise concluída! Relatório salvo em reports/"
`;
        this.writeFile('analyze.qsr', analyzeContent);

        this.generateDataAnalysisFiles();
        this.writeFile('README.md', this.getDataAnalysisReadme());
    }

    // Gera projeto de jogo
    async generateGameProject() {
        this.createDir('src');
        this.createDir('src/engine');
        this.createDir('src/scenes');
        this.createDir('src/entities');
        this.createDir('src/systems');
        this.createDir('assets');
        this.createDir('assets/sprites');
        this.createDir('assets/sounds');
        this.createDir('utils');

        const gameContent = `# 🎮 ${this.projectName} - Game Engine
# Engine de jogo em Quasar
# Autor: ${this.author}

import src/engine/game_engine as Engine
import src/scenes/main_scene as MainScene

emit "🎮 Iniciando jogo: ${this.projectName}"

star engine = Engine.create()
star main_scene = MainScene.create()

engine.add_scene("main", main_scene)
engine.set_current_scene("main")

emit "🚀 Engine inicializada!"
engine.start()
`;
        this.writeFile('game.qsr', gameContent);

        this.generateGameFiles();
        this.writeFile('README.md', this.getGameReadme());
    }

    // Gera projeto full-stack
    async generateFullStack() {
        // Frontend
        this.createDir('frontend');
        this.createDir('frontend/src');
        this.createDir('frontend/components');
        this.createDir('frontend/pages');
        this.createDir('frontend/assets');

        // Backend
        this.createDir('backend');
        this.createDir('backend/src');
        this.createDir('backend/controllers');
        this.createDir('backend/models');
        this.createDir('backend/middleware');

        // Database
        this.createDir('database');
        this.createDir('database/migrations');
        this.createDir('database/seeds');

        // API
        this.createDir('api');
        this.createDir('api/routes');
        this.createDir('api/schemas');

        // Config e outros
        this.createDir('config');
        this.createDir('docs');
        this.createDir('tests');

        const indexContent = `# 🌐 ${this.projectName} - Full Stack Application
# Aplicação completa Frontend + Backend + Database
# Autor: ${this.author}

import backend/server as BackendServer
import frontend/app as FrontendApp
import database/connection as Database

emit "🚀 Iniciando aplicação full-stack: ${this.projectName}"

# Inicializar database
star db = Database.connect()
emit "💾 Database conectado"

# Inicializar backend
star backend = BackendServer.create()
backend.configure_database(db)
backend.start()
emit "⚡ Backend iniciado"

# Inicializar frontend
star frontend = FrontendApp.create()
frontend.connect_to_backend(backend)
frontend.start()
emit "🖥️ Frontend iniciado"

emit "✅ Aplicação full-stack rodando!"
`;
        this.writeFile('index.qsr', indexContent);

        this.generateFullStackFiles();
        this.writeFile('README.md', this.getFullStackReadme());
    }

    // Aplica recursos extras
    async applyFeatures() {
        console.log(colorize('\n📦 Aplicando recursos extras...', 'bright'));

        for (const feature of this.features) {
            switch(feature) {
                case 'testing':
                    await this.addTestingFramework();
                    break;
                case 'linting':
                    await this.addLinting();
                    break;
                case 'git-hooks':
                    await this.addGitHooks();
                    break;
                case 'docker':
                    await this.addDocker();
                    break;
                case 'ci-cd':
                    await this.addCICD();
                    break;
                case 'docs':
                    await this.addDocumentation();
                    break;
                case 'logging':
                    await this.addLogging();
                    break;
                case 'database':
                    await this.addDatabase();
                    break;
            }
        }
    }

    // Recursos extras - Testing
    async addTestingFramework() {
        this.createDir('tests');
        this.createDir('tests/unit');
        this.createDir('tests/integration');

        const testRunnerContent = `# 🧪 Test Runner para ${this.projectName}
# Framework de testes em Quasar

import tests/test_framework as TestFramework

star runner = TestFramework.create()

# Executar todos os testes
runner.discover_tests("tests/")
runner.run_all()
runner.show_results()
`;
        this.writeFile('run_tests.qsr', testRunnerContent);

        const testFrameworkContent = `# 🧪 Framework de Testes Quasar

galaxy TestFramework:
    orbit init():
        self.tests = []
        self.results = []
    
    orbit discover_tests(directory):
        # Descobrir arquivos de teste
        emit "🔍 Descobrindo testes em: " + directory
    
    orbit run_all():
        emit "🧪 Executando todos os testes..."
    
    orbit show_results():
        emit "📊 Resultados dos testes..."

orbit create():
    warp TestFramework()
`;
        this.writeFile('tests/test_framework.qsr', testFrameworkContent);

        console.log(colorize('✅ Framework de testes adicionado', 'green'));
    }

    // Recursos extras - Docker
    async addDocker() {
        const dockerfileContent = `# Dockerfile para ${this.projectName}
FROM node:18-alpine

WORKDIR /app

# Copiar arquivos do projeto
COPY . .

# Instalar dependências (se houver)
# RUN npm install

# Expor porta (se aplicável)
EXPOSE 3000

# Comando para executar a aplicação
CMD ["node", "index.js", "main.qsr"]
`;
        this.writeFile('Dockerfile', dockerfileContent);

        const dockerComposeContent = `version: '3.8'

services:
  ${this.projectName.toLowerCase()}:
    build: .
    ports:
      - "3000:3000"
    volumes:
      - .:/app
    environment:
      - NODE_ENV=development
`;
        this.writeFile('docker-compose.yml', dockerComposeContent);

        console.log(colorize('✅ Docker configurado', 'green'));
    }

    // Recursos extras - CI/CD
    async addCICD() {
        this.createDir('.github');
        this.createDir('.github/workflows');

        const ciContent = `name: Quasar CI/CD

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm install
    
    - name: Run Quasar tests
      run: node index.js run_tests.qsr
    
    - name: Build project
      run: echo "Building ${this.projectName}..."
`;
        this.writeFile('.github/workflows/ci.yml', ciContent);

        console.log(colorize('✅ CI/CD configurado', 'green'));
    }

    // Funções utilitárias
    createDir(dirPath) {
        const fullPath = path.join(this.projectPath, dirPath);
        fs.mkdirSync(fullPath, { recursive: true });
        console.log(colorize(`📁 ${dirPath}/`, 'dim'));
    }

    writeFile(filePath, content) {
        const fullPath = path.join(this.projectPath, filePath);
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(colorize(`📄 ${filePath}`, 'green'));
    }

    // Templates de conteúdo
    getMainQuasarContent() {
        return `# 🌟 ${this.projectName}
# ${this.description}
# Autor: ${this.author}

emit "🚀 Iniciando ${this.projectName}..."
emit ""

# Seu código Quasar aqui
star mensagem = "Olá, mundo Quasar!"
emit mensagem

emit ""
emit "✅ ${this.projectName} executado com sucesso!"
`;
    }

    getReadmeContent() {
        return `# ${this.projectName}

${this.description}

## 📋 Informações

- **Autor:** ${this.author}
- **Linguagem:** Quasar
- **Template:** ${PROJECT_TEMPLATES[this.projectType].name}

## 🚀 Como executar

\`\`\`bash
node index.js main.qsr
\`\`\`

## 📖 Recursos

${this.features.length > 0 ? 
`### Recursos incluídos:
${this.features.map(f => `- ✅ ${f}`).join('\n')}` 
: '- Projeto básico Quasar'}

## 📚 Documentação

Para mais informações sobre a linguagem Quasar, consulte a documentação oficial.

---

Gerado com ❤️ pelo Create Quasar Project
`;
    }

    getConfigContent() {
        return JSON.stringify({
            name: this.projectName,
            version: "1.0.0",
            description: this.description,
            author: this.author,
            main: this.projectType === 'basic' ? 'main.qsr' : 
                  this.projectType === 'console-app' ? 'main.qsr' :
                  this.projectType === 'web-api' ? 'server.qsr' :
                  this.projectType === 'data-analysis' ? 'analyze.qsr' :
                  this.projectType === 'game' ? 'game.qsr' : 'index.qsr',
            type: this.projectType,
            features: this.features,
            quasar: {
                version: "^2.0.0"
            },
            scripts: {
                start: this.projectType === 'basic' ? 'node index.js main.qsr' : 
                       this.projectType === 'console-app' ? 'node index.js main.qsr' :
                       `node index.js ${this.getMainFile()}`,
                test: this.features.includes('testing') ? 'node index.js run_tests.qsr' : 'echo "No tests configured"'
            }
        }, null, 2);
    }

    getMainFile() {
        const mainFiles = {
            'basic': 'main.qsr',
            'console-app': 'main.qsr',
            'web-api': 'server.qsr',
            'data-analysis': 'analyze.qsr',
            'game': 'game.qsr',
            'full-stack': 'index.qsr'
        };
        return mainFiles[this.projectType] || 'main.qsr';
    }

    getGitignoreContent() {
        return `# Quasar Project - Git Ignore

# Arquivos temporários
*.tmp
*.temp
.temp/
temp/

# Logs
*.log
logs/

# Arquivos de sistema
.DS_Store
Thumbs.db

# Cache
.cache/
cache/

# Dependências (se aplicável)
node_modules/
npm-debug.log*

# Ambiente
.env
.env.local
.env.*.local

# Build/Dist
dist/
build/
out/

# IDE
.vscode/
.idea/
*.swp
*.swo

# Quasar específicos
.quasar/
quasar.cache
`;
    }

    // Templates específicos por tipo
    getConsoleAppReadme() {
        return `# ${this.projectName} - Aplicação Console

${this.description}

## 🖥️ Aplicação Console em Quasar

Esta é uma aplicação console completa com sistema de menus, comandos e configurações.

## 📁 Estrutura do Projeto

\`\`\`
${this.projectName}/
├── main.qsr                 # Entrada principal
├── src/
│   ├── app.qsr             # Aplicação principal
│   ├── modules/
│   │   ├── menu.qsr        # Sistema de menu
│   │   └── commands.qsr    # Processamento de comandos
│   └── utils/              # Utilitários
├── config/
│   └── settings.qsr        # Configurações
├── tests/                  # Testes
└── docs/                   # Documentação
\`\`\`

## 🚀 Executar

\`\`\`bash
node index.js main.qsr
\`\`\`

## ⚡ Funcionalidades

- ✅ Sistema de menus interativo
- ✅ Processamento de comandos
- ✅ Configurações centralizadas
- ✅ Estrutura modular
- ✅ Interface amigável

---

**Autor:** ${this.author}  
**Template:** Console Application  
`;
    }

    // Mensagem de conclusão
    showCompletionMessage() {
        console.log(colorize('\n🎉 ===================================== 🎉', 'green'));
        console.log(colorize('     ✅ PROJETO CRIADO COM SUCESSO!     ', 'bright'));
        console.log(colorize('🎉 ===================================== 🎉\n', 'green'));

        console.log(colorize('📋 RESUMO DO PROJETO:', 'bright'));
        console.log(colorize(`   Nome: ${this.projectName}`, 'white'));
        console.log(colorize(`   Tipo: ${PROJECT_TEMPLATES[this.projectType].name}`, 'white'));
        console.log(colorize(`   Autor: ${this.author}`, 'white'));
        console.log(colorize(`   Diretório: ${this.projectPath}`, 'white'));
        
        if (this.features.length > 0) {
            console.log(colorize(`   Recursos: ${this.features.join(', ')}`, 'white'));
        }

        console.log(colorize('\n🚀 PRÓXIMOS PASSOS:', 'bright'));
        console.log(colorize(`   cd ${this.projectName}`, 'cyan'));
        console.log(colorize(`   node index.js ${this.getMainFile()}`, 'cyan'));

        console.log(colorize('\n📚 COMANDOS ÚTEIS:', 'bright'));
        console.log(colorize('   npm start          # Executar projeto', 'yellow'));
        if (this.features.includes('testing')) {
            console.log(colorize('   npm test           # Executar testes', 'yellow'));
        }
        console.log(colorize('   git init           # Inicializar git', 'yellow'));

        console.log(colorize('\n🌟 Bom desenvolvimento com Quasar! 🌟\n', 'magenta'));
    }

    // Método principal
    async run() {
        try {
            this.showBanner();
            await this.collectProjectInfo();
            await this.generateProject();
        } catch (error) {
            console.log(colorize(`\n❌ Erro: ${error.message}`, 'red'));
            process.exit(1);
        } finally {
            rl.close();
        }
    }
}

// Execução principal
if (require.main === module) {
    const generator = new QuasarProjectGenerator();
    generator.run();
}

module.exports = QuasarProjectGenerator;
`;