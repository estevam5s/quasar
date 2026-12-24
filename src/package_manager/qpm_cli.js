#!/usr/bin/env node

/**
 * QPM - Quasar Package Manager CLI
 * Interface de linha de comando para o gerenciador de pacotes Quasar
 */

const QuasarPackageManager = require('./quasar_package_manager');

class QPM_CLI {
    constructor() {
        this.qpm = new QuasarPackageManager();
        this.commands = {
            'install': this.install.bind(this),
            'i': this.install.bind(this),
            'uninstall': this.uninstall.bind(this),
            'remove': this.uninstall.bind(this),
            'list': this.list.bind(this),
            'ls': this.list.bind(this),
            'update': this.update.bind(this),
            'search': this.search.bind(this),
            'create': this.create.bind(this),
            'publish': this.publish.bind(this),
            'help': this.showHelp.bind(this),
            'version': this.showVersion.bind(this)
        };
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
            console.log('Use "qpm help" para ver comandos disponíveis');
            process.exit(1);
        }
        
        try {
            await handler(args.slice(1));
        } catch (error) {
            console.error(`❌ Erro: ${error.message}`);
            process.exit(1);
        }
    }

    async install(args) {
        if (args.length === 0) {
            // Instalar dependências do package.quasar
            await this.installFromConfig();
            return;
        }
        
        const packageSpec = args[0];
        const [packageName, version] = packageSpec.split('@');
        
        await this.qpm.install(packageName, version);
    }

    async installFromConfig() {
        const fs = require('fs');
        const path = require('path');
        
        const configPath = path.join(process.cwd(), 'package.quasar');
        
        if (!fs.existsSync(configPath)) {
            console.log('❌ package.quasar não encontrado');
            return;
        }
        
        const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        const dependencies = { ...config.dependencies, ...config.devDependencies };
        
        console.log('📦 Instalando dependências...');
        
        for (const [name, version] of Object.entries(dependencies)) {
            await this.qpm.install(name, version);
        }
    }

    async uninstall(args) {
        if (args.length === 0) {
            console.error('❌ Especifique um pacote para desinstalar');
            return;
        }
        
        const packageName = args[0];
        this.qpm.uninstall(packageName);
    }

    list(args) {
        this.qpm.list();
    }

    async update(args) {
        const packageName = args.length > 0 ? args[0] : null;
        await this.qpm.update(packageName);
    }

    async search(args) {
        if (args.length === 0) {
            console.error('❌ Especifique um termo de busca');
            return;
        }
        
        const query = args.join(' ');
        await this.qpm.search(query);
    }

    async create(args) {
        if (args.length === 0) {
            console.error('❌ Especifique um nome para o pacote');
            return;
        }
        
        const packageName = args[0];
        const options = this.parseCreateOptions(args.slice(1));
        
        await this.qpm.createPackage(packageName, options);
    }

    parseCreateOptions(args) {
        const options = {};
        
        for (let i = 0; i < args.length; i += 2) {
            const key = args[i];
            const value = args[i + 1];
            
            switch (key) {
                case '--description':
                case '-d':
                    options.description = value;
                    break;
                case '--author':
                case '-a':
                    options.author = value;
                    break;
                case '--license':
                case '-l':
                    options.license = value;
                    break;
                case '--version':
                case '-v':
                    options.version = value;
                    break;
            }
        }
        
        return options;
    }

    async publish(args) {
        await this.qpm.publish();
    }

    showHelp() {
        console.log(`
🌌 QPM - Quasar Package Manager
===============================

USAGE:
  qpm <command> [options]

COMMANDS:
  install, i [package[@version]]  Instalar pacote ou dependências
  uninstall, remove <package>     Desinstalar pacote
  list, ls                        Listar pacotes instalados
  update [package]                Atualizar pacotes
  search <query>                  Buscar pacotes no registry
  create <name> [options]         Criar novo pacote
  publish                         Publicar pacote no registry
  help                           Mostrar esta ajuda
  version                        Mostrar versão

EXEMPLOS:
  qpm install                     # Instalar dependências do package.quasar
  qpm install quasar-http         # Instalar pacote específico
  qpm install quasar-http@1.2.0   # Instalar versão específica
  qpm uninstall quasar-http       # Desinstalar pacote
  qpm list                        # Listar instalados
  qpm update                      # Atualizar todos
  qpm search http                 # Buscar pacotes
  qpm create meu-pacote           # Criar novo pacote
  qpm publish                     # Publicar pacote

CREATE OPTIONS:
  -d, --description <desc>        Descrição do pacote
  -a, --author <author>           Autor do pacote
  -l, --license <license>         Licença (default: MIT)
  -v, --version <version>         Versão inicial (default: 1.0.0)

Para mais informações: https://docs.quasar-lang.org/qpm
        `);
    }

    showVersion() {
        const packageInfo = require('../../package.json');
        console.log(`QPM v${packageInfo.version || '1.0.0'}`);
        console.log('Quasar Package Manager');
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    const cli = new QPM_CLI();
    cli.run().catch(error => {
        console.error(`❌ Erro fatal: ${error.message}`);
        process.exit(1);
    });
}

module.exports = QPM_CLI;