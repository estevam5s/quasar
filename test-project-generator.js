#!/usr/bin/env node

/**
 * Script de teste para o gerador de projetos Quasar
 * Este script demonstra como usar o gerador programaticamente
 */

const QuasarProjectGenerator = require('./create-quasar-project');
const fs = require('fs');
const path = require('path');

console.log('🧪 Teste do Gerador de Projetos Quasar');
console.log('=====================================\n');

// Função para simular input do usuário
function mockUserInput(generator) {
    // Simular configuração do projeto
    generator.projectName = 'meu-projeto-teste';
    generator.description = 'Projeto de teste gerado automaticamente';
    generator.author = 'Desenvolvedor Teste';
    generator.projectType = 'basic';
    generator.features = ['testing', 'git-hooks'];
    generator.projectPath = path.join(__dirname, 'teste-projetos', generator.projectName);
}

// Criar instância do gerador
const generator = new QuasarProjectGenerator();

// Mock das funções de input para teste automatizado
mockUserInput(generator);

console.log('📋 Configuração do teste:');
console.log(`   Nome: ${generator.projectName}`);
console.log(`   Tipo: ${generator.projectType}`);
console.log(`   Caminho: ${generator.projectPath}`);
console.log(`   Recursos: ${generator.features.join(', ')}`);
console.log('');

// Função de teste
async function runTest() {
    try {
        console.log('🚀 Iniciando geração do projeto...');
        
        // Criar diretório de teste
        const testDir = path.join(__dirname, 'teste-projetos');
        if (!fs.existsSync(testDir)) {
            fs.mkdirSync(testDir, { recursive: true });
        }
        
        // Executar geração
        await generator.generateProject();
        
        console.log('\n✅ Projeto gerado com sucesso!');
        console.log(`📁 Localização: ${generator.projectPath}`);
        
        // Verificar arquivos gerados
        console.log('\n📋 Arquivos gerados:');
        const files = fs.readdirSync(generator.projectPath);
        files.forEach(file => {
            const filePath = path.join(generator.projectPath, file);
            const stats = fs.statSync(filePath);
            if (stats.isFile()) {
                console.log(`   📄 ${file} (${stats.size} bytes)`);
            } else {
                console.log(`   📁 ${file}/`);
            }
        });
        
        // Verificar conteúdo do arquivo principal
        const mainFile = path.join(generator.projectPath, 'main.qsr');
        if (fs.existsSync(mainFile)) {
            console.log('\n📖 Conteúdo do arquivo principal (primeiras 10 linhas):');
            const content = fs.readFileSync(mainFile, 'utf8');
            const lines = content.split('\n').slice(0, 10);
            lines.forEach((line, i) => {
                console.log(`   ${i+1}: ${line}`);
            });
        }
        
        console.log('\n🎉 Teste concluído com sucesso!');
        console.log('💡 Para limpar: rm -rf teste-projetos/');
        
    } catch (error) {
        console.error('❌ Erro durante o teste:', error.message);
        process.exit(1);
    }
}

// Executar teste
runTest();