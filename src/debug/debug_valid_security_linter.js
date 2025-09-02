const QuasarLinter = require('./src/linting/quasar_linter');

const linter = new QuasarLinter();
const code = `orbit test():
    star result = eval("dangerous")
    execute("command")
    warp result`;

console.log('Testing security rules with valid syntax...');
const issues = linter.lintCode(code);
console.log(`Found ${issues.length} issues:`);
issues.forEach(issue => console.log(`- ${issue.rule}: ${issue.message}`));