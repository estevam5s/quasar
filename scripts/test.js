#!/usr/bin/env node

/**
 * Test Runner - Executa testes da linguagem Quasar
 */

const fs = require('fs');
const path = require('path');

const testDir = path.join(__dirname, '../src/testing');
const advancedTestDir = path.join(__dirname, '../tests/advanced_features');

console.log('🧪 RUNNER DE TESTES QUASAR');
console.log('==========================\n');

if (process.argv.length < 3) {
    console.log('📋 Comandos disponíveis:');
    console.log('  basic     - Executar testes básicos (lexer, parser)');
    console.log('  advanced  - Executar testes avançados');
    console.log('  all       - Executar todos os testes');
    console.log('  coverage  - Executar com análise de cobertura');
    console.log('');
    console.log('📋 Uso: node scripts/test.js <comando>');
    process.exit(0);
}

const command = process.argv[2];

function runBasicTests() {
    console.log('🔍 Executando testes básicos...\n');
    
    const basicTests = [
        'test_lexer.js',
        'test_parser.js'
    ].filter(file => fs.existsSync(path.join(testDir, file)));
    
    for (const test of basicTests) {
        console.log(`📋 Executando: ${test}`);
        console.log('─'.repeat(30));
        
        try {
            require(path.join(testDir, test));
            console.log(`✅ ${test} - PASSOU\n`);
        } catch (error) {
            console.error(`❌ ${test} - FALHOU`);
            console.error(`   Erro: ${error.message}\n`);
        }
    }
}

function runAdvancedTests() {
    console.log('🚀 Executando testes avançados...\n');
    
    if (fs.existsSync(path.join(advancedTestDir, 'run_advanced_tests.js'))) {
        try {
            require(path.join(advancedTestDir, 'run_advanced_tests.js'));
        } catch (error) {
            console.error('❌ Erro ao executar testes avançados:', error.message);
        }
    } else {
        console.log('⚠️  Testes avançados não encontrados');
    }
}

function runCoverageAnalysis() {
    console.log('📊 Executando análise de cobertura...\n');
    
    if (fs.existsSync(path.join(__dirname, '../src/debug/debug_coverage.js'))) {
        try {
            require(path.join(__dirname, '../src/debug/debug_coverage.js'));
        } catch (error) {
            console.error('❌ Erro na análise de cobertura:', error.message);
        }
    } else {
        console.log('⚠️  Ferramenta de cobertura não encontrada');
    }
}

switch (command) {
    case 'basic':
        runBasicTests();
        break;
    
    case 'advanced':
        runAdvancedTests();
        break;
    
    case 'all':
        runBasicTests();
        console.log('\n' + '='.repeat(50) + '\n');
        runAdvancedTests();
        break;
    
    case 'coverage':
        runCoverageAnalysis();
        break;
    
    default:
        console.error(`❌ Comando '${command}' não reconhecido`);
        console.log('Use: node scripts/test.js para ver comandos disponíveis');
        process.exit(1);
}