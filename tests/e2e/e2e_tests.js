/**
 * Testes End-to-End - Sistema de Testes da Linguagem Quasar
 */

const E2ETestRunner = require('../../src/testing/e2e_testing');

async function runE2ETests() {
    console.log('🎭 Starting End-to-End Test Suite...');
    console.log('====================================\\n');

    const runner = new E2ETestRunner();
    
    try {
        const results = await runner.runAllTests({ verbose: true });
        
        console.log('\\n📊 E2E Test Summary:');
        console.log('=====================');
        console.log(`✅ Passed: ${results.results.passed}`);
        console.log(`❌ Failed: ${results.results.failed}`);
        console.log(`⏭️  Skipped: ${results.results.skipped}`);
        console.log(`📝 Total: ${results.results.total}`);
        console.log(`⏱️  Duration: ${results.duration}ms`);
        
        if (results.results.failed === 0) {
            console.log('\\n🎉 All E2E tests passed!');
        } else {
            console.log(`\\n⚠️  ${results.results.failed} E2E test(s) failed.`);
        }
        
        return results;
        
    } catch (error) {
        console.error('❌ E2E test runner failed:', error);
        return { 
            results: { passed: 0, failed: 1, skipped: 0, total: 1 },
            duration: 0 
        };
    }
}

// Run E2E tests if this file is executed directly
if (require.main === module) {
    runE2ETests().then(results => {
        process.exit(results.results.failed > 0 ? 1 : 0);
    });
}

module.exports = { runE2ETests };