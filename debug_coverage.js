const CodeCoverageCollector = require('./src/testing/coverage');

try {
    const coverage = new CodeCoverageCollector();
    console.log('Coverage collector created');
    
    const mockCode = `
    orbit testFunction():
        star x = 10
        warp x * 2
    `;
    
    console.log('Calling analyzeFunctions...');
    coverage.analyzeFunctions('test.qsr', mockCode.split('\n'));
    console.log('analyzeFunctions completed successfully');
    
} catch (error) {
    console.error('Error:', error.message);
    console.error('Stack:', error.stack);
}