/**
 * Quasar Package Manager (QPM)
 * Sistema de gerenciamento de pacotes para linguagem Quasar
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

class QuasarPackageManager {
    constructor() {
        this.config = {
            registry: 'https://registry.quasar-lang.org',
            cache_dir: path.join(process.env.HOME || process.env.USERPROFILE, '.quasar', 'cache'),
            packages_dir: 'quasar_modules',
            lockfile: 'quasar-lock.json'
        };
        this.initializeDirectories();
    }

    initializeDirectories() {
        // Criar diretórios necessários
        if (!fs.existsSync(this.config.cache_dir)) {
            fs.mkdirSync(this.config.cache_dir, { recursive: true });
        }
        
        if (!fs.existsSync(this.config.packages_dir)) {
            fs.mkdirSync(this.config.packages_dir, { recursive: true });
        }
    }

    // Instalar pacote
    async install(packageName, version = 'latest') {
        try {
            console.log(`📦 Instalando ${packageName}@${version}...`);
            
            const packageInfo = await this.fetchPackageInfo(packageName, version);
            const packagePath = path.join(this.config.packages_dir, packageName);
            
            // Verificar se já está instalado
            if (fs.existsSync(packagePath)) {
                const installedInfo = this.getInstalledPackageInfo(packageName);
                if (installedInfo && installedInfo.version === packageInfo.version) {
                    console.log(`✅ ${packageName}@${packageInfo.version} já está instalado`);
                    return true;
                }
            }
            
            // Download e instalação
            await this.downloadPackage(packageInfo, packagePath);
            this.updateLockfile(packageName, packageInfo);
            
            console.log(`✅ ${packageName}@${packageInfo.version} instalado com sucesso`);
            return true;
            
        } catch (error) {
            console.error(`❌ Erro ao instalar ${packageName}: ${error.message}`);
            return false;
        }
    }

    // Desinstalar pacote
    uninstall(packageName) {
        try {
            const packagePath = path.join(this.config.packages_dir, packageName);
            
            if (!fs.existsSync(packagePath)) {
                console.log(`📦 ${packageName} não está instalado`);
                return false;
            }
            
            // Remover diretório do pacote
            fs.rmSync(packagePath, { recursive: true, force: true });
            this.removFromLockfile(packageName);
            
            console.log(`🗑️  ${packageName} desinstalado com sucesso`);
            return true;
            
        } catch (error) {
            console.error(`❌ Erro ao desinstalar ${packageName}: ${error.message}`);
            return false;
        }
    }

    // Listar pacotes instalados
    list() {
        try {
            const lockfile = this.readLockfile();
            
            console.log('📋 Pacotes instalados:');
            console.log('=====================');
            
            if (Object.keys(lockfile.packages || {}).length === 0) {
                console.log('Nenhum pacote instalado');
                return;
            }
            
            for (const [name, info] of Object.entries(lockfile.packages || {})) {
                console.log(`${name}@${info.version} - ${info.description || 'Sem descrição'}`);
            }
            
        } catch (error) {
            console.error(`❌ Erro ao listar pacotes: ${error.message}`);
        }
    }

    // Atualizar pacotes
    async update(packageName = null) {
        try {
            const lockfile = this.readLockfile();
            const packages = packageName ? 
                { [packageName]: lockfile.packages[packageName] } : 
                lockfile.packages || {};
            
            console.log('🔄 Atualizando pacotes...');
            
            for (const [name, currentInfo] of Object.entries(packages)) {
                const latestInfo = await this.fetchPackageInfo(name, 'latest');
                
                if (this.compareVersions(latestInfo.version, currentInfo.version) > 0) {
                    console.log(`⬆️  Atualizando ${name}: ${currentInfo.version} → ${latestInfo.version}`);
                    await this.install(name, 'latest');
                } else {
                    console.log(`✅ ${name}@${currentInfo.version} já está atualizado`);
                }
            }
            
        } catch (error) {
            console.error(`❌ Erro ao atualizar: ${error.message}`);
        }
    }

    // Buscar pacotes
    async search(query) {
        try {
            console.log(`🔍 Buscando por "${query}"...`);
            
            // Simular busca (em implementação real, faria requisição ao registry)
            const mockResults = [
                { name: 'quasar-http', version: '1.2.0', description: 'Cliente HTTP para Quasar' },
                { name: 'quasar-crypto', version: '2.1.5', description: 'Funções criptográficas' },
                { name: 'quasar-json', version: '1.0.3', description: 'Manipulação de JSON' }
            ].filter(pkg => pkg.name.includes(query) || pkg.description.includes(query));
            
            if (mockResults.length === 0) {
                console.log('❌ Nenhum pacote encontrado');
                return;
            }
            
            console.log('📦 Pacotes encontrados:');
            console.log('======================');
            mockResults.forEach(pkg => {
                console.log(`${pkg.name}@${pkg.version} - ${pkg.description}`);
            });
            
        } catch (error) {
            console.error(`❌ Erro na busca: ${error.message}`);
        }
    }

    // Criar pacote
    async createPackage(name, options = {}) {
        try {
            const packagePath = path.join(process.cwd(), name);
            
            if (fs.existsSync(packagePath)) {
                throw new Error(`Diretório ${name} já existe`);
            }
            
            // Criar estrutura do pacote
            fs.mkdirSync(packagePath, { recursive: true });
            fs.mkdirSync(path.join(packagePath, 'src'), { recursive: true });
            fs.mkdirSync(path.join(packagePath, 'tests'), { recursive: true });
            
            // Criar package.quasar
            const packageConfig = {
                name: name,
                version: options.version || '1.0.0',
                description: options.description || '',
                author: options.author || '',
                license: options.license || 'MIT',
                main: 'src/main.qsr',
                dependencies: {},
                devDependencies: {},
                scripts: {
                    test: 'quasar test',
                    build: 'quasar build',
                    lint: 'quasar lint'
                }
            };
            
            fs.writeFileSync(
                path.join(packagePath, 'package.quasar'),
                JSON.stringify(packageConfig, null, 2)
            );
            
            // Criar arquivo principal
            fs.writeFileSync(
                path.join(packagePath, 'src', 'main.qsr'),
                `# ${name} - Pacote Quasar\n\nemit "Olá do pacote ${name}!"\n`
            );
            
            // Criar README
            const readme = `# ${name}\n\n${options.description || 'Pacote Quasar'}\n\n## Instalação\n\n\`\`\`bash\nqpm install ${name}\n\`\`\`\n\n## Uso\n\n\`\`\`quasar\nquantum ${name}\n\nemit "Usando ${name}"\n\`\`\`\n`;
            
            fs.writeFileSync(path.join(packagePath, 'README.md'), readme);
            
            console.log(`📦 Pacote ${name} criado com sucesso em ${packagePath}`);
            return true;
            
        } catch (error) {
            console.error(`❌ Erro ao criar pacote: ${error.message}`);
            return false;
        }
    }

    // Publicar pacote
    async publish() {
        try {
            const packageConfigPath = path.join(process.cwd(), 'package.quasar');
            
            if (!fs.existsSync(packageConfigPath)) {
                throw new Error('package.quasar não encontrado');
            }
            
            const packageConfig = JSON.parse(fs.readFileSync(packageConfigPath, 'utf8'));
            
            console.log(`📤 Publicando ${packageConfig.name}@${packageConfig.version}...`);
            
            // Validar pacote
            this.validatePackage(packageConfig);
            
            // Criar tarball
            const tarballPath = await this.createTarball(packageConfig);
            
            // Upload para registry (simulado)
            console.log(`⬆️  Enviando para registry...`);
            
            // Simular delay de upload
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            console.log(`✅ ${packageConfig.name}@${packageConfig.version} publicado com sucesso`);
            
            // Cleanup
            if (fs.existsSync(tarballPath)) {
                fs.unlinkSync(tarballPath);
            }
            
            return true;
            
        } catch (error) {
            console.error(`❌ Erro ao publicar: ${error.message}`);
            return false;
        }
    }

    // Métodos auxiliares
    async fetchPackageInfo(packageName, version) {
        // Simular fetch do registry
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    name: packageName,
                    version: version === 'latest' ? '1.0.0' : version,
                    description: `Pacote ${packageName}`,
                    dependencies: {},
                    tarball: `https://registry.quasar-lang.org/${packageName}/-/${packageName}-1.0.0.tgz`,
                    checksum: crypto.randomBytes(32).toString('hex')
                });
            }, 100);
        });
    }

    async downloadPackage(packageInfo, packagePath) {
        // Simular download
        return new Promise((resolve) => {
            setTimeout(() => {
                fs.mkdirSync(packagePath, { recursive: true });
                
                // Criar estrutura básica do pacote
                fs.writeFileSync(
                    path.join(packagePath, 'package.quasar'),
                    JSON.stringify(packageInfo, null, 2)
                );
                
                fs.writeFileSync(
                    path.join(packagePath, 'main.qsr'),
                    `# ${packageInfo.name}\nemit "Pacote ${packageInfo.name} carregado!"\n`
                );
                
                resolve();
            }, 500);
        });
    }

    readLockfile() {
        const lockfilePath = path.join(process.cwd(), this.config.lockfile);
        
        if (!fs.existsSync(lockfilePath)) {
            return { packages: {}, version: '1.0.0' };
        }
        
        return JSON.parse(fs.readFileSync(lockfilePath, 'utf8'));
    }

    updateLockfile(packageName, packageInfo) {
        const lockfile = this.readLockfile();
        
        if (!lockfile.packages) {
            lockfile.packages = {};
        }
        
        lockfile.packages[packageName] = {
            version: packageInfo.version,
            description: packageInfo.description,
            checksum: packageInfo.checksum,
            installed: new Date().toISOString()
        };
        
        fs.writeFileSync(
            path.join(process.cwd(), this.config.lockfile),
            JSON.stringify(lockfile, null, 2)
        );
    }

    removFromLockfile(packageName) {
        const lockfile = this.readLockfile();
        
        if (lockfile.packages && lockfile.packages[packageName]) {
            delete lockfile.packages[packageName];
            
            fs.writeFileSync(
                path.join(process.cwd(), this.config.lockfile),
                JSON.stringify(lockfile, null, 2)
            );
        }
    }

    getInstalledPackageInfo(packageName) {
        const lockfile = this.readLockfile();
        return lockfile.packages && lockfile.packages[packageName];
    }

    compareVersions(a, b) {
        const partsA = a.split('.').map(n => parseInt(n));
        const partsB = b.split('.').map(n => parseInt(n));
        
        for (let i = 0; i < Math.max(partsA.length, partsB.length); i++) {
            const partA = partsA[i] || 0;
            const partB = partsB[i] || 0;
            
            if (partA > partB) return 1;
            if (partA < partB) return -1;
        }
        
        return 0;
    }

    validatePackage(packageConfig) {
        const required = ['name', 'version', 'main'];
        
        for (const field of required) {
            if (!packageConfig[field]) {
                throw new Error(`Campo obrigatório ausente: ${field}`);
            }
        }
        
        if (!fs.existsSync(packageConfig.main)) {
            throw new Error(`Arquivo principal não encontrado: ${packageConfig.main}`);
        }
    }

    async createTarball(packageConfig) {
        const tarballName = `${packageConfig.name}-${packageConfig.version}.tgz`;
        const tarballPath = path.join(process.cwd(), tarballName);
        
        // Simular criação de tarball
        fs.writeFileSync(tarballPath, `# Tarball simulado para ${packageConfig.name}`);
        
        return tarballPath;
    }
}

module.exports = QuasarPackageManager;