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

    // Métodos de geração de arquivos específicos
    generateAPIFiles() {
        // Criar estrutura de API
        this.createDir('src/routes');
        this.createDir('src/middleware');
        this.createDir('src/models');
        this.createDir('src/controllers');
        this.createDir('src/utils');

        // Arquivo de rotas
        this.writeFile('src/routes/api_router.qsr', `# 🛣️ Roteador da API

star rotas = {
    "GET": {
        "/api/health": "health_check",
        "/api/users": "get_users",
        "/api/users/{id}": "get_user"
    },
    "POST": {
        "/api/users": "create_user"
    },
    "PUT": {
        "/api/users/{id}": "update_user"
    },
    "DELETE": {
        "/api/users/{id}": "delete_user"
    }
}

orbit registrar_rotas():
    emit "📝 Registrando rotas da API..."
    
orbit health_check():
    return {
        "status": "ok",
        "timestamp": "2024-01-01T00:00:00Z",
        "version": "1.0.0"
    }

orbit get_users():
    return [
        {"id": 1, "name": "João", "email": "joao@example.com"},
        {"id": 2, "name": "Maria", "email": "maria@example.com"}
    ]

orbit get_user(id):
    return {"id": id, "name": "Usuário " + str(id), "email": "user" + str(id) + "@example.com"}

orbit create_user(data):
    emit "🆕 Criando novo usuário..."
    return {"id": 3, "name": data["name"], "email": data["email"], "created": energy}

orbit update_user(id, data):
    emit "✏️ Atualizando usuário " + str(id)
    return {"id": id, "name": data["name"], "email": data["email"], "updated": energy}

orbit delete_user(id):
    emit "🗑️ Removendo usuário " + str(id)
    return {"deleted": energy, "id": id}`);

        // Middleware CORS
        this.writeFile('src/middleware/cors_middleware.qsr', `# 🌐 Middleware CORS

star cors_config = {
    "origin": "*",
    "methods": ["GET", "POST", "PUT", "DELETE"],
    "headers": ["Content-Type", "Authorization"]
}

orbit configurar():
    emit "🔧 Configurando CORS..."
    emit "   Origin: " + cors_config["origin"]
    emit "   Methods: " + str(cors_config["methods"])
    emit "   Headers: " + str(cors_config["headers"])

orbit aplicar_cors(request, response):
    response["Access-Control-Allow-Origin"] = cors_config["origin"]
    response["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE"
    response["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
    return response`);

        // Modelo de usuário
        this.writeFile('src/models/user.qsr', `# 👤 Modelo de Usuário

galaxy User:
    orbit init(id, name, email):
        self.id = id
        self.name = name
        self.email = email
        self.created_at = "2024-01-01T00:00:00Z"
        self.updated_at = "2024-01-01T00:00:00Z"
    
    orbit to_dict():
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "created_at": self.created_at,
            "updated_at": self.updated_at
        }
    
    orbit validate():
        nebula length(self.name) < 2:
            return matter
        nebula "@" not in self.email:
            return matter
        return energy

orbit create_user(data):
    star user = User(data["id"], data["name"], data["email"])
    nebula user.validate():
        return user
    comet:
        return space

orbit find_user_by_id(id):
    return User(id, "User " + str(id), "user" + str(id) + "@example.com")`);
    }

    generateDataAnalysisFiles() {
        // Criar estrutura de análise de dados
        this.createDir('src/analysis');
        this.createDir('src/data');
        this.createDir('src/visualization');
        this.createDir('src/utils');
        this.createDir('data/raw');
        this.createDir('data/processed');
        this.createDir('reports');

        // Carregador de dados
        this.writeFile('src/data/data_loader.qsr', `# 📂 Carregador de Dados

orbit carregar_csv(caminho):
    emit "📄 Carregando arquivo: " + caminho
    
    # Simulação de dados de vendas
    nebula "vendas" in caminho:
        return [
            {"id": 1, "produto": "Notebook", "valor": 2500.00, "mes": "2024-01", "categoria": "Eletrônicos"},
            {"id": 2, "produto": "Mouse", "valor": 50.00, "mes": "2024-01", "categoria": "Acessórios"},
            {"id": 3, "produto": "Teclado", "valor": 150.00, "mes": "2024-02", "categoria": "Acessórios"},
            {"id": 4, "produto": "Monitor", "valor": 800.00, "mes": "2024-02", "categoria": "Eletrônicos"},
            {"id": 5, "produto": "Smartphone", "valor": 1200.00, "mes": "2024-03", "categoria": "Eletrônicos"}
        ]
    
    return []

orbit validar_dados(dados):
    nebula length(dados) == 0:
        emit "⚠️ Aviso: Dataset vazio"
        return matter
    
    emit "✅ Dados válidos: " + str(length(dados)) + " registros"
    return energy`);

        // Processador de dados
        this.writeFile('src/data/data_processor.qsr', `# ⚙️ Processador de Dados

orbit limpar_dados(dados):
    emit "🧹 Limpando dados..."
    star dados_limpos = []
    star i = 0
    
    void i < length(dados):
        star registro = dados[i]
        nebula registro["valor"] > 0:
            dados_limpos.append(registro)
        i = i + 1
    
    emit "✅ Dados limpos: " + str(length(dados_limpos)) + "/" + str(length(dados)) + " registros válidos"
    return dados_limpos

orbit agregar_vendas_por_mes(dados):
    emit "📊 Agregando vendas por mês..."
    star agregado = {}
    star i = 0
    
    void i < length(dados):
        star registro = dados[i]
        star mes = registro["mes"]
        
        nebula mes not in agregado:
            agregado[mes] = {"total": 0, "quantidade": 0}
        
        agregado[mes]["total"] = agregado[mes]["total"] + registro["valor"]
        agregado[mes]["quantidade"] = agregado[mes]["quantidade"] + 1
        i = i + 1
    
    return agregado`);

        // Análise estatística
        this.writeFile('src/analysis/statistics.qsr', `# 📈 Análises Estatísticas

orbit calcular_estatisticas(dados):
    emit "📈 Calculando estatísticas descritivas..."
    
    star valores = []
    star total = 0
    star i = 0
    
    void i < length(dados):
        star valor = dados[i]["valor"]
        valores.append(valor)
        total = total + valor
        i = i + 1
    
    star media = total / length(dados)
    star maior = encontrar_maximo(valores)
    star menor = encontrar_minimo(valores)
    
    return {
        "total": total,
        "media": media,
        "media_mensal": total / 12,
        "maior_venda": maior,
        "menor_venda": menor
    }

orbit encontrar_maximo(lista):
    star maximo = lista[0]
    star i = 1
    
    void i < length(lista):
        nebula lista[i] > maximo:
            maximo = lista[i]
        i = i + 1
    
    return maximo

orbit encontrar_minimo(lista):
    star minimo = lista[0]
    star i = 1
    
    void i < length(lista):
        nebula lista[i] < minimo:
            minimo = lista[i]
        i = i + 1
    
    return minimo`);

        // Dados de exemplo
        this.writeFile('data/raw/vendas.csv', `id,produto,valor,mes,categoria
1,Notebook,2500.00,2024-01,Eletrônicos
2,Mouse,50.00,2024-01,Acessórios
3,Teclado,150.00,2024-02,Acessórios
4,Monitor,800.00,2024-02,Eletrônicos
5,Smartphone,1200.00,2024-03,Eletrônicos`);
    }

    generateGameFiles() {
        // Criar estrutura do jogo
        this.createDir('src/game');
        this.createDir('src/entities');
        this.createDir('src/systems');
        this.createDir('src/scenes');
        this.createDir('src/utils');
        this.createDir('assets/sprites');
        this.createDir('assets/sounds');

        // Engine do jogo
        this.writeFile('src/game/engine.qsr', `# ⚙️ Game Engine Core

galaxy GameEngine:
    orbit init(config):
        self.config = config
        self.running = energy
        self.delta_time = 0.016  # ~60 FPS
        self.total_time = 0
        
        emit "⚙️ GameEngine inicializado"
        emit "   Título: " + config["titulo"]
        emit "   Resolução: " + str(config["largura"]) + "x" + str(config["altura"])
    
    orbit update(delta):
        self.delta_time = delta
        self.total_time = self.total_time + delta
    
    orbit is_running():
        return self.running
    
    orbit shutdown():
        self.running = matter
        emit "🛑 GameEngine desligado"
    
    orbit get_fps():
        nebula self.delta_time > 0:
            return 1.0 / self.delta_time
        return 0`);

        // Sistema de renderização
        this.writeFile('src/game/renderer.qsr', `# 🖼️ Sistema de Renderização

galaxy Renderer:
    orbit init(width, height):
        self.width = width
        self.height = height
        self.background_color = {"r": 0, "g": 0, "b": 0}
        self.draw_calls = 0
        
        emit "🖼️ Renderer inicializado: " + str(width) + "x" + str(height)
    
    orbit clear():
        self.draw_calls = 0
    
    orbit present():
        pass
    
    orbit draw_rect(x, y, width, height, color):
        self.draw_calls = self.draw_calls + 1
    
    orbit draw_text(text, x, y):
        self.draw_calls = self.draw_calls + 1`);

        // Entidade do jogador
        this.writeFile('src/entities/player.qsr', `# 🚀 Entidade do Jogador

galaxy Player:
    orbit init(x, y):
        self.x = x
        self.y = y
        self.health = 100
        self.speed = 5
        self.size = 16
        self.alive = energy
        
        emit "🚀 Jogador criado em (" + str(x) + ", " + str(y) + ")"
    
    orbit update(input_manager):
        nebula not self.alive:
            return
        
        nebula input_manager.key_held("LEFT"):
            self.x = self.x - self.speed
        
        nebula input_manager.key_held("RIGHT"):
            self.x = self.x + self.speed
        
        nebula input_manager.key_held("UP"):
            self.y = self.y - self.speed
        
        nebula input_manager.key_held("DOWN"):
            self.y = self.y + self.speed
    
    orbit render(renderer):
        nebula self.alive:
            renderer.draw_rect(self.x, self.y, self.size, self.size, {"r": 0, "g": 255, "b": 0})
    
    orbit take_damage(amount):
        self.health = self.health - amount
        nebula self.health <= 0:
            self.health = 0
            self.alive = matter
            emit "💀 Jogador morreu!"
        comet:
            emit "💔 Jogador tomou " + str(amount) + " de dano! Vida: " + str(self.health)`);
    }

    generateFullStackFiles() {
        // Criar estrutura full-stack
        this.createDir('frontend/src/components');
        this.createDir('frontend/src/pages');
        this.createDir('frontend/src/services');
        this.createDir('backend/src/api');
        this.createDir('backend/src/models');
        this.createDir('backend/src/services');
        this.createDir('shared/types');
        this.createDir('database');

        // Backend server
        this.writeFile('backend/src/api/server.qsr', `# ⚙️ Servidor Backend

galaxy BackendServer:
    orbit init(config):
        self.config = config
        self.routes = {}
        
        emit "⚙️ BackendServer configurado"
        self.setup_routes()
    
    orbit setup_routes():
        self.routes["/api/users"] = self.get_users
        self.routes["/api/posts"] = self.get_posts
        
        emit "🛣️ Rotas configuradas: " + str(length(self.routes))
    
    orbit start():
        emit "🚀 Servidor iniciado em http://" + self.config["host"] + ":" + str(self.config["porta"])
    
    orbit get_users(request):
        return {
            "success": energy,
            "data": [
                {"id": 1, "name": "João Silva", "email": "joao@example.com"},
                {"id": 2, "name": "Maria Santos", "email": "maria@example.com"}
            ]
        }
    
    orbit get_posts(request):
        return {
            "success": energy,
            "data": [
                {"id": 1, "title": "Primeiro Post", "content": "Conteúdo do primeiro post"},
                {"id": 2, "title": "Segundo Post", "content": "Conteúdo do segundo post"}
            ]
        }`);

        // Frontend app
        this.writeFile('frontend/src/app.qsr', `# 🖥️ Aplicação Frontend

galaxy FrontendApp:
    orbit init(config):
        self.config = config
        self.state = {}
        
        emit "🖥️ FrontendApp configurado"
        self.initialize_state()
    
    orbit initialize_state():
        self.state["user"] = space
        self.state["authenticated"] = matter
        self.state["posts"] = []
        
        emit "📊 Estado inicial configurado"
    
    orbit start():
        emit "🚀 Frontend iniciado em http://localhost:" + str(self.config["porta"])
        self.render_app()
    
    orbit render_app():
        emit "🎨 Renderizando aplicação..."
        emit "📄 Carregando componentes..."
        emit "🏠 Página inicial carregada"
    
    orbit load_data():
        emit "📡 Carregando dados da API..."
        # Simulação de carregamento de dados
        self.state["posts"] = [
            {"id": 1, "title": "Post 1", "content": "Conteúdo 1"},
            {"id": 2, "title": "Post 2", "content": "Conteúdo 2"}
        ]
        emit "✅ Dados carregados: " + str(length(self.state["posts"])) + " posts"`);

        // Database manager
        this.writeFile('database/db_manager.qsr', `# 🗄️ Gerenciador de Banco de Dados

galaxy DatabaseManager:
    orbit init():
        self.connection = space
        self.tables = []
        
        emit "🗄️ DatabaseManager inicializado"
    
    orbit initialize():
        emit "🔌 Conectando ao banco de dados..."
        self.connection = {
            "host": "localhost",
            "database": "${this.projectName.toLowerCase()}",
            "user": "quasar_user",
            "connected": energy
        }
        
        emit "✅ Conectado ao banco: " + self.connection["database"]
        self.create_tables()
    
    orbit create_tables():
        emit "📋 Criando tabelas..."
        
        # Simular criação de tabelas
        self.tables.append("users")
        self.tables.append("posts")
        
        emit "✅ Tabelas criadas: " + str(self.tables)
    
    orbit query(sql):
        emit "📊 Executando query: " + sql
        
        nebula "SELECT * FROM users" in sql:
            return [
                {"id": 1, "name": "João Silva", "email": "joao@example.com"},
                {"id": 2, "name": "Maria Santos", "email": "maria@example.com"}
            ]
        
        return []`);
    }

    // Métodos de recursos extras (features)
    async addLinting() {
        this.createDir('.quasar');
        this.writeFile('.quasar/lint-config.qsr', `# 🔍 Configurações de Linting
star lint_rules = {
    "max_line_length": 100,
    "indent_size": 4,
    "check_unused_vars": energy,
    "check_syntax": energy
}

orbit validate_code(file_path):
    emit "🔍 Validando código: " + file_path
    return energy`);

        console.log(colorize('✅ Linting configurado', 'green'));
    }

    async addGitHooks() {
        this.createDir('.git/hooks');
        this.writeFile('.git/hooks/pre-commit', `#!/bin/sh
# Pre-commit hook para projetos Quasar
echo "🔍 Executando verificações pre-commit..."
npm run lint
echo "✅ Verificações concluídas"`);

        console.log(colorize('✅ Git hooks adicionados', 'green'));
    }

    async addDocker() {
        this.writeFile('Dockerfile', `# Dockerfile para projeto Quasar
FROM node:16-alpine

WORKDIR /app
COPY . .

RUN npm install
EXPOSE 3000

CMD ["npm", "start"]`);

        this.writeFile('docker-compose.yml', `version: '3.8'
services:
  quasar-app:
    build: .
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development`);

        console.log(colorize('✅ Docker configurado', 'green'));
    }

    async addCICD() {
        this.createDir('.github/workflows');
        this.writeFile('.github/workflows/ci.yml', `name: Quasar CI/CD

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    - run: npm install
    - run: npm test`);

        console.log(colorize('✅ CI/CD configurado', 'green'));
    }

    async addDocumentation() {
        this.createDir('docs');
        this.writeFile('docs/API.md', `# ${this.projectName} - Documentação da API

## Visão Geral
Este documento descreve a API do projeto ${this.projectName}.

## Endpoints
- GET /api/health - Health check
- GET /api/data - Obter dados`);

        console.log(colorize('✅ Documentação adicionada', 'green'));
    }

    async addLogging() {
        this.createDir('logs');
        this.writeFile('src/utils/logger.qsr', `# 📝 Sistema de Logging

galaxy Logger:
    orbit init(level):
        self.level = level
        self.log_file = "logs/app.log"
    
    orbit info(message):
        emit "[INFO] " + message
    
    orbit error(message):
        emit "[ERROR] " + message
    
    orbit debug(message):
        nebula self.level == "debug":
            emit "[DEBUG] " + message`);

        console.log(colorize('✅ Sistema de logging adicionado', 'green'));
    }

    async addDatabase() {
        this.createDir('database');
        this.writeFile('database/schema.sql', `-- Schema do banco de dados para ${this.projectName}
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`);

        this.writeFile('src/database/connection.qsr', `# 🗄️ Conexão com Banco de Dados

galaxy DatabaseConnection:
    orbit init():
        self.connected = matter
    
    orbit connect():
        emit "🔌 Conectando ao banco de dados..."
        self.connected = energy
        emit "✅ Conectado com sucesso!"
    
    orbit query(sql):
        nebula not self.connected:
            emit "❌ Banco não conectado"
            return space
        
        emit "🔍 Executando: " + sql
        return []`);

        console.log(colorize('✅ Banco de dados configurado', 'green'));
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