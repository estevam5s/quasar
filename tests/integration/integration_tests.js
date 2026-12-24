/**
 * Testes de Integração - Sistema de Testes da Linguagem Quasar
 */

const IntegrationTestRunner = require('../../src/testing/integration_testing');

async function runIntegrationTests() {
    console.log('🔗 Starting Integration Test Suite...');
    console.log('=====================================\\n');

    const runner = new IntegrationTestRunner();
    
    try {
        const results = await runner.runAllTests({ verbose: true });
        
        console.log('\\n📊 Integration Test Summary:');
        console.log('==============================');
        console.log(`✅ Passed: ${results.results.passed}`);
        console.log(`❌ Failed: ${results.results.failed}`);
        console.log(`⏭️  Skipped: ${results.results.skipped}`);
        console.log(`📝 Total: ${results.results.total}`);
        console.log(`⏱️  Duration: ${results.duration}ms`);
        
        if (results.results.failed === 0) {
            console.log('\\n🎉 All integration tests passed!');
        } else {
            console.log(`\\n⚠️  ${results.results.failed} integration test(s) failed.`);
        }
        
        return results;
        
    } catch (error) {
        console.error('❌ Integration test runner failed:', error);
        return { 
            results: { passed: 0, failed: 1, skipped: 0, total: 1 },
            duration: 0 
        };
    }
}

// Run integration tests if this file is executed directly
if (require.main === module) {
    runIntegrationTests().then(results => {
        process.exit(results.results.failed > 0 ? 1 : 0);
    });
}

module.exports = { runIntegrationTests };