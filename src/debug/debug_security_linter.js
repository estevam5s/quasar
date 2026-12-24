const QuasarLinter = require('./src/linting/quasar_linter');

const linter = new QuasarLinter();
const code = `star result = eval("dangerous code")
execute("system command")`;

console.log('Testing security rules...');
const issues = linter.lintCode(code);
console.log(`Found ${issues.length} issues:`);
issues.forEach(issue => console.log(`- ${issue.rule}: ${issue.message}`));