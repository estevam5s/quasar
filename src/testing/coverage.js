/**
 * Quasar Code Coverage System
 * Analisa cobertura de código durante execução dos testes
 */

const fs = require('fs');
const path = require('path');

class CodeCoverageCollector {
    constructor() {
        this.coverage = new Map();
        this.files = new Map();
        this.executionCounts = new Map();
        this.branchCoverage = new Map();
        this.functionCoverage = new Map();
    }

    // Initialize coverage for a file
    initializeFile(filepath) {
        if (!fs.existsSync(filepath)) {
            throw new Error(`File not found: ${filepath}`);
        }

        const content = fs.readFileSync(filepath, 'utf8');
        const lines = content.split('\n');
        
        this.files.set(filepath, {
            content: content,
            lines: lines,
            totalLines: lines.length
        });

        this.executionCounts.set(filepath, new Map());
        this.branchCoverage.set(filepath, new Map());
        this.functionCoverage.set(filepath, new Map());

        // Initialize line coverage
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line && !line.startsWith('#') && !line.startsWith('//')) {
                this.executionCounts.get(filepath).set(i + 1, 0);
            }
        }

        this.analyzeFunctions(filepath, lines);
        this.analyzeBranches(filepath, lines);
    }

    // Analyze functions in the file
    analyzeFunctions(filepath, lines) {
        const functionMap = this.functionCoverage.get(filepath);
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            
            // Check for function definitions (Quasar syntax)
            if (line.startsWith('orbit ') || line.includes('orbit ')) {
                const match = line.match(/orbit\s+([a-zA-Z_][a-zA-Z0-9_]*)/);
                if (match) {
                    const functionName = match[1];
                    functionMap.set(functionName, {
                        line: i + 1,
                        called: false,
                        callCount: 0
                    });
                }
            }
        }
    }

    // Analyze branch points in the file
    analyzeBranches(filepath, lines) {
        const branchMap = this.branchCoverage.get(filepath);
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            
            // Check for conditional statements
            if (line.startsWith('nebula ') || line.includes(' nebula ')) {
                branchMap.set(i + 1, {
                    type: 'if',
                    trueTaken: false,
                    falseTaken: false,
                    trueCount: 0,
                    falseCount: 0
                });
            }
            
            if (line.startsWith('void ') || line.includes(' void ')) {
                branchMap.set(i + 1, {
                    type: 'while',
                    entered: false,
                    skipped: false,
                    iterationCount: 0
                });
            }
        }
    }

    // Mark line as executed
    markLineExecuted(filepath, lineNumber) {
        if (!this.executionCounts.has(filepath)) {
            return;
        }

        const lineCounts = this.executionCounts.get(filepath);
        if (lineCounts.has(lineNumber)) {
            lineCounts.set(lineNumber, lineCounts.get(lineNumber) + 1);
        }
    }

    // Mark function as called
    markFunctionCalled(filepath, functionName) {
        if (!this.functionCoverage.has(filepath)) {
            return;
        }

        const functionMap = this.functionCoverage.get(filepath);
        if (functionMap.has(functionName)) {
            const funcInfo = functionMap.get(functionName);
            funcInfo.called = true;
            funcInfo.callCount++;
        }
    }

    // Mark branch as taken
    markBranchTaken(filepath, lineNumber, branchTaken) {
        if (!this.branchCoverage.has(filepath)) {
            return;
        }

        const branchMap = this.branchCoverage.get(filepath);
        if (branchMap.has(lineNumber)) {
            const branchInfo = branchMap.get(lineNumber);
            
            if (branchInfo.type === 'if') {
                if (branchTaken) {
                    branchInfo.trueTaken = true;
                    branchInfo.trueCount++;
                } else {
                    branchInfo.falseTaken = true;
                    branchInfo.falseCount++;
                }
            } else if (branchInfo.type === 'while') {
                if (branchTaken) {
                    branchInfo.entered = true;
                    branchInfo.iterationCount++;
                } else {
                    branchInfo.skipped = true;
                }
            }
        }
    }

    // Calculate coverage statistics
    calculateCoverage() {
        const results = {
            overall: {},
            files: {}
        };

        let totalLines = 0;
        let executedLines = 0;
        let totalFunctions = 0;
        let calledFunctions = 0;
        let totalBranches = 0;
        let coveredBranches = 0;

        for (const [filepath, fileInfo] of this.files) {
            const lineCounts = this.executionCounts.get(filepath);
            const functionMap = this.functionCoverage.get(filepath);
            const branchMap = this.branchCoverage.get(filepath);

            // Line coverage
            const fileExecutableLines = lineCounts.size;
            const fileExecutedLines = Array.from(lineCounts.values()).filter(count => count > 0).length;
            const fileLineCoverage = fileExecutableLines > 0 ? (fileExecutedLines / fileExecutableLines) * 100 : 100;

            // Function coverage
            const fileTotalFunctions = functionMap.size;
            const fileCalledFunctions = Array.from(functionMap.values()).filter(func => func.called).length;
            const fileFunctionCoverage = fileTotalFunctions > 0 ? (fileCalledFunctions / fileTotalFunctions) * 100 : 100;

            // Branch coverage
            let fileTotalBranches = branchMap.size * 2; // Each branch has 2 paths
            let fileCoveredBranches = 0;
            
            for (const branchInfo of branchMap.values()) {
                if (branchInfo.type === 'if') {
                    if (branchInfo.trueTaken) fileCoveredBranches++;
                    if (branchInfo.falseTaken) fileCoveredBranches++;
                } else if (branchInfo.type === 'while') {
                    if (branchInfo.entered) fileCoveredBranches++;
                    if (branchInfo.skipped) fileCoveredBranches++;
                }
            }

            const fileBranchCoverage = fileTotalBranches > 0 ? (fileCoveredBranches / fileTotalBranches) * 100 : 100;

            results.files[filepath] = {
                lines: {
                    total: fileExecutableLines,
                    covered: fileExecutedLines,
                    percentage: Math.round(fileLineCoverage * 100) / 100
                },
                functions: {
                    total: fileTotalFunctions,
                    covered: fileCalledFunctions,
                    percentage: Math.round(fileFunctionCoverage * 100) / 100
                },
                branches: {
                    total: fileTotalBranches,
                    covered: fileCoveredBranches,
                    percentage: Math.round(fileBranchCoverage * 100) / 100
                }
            };

            // Add to totals
            totalLines += fileExecutableLines;
            executedLines += fileExecutedLines;
            totalFunctions += fileTotalFunctions;
            calledFunctions += fileCalledFunctions;
            totalBranches += fileTotalBranches;
            coveredBranches += fileCoveredBranches;
        }

        results.overall = {
            lines: {
                total: totalLines,
                covered: executedLines,
                percentage: totalLines > 0 ? Math.round((executedLines / totalLines) * 10000) / 100 : 100
            },
            functions: {
                total: totalFunctions,
                covered: calledFunctions,
                percentage: totalFunctions > 0 ? Math.round((calledFunctions / totalFunctions) * 10000) / 100 : 100
            },
            branches: {
                total: totalBranches,
                covered: coveredBranches,
                percentage: totalBranches > 0 ? Math.round((coveredBranches / totalBranches) * 10000) / 100 : 100
            }
        };

        return results;
    }

    // Generate HTML coverage report
    generateHTMLReport(outputPath) {
        const coverage = this.calculateCoverage();
        
        const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Quasar Code Coverage Report</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
        .summary { display: flex; gap: 20px; margin-bottom: 30px; }
        .metric { background-color: #e9ecef; padding: 15px; border-radius: 5px; text-align: center; flex: 1; }
        .metric h3 { margin: 0 0 10px 0; color: #495057; }
        .percentage { font-size: 24px; font-weight: bold; }
        .high { color: #28a745; }
        .medium { color: #ffc107; }
        .low { color: #dc3545; }
        .file-list { margin-top: 20px; }
        .file-item { background-color: #f8f9fa; margin: 10px 0; padding: 15px; border-radius: 5px; }
        .file-name { font-weight: bold; color: #495057; }
        .coverage-bar { background-color: #e9ecef; height: 20px; border-radius: 10px; overflow: hidden; margin: 10px 0; }
        .coverage-fill { height: 100%; background-color: #28a745; transition: width 0.3s ease; }
    </style>
</head>
<body>
    <div class="header">
        <h1>🌌 Quasar Code Coverage Report</h1>
        <p>Generated on ${new Date().toLocaleString()}</p>
    </div>
    
    <div class="summary">
        <div class="metric">
            <h3>Line Coverage</h3>
            <div class="percentage ${this.getCoverageClass(coverage.overall.lines.percentage)}">
                ${coverage.overall.lines.percentage}%
            </div>
            <div>${coverage.overall.lines.covered}/${coverage.overall.lines.total} lines</div>
        </div>
        
        <div class="metric">
            <h3>Function Coverage</h3>
            <div class="percentage ${this.getCoverageClass(coverage.overall.functions.percentage)}">
                ${coverage.overall.functions.percentage}%
            </div>
            <div>${coverage.overall.functions.covered}/${coverage.overall.functions.total} functions</div>
        </div>
        
        <div class="metric">
            <h3>Branch Coverage</h3>
            <div class="percentage ${this.getCoverageClass(coverage.overall.branches.percentage)}">
                ${coverage.overall.branches.percentage}%
            </div>
            <div>${coverage.overall.branches.covered}/${coverage.overall.branches.total} branches</div>
        </div>
    </div>
    
    <h2>File Coverage Details</h2>
    <div class="file-list">
        ${Object.entries(coverage.files).map(([filepath, fileData]) => `
            <div class="file-item">
                <div class="file-name">${path.basename(filepath)}</div>
                <div>Lines: ${fileData.lines.percentage}% (${fileData.lines.covered}/${fileData.lines.total})</div>
                <div class="coverage-bar">
                    <div class="coverage-fill" style="width: ${fileData.lines.percentage}%"></div>
                </div>
                <div>Functions: ${fileData.functions.percentage}% (${fileData.functions.covered}/${fileData.functions.total})</div>
                <div>Branches: ${fileData.branches.percentage}% (${fileData.branches.covered}/${fileData.branches.total})</div>
            </div>
        `).join('')}
    </div>
</body>
</html>`;

        fs.writeFileSync(outputPath, html, 'utf8');
        console.log(`📊 Coverage report generated: ${outputPath}`);
    }

    getCoverageClass(percentage) {
        if (percentage >= 80) return 'high';
        if (percentage >= 60) return 'medium';
        return 'low';
    }

    // Generate text-based coverage report
    generateTextReport() {
        const coverage = this.calculateCoverage();
        
        console.log('\n📊 Code Coverage Report');
        console.log('========================');
        console.log(`Lines:     ${coverage.overall.lines.percentage}% (${coverage.overall.lines.covered}/${coverage.overall.lines.total})`);
        console.log(`Functions: ${coverage.overall.functions.percentage}% (${coverage.overall.functions.covered}/${coverage.overall.functions.total})`);
        console.log(`Branches:  ${coverage.overall.branches.percentage}% (${coverage.overall.branches.covered}/${coverage.overall.branches.total})`);
        
        console.log('\nFile Details:');
        console.log('=============');
        
        for (const [filepath, fileData] of Object.entries(coverage.files)) {
            const filename = path.basename(filepath);
            console.log(`\n📄 ${filename}`);
            console.log(`  Lines:     ${fileData.lines.percentage}% (${fileData.lines.covered}/${fileData.lines.total})`);
            console.log(`  Functions: ${fileData.functions.percentage}% (${fileData.functions.covered}/${fileData.functions.total})`);
            console.log(`  Branches:  ${fileData.branches.percentage}% (${fileData.branches.covered}/${fileData.branches.total})`);
        }
        
        return coverage;
    }

    // Reset coverage data
    reset() {
        this.coverage.clear();
        this.files.clear();
        this.executionCounts.clear();
        this.branchCoverage.clear();
        this.functionCoverage.clear();
    }
}

module.exports = CodeCoverageCollector;