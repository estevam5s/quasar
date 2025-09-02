const { expect } = require('./src/testing/test_framework');
const QuasarLinter = require('./src/linting/quasar_linter');

try {
    console.log('Testing linter...');
    const linter = new QuasarLinter();
    const code = `
    star BadVariableName = 42
    orbit BadFunctionName():
        warp "test"
    galaxy badClassName:
        orbit init():
            self.value = 1
    `;
    
    const issues = linter.lintCode(code);
    console.log(`Found ${issues.length} issues:`, issues.map(i => i.rule));
    
    expect(issues.length).toBe(3);
    console.log('✅ Test passed');
    
} catch (error) {
    console.log('❌ Test failed:', error.message);
}