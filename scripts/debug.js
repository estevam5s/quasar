#!/usr/bin/env node

/**
 * Debug Tools Runner - Executa ferramentas de debug
 */

const fs = require('fs');
const path = require('path');

const debugDir = path.join(__dirname, '../src/debug');
const tools = fs.readdirSync(debugDir).filter(file => file.endsWith('.js'));

if (process.argv.length < 3) {
    console.log('🛠️  Ferramentas de Debug Disponíveis:');
    console.log('==========================================');
    
    tools.forEach((tool, index) => {
        const toolName = path.basename(tool, '.js').replace('debug_', '');
        console.log(`${index + 1}. ${toolName}`);
    });
    
    console.log('\n📋 Uso: node scripts/debug.js <nome_da_ferramenta>');
    console.log('Exemplo: node scripts/debug.js coverage');
    process.exit(0);
}

const toolName = process.argv[2];
const toolFile = `debug_${toolName}.js`;

if (!tools.includes(toolFile)) {
    console.error(`❌ Ferramenta '${toolName}' não encontrada!`);
    console.log('Ferramentas disponíveis:', tools.map(t => t.replace('debug_', '').replace('.js', '')));
    process.exit(1);
}

console.log(`🔧 Executando ferramenta de debug: ${toolName}`);
console.log('─'.repeat(50));

require(path.join(debugDir, toolFile));