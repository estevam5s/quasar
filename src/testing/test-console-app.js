#!/usr/bin/env node

/**
 * Teste do gerador para aplicação console
 */

const QuasarProjectGenerator = require('./create-quasar-project');
const path = require('path');

// Criar gerador para app console
const generator = new QuasarProjectGenerator();

// Configurar projeto console
generator.projectName = 'minha-app-console';
generator.description = 'Aplicação console com menus e comandos';
generator.author = 'Dev Teste';
generator.projectType = 'console-app';
generator.features = ['testing', 'linting'];
generator.projectPath = path.join(__dirname, 'teste-projetos', generator.projectName);

console.log('🧪 Teste: Aplicação Console Quasar');
console.log('================================\n');

console.log(`📋 Configuração:
   Nome: ${generator.projectName}
   Tipo: ${generator.projectType}
   Recursos: ${generator.features.join(', ')}\n`);

async function testConsoleApp() {
    try {
        console.log('🚀 Gerando aplicação console...');
        await generator.generateProject();
        
        console.log('\n✅ App console gerada!');
        console.log(`📁 Localização: ${generator.projectPath}`);
        
    } catch (error) {
        console.error('❌ Erro:', error.message);
    }
}

testConsoleApp();