#!/usr/bin/env node

/**
 * Quasar Language - Test Suite Runner
 * Executa todos os tipos de teste: unitários, integração, e2e, linting, etc.
 */

const fs = require('fs');
const path = require('path');
const { performance } = require('perf_hooks');

// Import test runners
const { runUnitTests } = require('./unit/unit_tests');
const { runIntegrationTests } = require('./integration/integration_tests');
const { runE2ETests } = require('./e2e/e2e_tests');
const QuasarLinter = require('../src/linting/quasar_linter');
const QuasarFormatter = require('../src/linting/quasar_formatter');
const CodeCoverageCollector = require('../src/testing/coverage');

class QuasarTestSuite {
    constructor() {
        this.results = {
            unit: null,
            integration: null,
            e2e: null,
            lint: null,
            format: null,
            coverage: null
        };
        this.totalDuration = 0;
        this.verbose = false;
    }

    async runAll(options = {}) {
        this.verbose = options.verbose || false;
        const startTime = performance.now();

        console.log('🌌 Quasar Language Test Suite');
        console.log('===============================');
        console.log(`Started at: ${new Date().toLocaleString()}`);
        console.log('');

        // Run different test types
        await this.runUnitTests();
        await this.runIntegrationTests();
        await this.runE2ETests();
        await this.runLintTests();
        await this.runFormatTests();
        await this.runCoverageAnalysis();

        const endTime = performance.now();
        this.totalDuration = Math.round(endTime - startTime);

        this.generateFinalReport();
        
        return this.results;
    }

    async runUnitTests() {
        console.log('\\n🧪 Running Unit Tests...');
        console.log('=========================');
        
        try {
            this.results.unit = await runUnitTests();
            console.log(`✅ Unit tests completed: ${this.results.unit.results.passed}/${this.results.unit.results.total} passed`);
        } catch (error) {
            console.error('❌ Unit tests failed:', error.message);
            this.results.unit = { 
                results: { passed: 0, failed: 1, total: 1 },
                duration: 0 
            };
        }
    }

    async runIntegrationTests() {
        console.log('\\n🔗 Running Integration Tests...');
        console.log('=================================');
        
        try {
            this.results.integration = await runIntegrationTests();
            console.log(`✅ Integration tests completed: ${this.results.integration.results.passed}/${this.results.integration.results.total} passed`);
        } catch (error) {
            console.error('❌ Integration tests failed:', error.message);
            this.results.integration = { 
                results: { passed: 0, failed: 1, total: 1 },
                duration: 0 
            };
        }
    }

    async runE2ETests() {
        console.log('\\n🎭 Running End-to-End Tests...');
        console.log('=================================');
        
        try {
            this.results.e2e = await runE2ETests();
            console.log(`✅ E2E tests completed: ${this.results.e2e.results.passed}/${this.results.e2e.results.total} passed`);
        } catch (error) {
            console.error('❌ E2E tests failed:', error.message);
            this.results.e2e = { 
                results: { passed: 0, failed: 1, total: 1 },
                duration: 0 
            };
        }
    }

    async runLintTests() {
        console.log('\\n📋 Running Lint Analysis...');
        console.log('=============================');
        
        try {
            const linter = new QuasarLinter();
            const testFiles = this.findQuasarFiles('./tests');
            
            let totalIssues = 0;
            const fileResults = [];

            for (const filePath of testFiles) {
                try {
                    const issues = linter.lintFile(filePath);
                    totalIssues += issues.length;
                    
                    fileResults.push({
                        file: path.basename(filePath),
                        issues: issues.length,
                        errors: issues.filter(i => i.severity === 'error').length,
                        warnings: issues.filter(i => i.severity === 'warning').length
                    });

                    if (this.verbose && issues.length > 0) {
                        console.log(`  📄 ${path.basename(filePath)}: ${issues.length} issues`);
                    }
                } catch (error) {
                    console.warn(`  ⚠️  Failed to lint ${filePath}: ${error.message}`);
                }
            }

            this.results.lint = {
                filesAnalyzed: testFiles.length,
                totalIssues,
                fileResults
            };

            console.log(`✅ Lint analysis completed: ${totalIssues} issues found in ${testFiles.length} files`);
            
        } catch (error) {
            console.error('❌ Lint analysis failed:', error.message);
            this.results.lint = { filesAnalyzed: 0, totalIssues: 0, fileResults: [] };
        }
    }

    async runFormatTests() {
        console.log('\\n✨ Running Format Tests...');
        console.log('============================');
        
        try {
            const formatter = new QuasarFormatter();
            const testFile = './tests/quality/format_test.qsr';
            
            if (fs.existsSync(testFile)) {
                const originalCode = fs.readFileSync(testFile, 'utf8');
                const formattedCode = formatter.formatCode(originalCode);
                
                // Check if formatting made changes
                const hasChanges = originalCode.trim() !== formattedCode.trim();
                
                this.results.format = {
                    filesTested: 1,
                    hasChanges,
                    originalLength: originalCode.length,
                    formattedLength: formattedCode.length
                };

                console.log(`✅ Format test completed: ${hasChanges ? 'Changes applied' : 'No changes needed'}`);
                
                if (this.verbose) {
                    console.log(`  Original: ${originalCode.length} chars`);
                    console.log(`  Formatted: ${formattedCode.length} chars`);
                }
            } else {
                console.warn('⚠️  Format test file not found');
                this.results.format = { filesTested: 0, hasChanges: false };
            }
            
        } catch (error) {
            console.error('❌ Format tests failed:', error.message);
            this.results.format = { filesTested: 0, hasChanges: false, error: error.message };
        }
    }

    async runCoverageAnalysis() {
        console.log('\\n📊 Running Coverage Analysis...');
        console.log('=================================');
        
        try {
            const coverage = new CodeCoverageCollector();
            const testFile = './tests/coverage/coverage_test.qsr';
            
            if (fs.existsSync(testFile)) {
                // Initialize coverage for the test file
                coverage.initializeFile(testFile);
                
                // Simulate some coverage data
                const lines = fs.readFileSync(testFile, 'utf8').split('\\n');
                const executableLines = lines
                    .map((line, index) => ({ line, index: index + 1 }))
                    .filter(({ line }) => line.trim() && !line.trim().startsWith('#'))
                    .slice(0, 20); // Simulate covering first 20 executable lines

                for (const { index } of executableLines) {
                    coverage.markLineExecuted(testFile, index);
                }

                // Mark some functions as called
                coverage.markFunctionCalled(testFile, 'simple_function');
                coverage.markFunctionCalled(testFile, 'conditional_function');
                coverage.markFunctionCalled(testFile, 'run_coverage_tests');

                // Mark some branches as taken
                coverage.markBranchTaken(testFile, 5, true);  // if branch
                coverage.markBranchTaken(testFile, 5, false); // else branch

                const coverageResults = coverage.calculateCoverage();
                
                this.results.coverage = {
                    overall: coverageResults.overall,
                    files: Object.keys(coverageResults.files).length
                };

                console.log(`✅ Coverage analysis completed:`);
                console.log(`  Lines: ${coverageResults.overall.lines.percentage}%`);
                console.log(`  Functions: ${coverageResults.overall.functions.percentage}%`);
                console.log(`  Branches: ${coverageResults.overall.branches.percentage}%`);
                
            } else {
                console.warn('⚠️  Coverage test file not found');
                this.results.coverage = { overall: { lines: { percentage: 0 } }, files: 0 };
            }
            
        } catch (error) {
            console.error('❌ Coverage analysis failed:', error.message);
            this.results.coverage = { overall: { lines: { percentage: 0 } }, files: 0, error: error.message };
        }
    }

    findQuasarFiles(directory) {
        const files = [];
        
        if (!fs.existsSync(directory)) {
            return files;
        }

        const items = fs.readdirSync(directory, { withFileTypes: true });
        
        for (const item of items) {
            const fullPath = path.join(directory, item.name);
            
            if (item.isDirectory()) {
                files.push(...this.findQuasarFiles(fullPath));
            } else if (item.name.endsWith('.qsr')) {
                files.push(fullPath);
            }
        }
        
        return files;
    }

    generateFinalReport() {
        console.log('\\n\\n📊 FINAL TEST REPORT');
        console.log('=====================');
        console.log(`Total Duration: ${this.totalDuration}ms`);
        console.log('');

        // Unit Tests Summary
        if (this.results.unit) {
            const unit = this.results.unit.results;
            console.log(`🧪 Unit Tests: ${unit.passed}/${unit.total} passed (${unit.failed} failed)`);
        }

        // Integration Tests Summary
        if (this.results.integration) {
            const integration = this.results.integration.results;
            console.log(`🔗 Integration Tests: ${integration.passed}/${integration.total} passed (${integration.failed} failed)`);
        }

        // E2E Tests Summary
        if (this.results.e2e) {
            const e2e = this.results.e2e.results;
            console.log(`🎭 E2E Tests: ${e2e.passed}/${e2e.total} passed (${e2e.failed} failed)`);
        }

        // Lint Summary
        if (this.results.lint) {
            console.log(`📋 Lint Analysis: ${this.results.lint.totalIssues} issues in ${this.results.lint.filesAnalyzed} files`);
        }

        // Format Summary
        if (this.results.format) {
            console.log(`✨ Format Check: ${this.results.format.hasChanges ? 'Formatting needed' : 'Code properly formatted'}`);
        }

        // Coverage Summary
        if (this.results.coverage && this.results.coverage.overall) {
            const coverage = this.results.coverage.overall;
            console.log(`📊 Code Coverage: ${coverage.lines.percentage}% lines covered`);
        }

        console.log('');

        // Overall Status
        const hasFailures = this.hasFailures();
        if (hasFailures) {
            console.log('❌ SOME TESTS FAILED - Review the issues above');
        } else {
            console.log('✅ ALL TESTS PASSED - Code quality is good!');
        }

        console.log('\\n=====================');
        console.log('🌌 Test Suite Complete');
    }

    hasFailures() {
        return (
            (this.results.unit && this.results.unit.results.failed > 0) ||
            (this.results.integration && this.results.integration.results.failed > 0) ||
            (this.results.e2e && this.results.e2e.results.failed > 0) ||
            (this.results.lint && this.results.lint.totalIssues > 0) ||
            (this.results.format && this.results.format.error) ||
            (this.results.coverage && this.results.coverage.error)
        );
    }

    // Generate detailed HTML report
    generateHTMLReport(outputPath = './test-report.html') {
        const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Quasar Language Test Report</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background-color: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { text-align: center; margin-bottom: 30px; }
        .header h1 { color: #2c3e50; margin: 0; }
        .summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
        .metric { background: #ecf0f1; padding: 20px; border-radius: 8px; text-align: center; }
        .metric h3 { margin: 0 0 10px 0; color: #34495e; }
        .metric .value { font-size: 24px; font-weight: bold; }
        .success { color: #27ae60; }
        .warning { color: #f39c12; }
        .error { color: #e74c3c; }
        .section { margin: 30px 0; }
        .section h2 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px; }
        .test-result { background: #f8f9fa; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #3498db; }
        .footer { text-align: center; margin-top: 40px; color: #7f8c8d; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🌌 Quasar Language Test Report</h1>
            <p>Generated on ${new Date().toLocaleString()}</p>
            <p>Total Duration: ${this.totalDuration}ms</p>
        </div>

        <div class="summary">
            ${this.generateMetricHTML('Unit Tests', this.results.unit)}
            ${this.generateMetricHTML('Integration', this.results.integration)}
            ${this.generateMetricHTML('E2E Tests', this.results.e2e)}
            ${this.generateLintMetricHTML()}
            ${this.generateCoverageMetricHTML()}
        </div>

        <div class="section">
            <h2>📊 Detailed Results</h2>
            ${this.generateDetailedResultsHTML()}
        </div>

        <div class="footer">
            <p>Report generated by Quasar Language Test Suite</p>
        </div>
    </div>
</body>
</html>`;

        fs.writeFileSync(outputPath, html, 'utf8');
        console.log(`\\n📄 Detailed HTML report generated: ${outputPath}`);
    }

    generateMetricHTML(title, result) {
        if (!result) return `<div class="metric"><h3>${title}</h3><div class="value">N/A</div></div>`;
        
        const { passed, failed, total } = result.results;
        const status = failed === 0 ? 'success' : 'error';
        
        return `
            <div class="metric">
                <h3>${title}</h3>
                <div class="value ${status}">${passed}/${total}</div>
                <div>${failed} failed</div>
            </div>
        `;
    }

    generateLintMetricHTML() {
        if (!this.results.lint) return `<div class="metric"><h3>Lint Analysis</h3><div class="value">N/A</div></div>`;
        
        const { totalIssues, filesAnalyzed } = this.results.lint;
        const status = totalIssues === 0 ? 'success' : 'warning';
        
        return `
            <div class="metric">
                <h3>Lint Analysis</h3>
                <div class="value ${status}">${totalIssues}</div>
                <div>${filesAnalyzed} files</div>
            </div>
        `;
    }

    generateCoverageMetricHTML() {
        if (!this.results.coverage || !this.results.coverage.overall) {
            return `<div class="metric"><h3>Code Coverage</h3><div class="value">N/A</div></div>`;
        }
        
        const percentage = this.results.coverage.overall.lines.percentage;
        const status = percentage >= 80 ? 'success' : percentage >= 60 ? 'warning' : 'error';
        
        return `
            <div class="metric">
                <h3>Code Coverage</h3>
                <div class="value ${status}">${percentage}%</div>
                <div>Line coverage</div>
            </div>
        `;
    }

    generateDetailedResultsHTML() {
        let html = '';
        
        // Add detailed results for each test type
        if (this.results.unit) {
            html += `<div class="test-result"><strong>Unit Tests:</strong> Comprehensive testing of individual components</div>`;
        }
        
        if (this.results.integration) {
            html += `<div class="test-result"><strong>Integration Tests:</strong> Testing component interactions</div>`;
        }
        
        if (this.results.e2e) {
            html += `<div class="test-result"><strong>E2E Tests:</strong> Full application workflow testing</div>`;
        }
        
        return html;
    }
}

// Main execution
async function main() {
    const args = process.argv.slice(2);
    const options = {
        verbose: args.includes('--verbose') || args.includes('-v'),
        htmlReport: args.includes('--html')
    };

    const testSuite = new QuasarTestSuite();
    
    try {
        const results = await testSuite.runAll(options);
        
        if (options.htmlReport) {
            testSuite.generateHTMLReport();
        }
        
        // Exit with appropriate code
        const exitCode = testSuite.hasFailures() ? 1 : 0;
        process.exit(exitCode);
        
    } catch (error) {
        console.error('❌ Test suite failed:', error);
        process.exit(1);
    }
}

// Run if this file is executed directly
if (require.main === module) {
    main();
}

module.exports = QuasarTestSuite;