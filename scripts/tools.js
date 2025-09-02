#!/usr/bin/env node

/**
 * Tools Runner - Executa ferramentas utilitárias
 */

const fs = require('fs');
const path = require('path');

const toolsDir = path.join(__dirname, '../src/tools');

console.log('🛠️  FERRAMENTAS QUASAR');
console.log('=====================\n');

if (process.argv.length < 3) {
    console.log('📋 Ferramentas disponíveis:');
    
    if (fs.existsSync(toolsDir)) {
        const tools = fs.readdirSync(toolsDir).filter(file => file.endsWith('.js'));
        
        tools.forEach((tool, index) => {
            const toolName = path.basename(tool, '.js');
            console.log(`  ${index + 1}. ${toolName}`);
        });
    }
    
    console.log('\n📋 Uso: node scripts/tools.js <nome_da_ferramenta>');
    console.log('Exemplo: node scripts/tools.js create_test_db');
    process.exit(0);
}

const toolName = process.argv[2];
let toolFile = toolName;

// Adicionar .js se não tiver extensão
if (!toolFile.endsWith('.js')) {
    toolFile += '.js';
}

const toolPath = path.join(toolsDir, toolFile);

if (!fs.existsSync(toolPath)) {
    console.error(`❌ Ferramenta '${toolName}' não encontrada!`);
    
    if (fs.existsSync(toolsDir)) {
        const availableTools = fs.readdirSync(toolsDir)
            .filter(file => file.endsWith('.js'))
            .map(file => path.basename(file, '.js'));
        
        console.log('Ferramentas disponíveis:', availableTools.join(', '));
    }
    process.exit(1);
}

console.log(`🔧 Executando ferramenta: ${toolName}`);
console.log('─'.repeat(50));

require(toolPath);