const QuasarLinter = require('./src/linting/quasar_linter');
const QuasarFormatter = require('./src/linting/quasar_formatter');
const CodeCoverageCollector = require('./src/testing/coverage');

console.log('Testing direct instantiation...');

try {
    const linter = new QuasarLinter();
    console.log('✅ Linter created successfully');
    
    const code = 'star x = 42\nemit str(x)';
    const issues = linter.lintCode(code);
    console.log(`✅ Linter worked, found ${issues.length} issues`);
    
    const formatter = new QuasarFormatter();
    console.log('✅ Formatter created successfully');
    
    const formatted = formatter.formatCode('orbit test(a,b):warp a+b');
    console.log('✅ Formatter worked:', formatted.trim());
    
    const coverage = new CodeCoverageCollector();
    console.log('✅ Coverage created successfully');
    
    const results = coverage.calculateCoverage();
    console.log('✅ Coverage worked, structure:', Object.keys(results));
    
} catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Stack:', error.stack);
}