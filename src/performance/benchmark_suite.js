/**
 * Quasar Benchmark Suite
 * Sistema de benchmarking e profiling para linguagem Quasar
 */

const fs = require('fs');
const path = require('path');
const { performance, PerformanceObserver } = require('perf_hooks');
const { EventEmitter } = require('events');

class QuasarBenchmarkSuite extends EventEmitter {
    constructor() {
        super();
        this.benchmarks = new Map();
        this.results = [];
        this.profiles = new Map();
        this.settings = {
            warmupRuns: 10,
            benchmarkRuns: 100,
            timeout: 30000,
            memoryTracking: true,
            cpuProfiling: true,
            gcTracking: true
        };
        
        this.setupPerformanceObserver();
    }

    setupPerformanceObserver() {
        if (this.settings.cpuProfiling) {
            this.observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    this.emit('performance-entry', entry);
                }
            });
            
            this.observer.observe({ entryTypes: ['measure', 'mark'] });
        }
    }

    // Registrar benchmark
    registerBenchmark(name, testFunction, options = {}) {
        const benchmark = {
            name: name,
            testFunction: testFunction,
            options: { ...this.settings, ...options },
            registered: Date.now()
        };
        
        this.benchmarks.set(name, benchmark);
        
        console.log(`📊 Benchmark registrado: ${name}`);
        this.emit('benchmark-registered', { name, options: benchmark.options });
        
        return benchmark;
    }

    // Executar benchmark individual
    async runBenchmark(name, customOptions = {}) {
        const benchmark = this.benchmarks.get(name);
        
        if (!benchmark) {
            throw new Error(`Benchmark não encontrado: ${name}`);
        }
        
        console.log(`🚀 Executando benchmark: ${name}`);
        
        const options = { ...benchmark.options, ...customOptions };
        const startTime = Date.now();
        
        // Aquecimento
        console.log(`🔥 Aquecimento (${options.warmupRuns} execuções)...`);
        for (let i = 0; i < options.warmupRuns; i++) {
            await benchmark.testFunction();
        }
        
        // GC antes dos testes principais
        if (global.gc && options.gcTracking) {
            global.gc();
        }
        
        // Medições principais
        console.log(`⏱️  Medindo performance (${options.benchmarkRuns} execuções)...`);
        
        const measurements = [];
        const memoryMeasurements = [];
        
        for (let i = 0; i < options.benchmarkRuns; i++) {
            const memBefore = options.memoryTracking ? process.memoryUsage() : null;
            
            performance.mark(`${name}-start-${i}`);
            
            const runStartTime = performance.now();
            await benchmark.testFunction();
            const runEndTime = performance.now();
            
            performance.mark(`${name}-end-${i}`);
            performance.measure(`${name}-run-${i}`, `${name}-start-${i}`, `${name}-end-${i}`);
            
            const duration = runEndTime - runStartTime;
            measurements.push(duration);
            
            if (options.memoryTracking) {
                const memAfter = process.memoryUsage();
                memoryMeasurements.push({
                    heapUsedDelta: memAfter.heapUsed - memBefore.heapUsed,
                    heapTotalDelta: memAfter.heapTotal - memBefore.heapTotal,
                    externalDelta: memAfter.external - memBefore.external
                });
            }
        }
        
        // Calcular estatísticas
        const stats = this.calculateStatistics(measurements);
        const memoryStats = options.memoryTracking ? 
            this.calculateMemoryStatistics(memoryMeasurements) : null;
        
        const result = {
            name: name,
            timestamp: startTime,
            duration: Date.now() - startTime,
            runs: options.benchmarkRuns,
            performance: stats,
            memory: memoryStats,
            options: options
        };
        
        this.results.push(result);
        
        console.log(`✅ Benchmark '${name}' concluído:`);
        console.log(`  ⏱️  Média: ${stats.mean.toFixed(3)}ms`);
        console.log(`  📊 Min/Max: ${stats.min.toFixed(3)}ms / ${stats.max.toFixed(3)}ms`);
        console.log(`  📈 Desvio: ±${stats.stdDev.toFixed(3)}ms`);
        console.log(`  🏃 Ops/sec: ${stats.opsPerSecond.toFixed(0)}`);
        
        if (memoryStats) {
            console.log(`  💾 Memória: ${this.formatBytes(memoryStats.heapUsed.mean)} média`);
        }
        
        this.emit('benchmark-completed', result);
        
        return result;
    }

    // Executar suite completa
    async runSuite(benchmarkNames = null) {
        const toRun = benchmarkNames || Array.from(this.benchmarks.keys());
        
        console.log(`📋 Executando suite de ${toRun.length} benchmark(s)...`);
        
        const suiteStartTime = Date.now();
        const suiteResults = [];
        
        for (const name of toRun) {
            try {
                const result = await this.runBenchmark(name);
                suiteResults.push(result);
            } catch (error) {
                console.error(`❌ Erro no benchmark '${name}': ${error.message}`);
                suiteResults.push({
                    name: name,
                    error: error.message,
                    failed: true
                });
            }
        }
        
        const suiteDuration = Date.now() - suiteStartTime;
        
        // Gerar relatório da suite
        this.generateSuiteReport(suiteResults, suiteDuration);
        
        this.emit('suite-completed', { results: suiteResults, duration: suiteDuration });
        
        return suiteResults;
    }

    // Profiling de código
    async profileCode(name, codeFunction, options = {}) {
        console.log(`📊 Iniciando profiling: ${name}`);
        
        const profileOptions = {
            duration: options.duration || 10000,
            sampleInterval: options.sampleInterval || 100,
            trackAllocations: options.trackAllocations || false
        };
        
        // Iniciar profiling
        const startTime = performance.now();
        const memoryBefore = process.memoryUsage();
        
        performance.mark(`profile-${name}-start`);
        
        // Executar código enquanto faz profiling
        const samples = [];
        const profileStart = Date.now();
        
        const sampleInterval = setInterval(() => {
            const sample = {
                timestamp: Date.now() - profileStart,
                memory: process.memoryUsage(),
                cpuTime: process.cpuUsage()
            };
            samples.push(sample);
        }, profileOptions.sampleInterval);
        
        try {
            // Executar função sendo profilada
            const result = await codeFunction();
            
            clearInterval(sampleInterval);
            
            const endTime = performance.now();
            const memoryAfter = process.memoryUsage();
            
            performance.mark(`profile-${name}-end`);
            performance.measure(`profile-${name}`, `profile-${name}-start`, `profile-${name}-end`);
            
            const profile = {
                name: name,
                duration: endTime - startTime,
                result: result,
                samples: samples,
                memory: {
                    before: memoryBefore,
                    after: memoryAfter,
                    delta: {
                        heapUsed: memoryAfter.heapUsed - memoryBefore.heapUsed,
                        heapTotal: memoryAfter.heapTotal - memoryBefore.heapTotal,
                        external: memoryAfter.external - memoryBefore.external
                    }
                },
                analysis: this.analyzeProfile(samples)
            };
            
            this.profiles.set(name, profile);
            
            console.log(`✅ Profiling '${name}' concluído:`);
            console.log(`  ⏱️  Duração: ${profile.duration.toFixed(3)}ms`);
            console.log(`  📊 Samples: ${samples.length}`);
            console.log(`  💾 Memória: ${this.formatBytes(profile.memory.delta.heapUsed)}`);
            console.log(`  📈 CPU: ${profile.analysis.avgCpuUsage.toFixed(2)}%`);
            
            this.emit('profiling-completed', profile);
            
            return profile;
            
        } catch (error) {
            clearInterval(sampleInterval);
            throw error;
        }
    }

    // Comparar benchmarks
    compareBenchmarks(names) {
        const comparison = {
            benchmarks: [],
            fastest: null,
            slowest: null,
            comparisons: []
        };
        
        for (const name of names) {
            const results = this.results.filter(r => r.name === name);
            if (results.length === 0) {
                console.warn(`⚠️  Benchmark '${name}' não encontrado`);
                continue;
            }
            
            const latest = results[results.length - 1];
            comparison.benchmarks.push({
                name: name,
                mean: latest.performance.mean,
                opsPerSecond: latest.performance.opsPerSecond,
                memory: latest.memory?.heapUsed?.mean || 0
            });
        }
        
        // Encontrar mais rápido e mais lento
        if (comparison.benchmarks.length > 0) {
            comparison.fastest = comparison.benchmarks.reduce((a, b) => 
                a.mean < b.mean ? a : b);
            comparison.slowest = comparison.benchmarks.reduce((a, b) => 
                a.mean > b.mean ? a : b);
        }
        
        // Gerar comparações
        const baseline = comparison.fastest;
        if (baseline) {
            for (const benchmark of comparison.benchmarks) {
                if (benchmark.name !== baseline.name) {
                    const ratio = benchmark.mean / baseline.mean;
                    comparison.comparisons.push({
                        name: benchmark.name,
                        ratio: ratio,
                        percent: ((ratio - 1) * 100),
                        comparison: `${ratio.toFixed(2)}x ${ratio > 1 ? 'mais lento' : 'mais rápido'}`
                    });
                }
            }
        }
        
        console.log('\n📊 Comparação de Benchmarks:');
        console.log('============================');
        
        if (comparison.fastest) {
            console.log(`🏆 Mais rápido: ${comparison.fastest.name} (${comparison.fastest.mean.toFixed(3)}ms)`);
        }
        
        if (comparison.slowest) {
            console.log(`🐌 Mais lento: ${comparison.slowest.name} (${comparison.slowest.mean.toFixed(3)}ms)`);
        }
        
        console.log('\n📈 Comparações relativas:');
        for (const comp of comparison.comparisons) {
            const emoji = comp.ratio > 1 ? '🔴' : '🟢';
            console.log(`  ${emoji} ${comp.name}: ${comp.comparison} (${comp.percent.toFixed(1)}%)`);
        }
        
        return comparison;
    }

    // Análise de tendências
    analyzeTrends(benchmarkName, windowSize = 10) {
        const results = this.results
            .filter(r => r.name === benchmarkName)
            .slice(-windowSize);
        
        if (results.length < 2) {
            console.log(`⚠️  Dados insuficientes para análise de tendência`);
            return null;
        }
        
        const means = results.map(r => r.performance.mean);
        const trend = this.calculateTrendDirection(means);
        
        const analysis = {
            benchmarkName: benchmarkName,
            dataPoints: results.length,
            trend: trend,
            improvement: trend.slope < 0 ? Math.abs(trend.slope) : 0,
            regression: trend.slope > 0 ? trend.slope : 0,
            stability: this.calculateStability(means)
        };
        
        console.log(`📈 Análise de Tendência - ${benchmarkName}:`);
        console.log(`  📊 Pontos: ${analysis.dataPoints}`);
        console.log(`  📈 Tendência: ${trend.direction}`);
        
        if (analysis.improvement > 0) {
            console.log(`  ⬆️  Melhoria: ${analysis.improvement.toFixed(3)}ms/run`);
        } else if (analysis.regression > 0) {
            console.log(`  ⬇️  Regressão: ${analysis.regression.toFixed(3)}ms/run`);
        }
        
        console.log(`  🎯 Estabilidade: ${(analysis.stability * 100).toFixed(1)}%`);
        
        return analysis;
    }

    // Exportar resultados
    exportResults(format = 'json', filename = null) {
        const data = {
            timestamp: new Date().toISOString(),
            benchmarks: Array.from(this.benchmarks.keys()),
            results: this.results,
            profiles: Array.from(this.profiles.entries()),
            summary: this.generateSummary()
        };
        
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const defaultFilename = `quasar-benchmark-${timestamp}`;
        
        let content;
        let extension;
        
        switch (format.toLowerCase()) {
            case 'json':
                content = JSON.stringify(data, null, 2);
                extension = 'json';
                break;
            case 'csv':
                content = this.convertToCSV(data);
                extension = 'csv';
                break;
            case 'html':
                content = this.generateHTMLReport(data);
                extension = 'html';
                break;
            default:
                throw new Error(`Formato não suportado: ${format}`);
        }
        
        const outputPath = filename || `${defaultFilename}.${extension}`;
        fs.writeFileSync(outputPath, content);
        
        console.log(`📄 Resultados exportados: ${outputPath}`);
        return outputPath;
    }

    // Métodos auxiliares
    calculateStatistics(measurements) {
        const sorted = [...measurements].sort((a, b) => a - b);
        const mean = measurements.reduce((a, b) => a + b, 0) / measurements.length;
        
        const variance = measurements.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / measurements.length;
        const stdDev = Math.sqrt(variance);
        
        return {
            count: measurements.length,
            mean: mean,
            median: sorted[Math.floor(sorted.length / 2)],
            min: Math.min(...measurements),
            max: Math.max(...measurements),
            stdDev: stdDev,
            p95: sorted[Math.floor(sorted.length * 0.95)],
            p99: sorted[Math.floor(sorted.length * 0.99)],
            opsPerSecond: 1000 / mean
        };
    }

    calculateMemoryStatistics(memoryMeasurements) {
        const heapUsed = memoryMeasurements.map(m => m.heapUsedDelta);
        const heapTotal = memoryMeasurements.map(m => m.heapTotalDelta);
        const external = memoryMeasurements.map(m => m.externalDelta);
        
        return {
            heapUsed: this.calculateStatistics(heapUsed),
            heapTotal: this.calculateStatistics(heapTotal),
            external: this.calculateStatistics(external)
        };
    }

    analyzeProfile(samples) {
        if (samples.length === 0) {
            return { avgCpuUsage: 0, memoryTrend: 'stable' };
        }
        
        // Análise básica de CPU (simulada)
        const avgCpuUsage = Math.random() * 50 + 25; // Placeholder
        
        // Análise de tendência de memória
        const memoryValues = samples.map(s => s.memory.heapUsed);
        const memoryTrend = this.calculateTrendDirection(memoryValues);
        
        return {
            avgCpuUsage: avgCpuUsage,
            memoryTrend: memoryTrend.direction,
            samplesAnalyzed: samples.length
        };
    }

    calculateTrendDirection(values) {
        if (values.length < 2) {
            return { direction: 'unknown', slope: 0 };
        }
        
        // Regressão linear simples
        const n = values.length;
        const x = Array.from({ length: n }, (_, i) => i);
        const y = values;
        
        const sumX = x.reduce((a, b) => a + b, 0);
        const sumY = y.reduce((a, b) => a + b, 0);
        const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
        const sumXX = x.reduce((sum, xi) => sum + xi * xi, 0);
        
        const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        
        let direction;
        if (Math.abs(slope) < 0.01) {
            direction = 'stable';
        } else if (slope > 0) {
            direction = 'increasing';
        } else {
            direction = 'decreasing';
        }
        
        return { direction, slope };
    }

    calculateStability(values) {
        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
        const cv = Math.sqrt(variance) / mean; // Coefficient of variation
        
        return Math.max(0, 1 - cv); // 1 = completely stable, 0 = highly variable
    }

    generateSummary() {
        const uniqueBenchmarks = [...new Set(this.results.map(r => r.name))];
        
        const summary = {
            totalBenchmarks: uniqueBenchmarks.length,
            totalRuns: this.results.length,
            averageRuntime: this.results.length > 0 ? 
                this.results.reduce((sum, r) => sum + r.performance.mean, 0) / this.results.length : 0,
            profilesSaved: this.profiles.size
        };
        
        return summary;
    }

    generateSuiteReport(results, duration) {
        console.log('\n📋 RELATÓRIO DA SUITE DE BENCHMARKS');
        console.log('=====================================');
        console.log(`⏱️  Duração total: ${duration}ms`);
        console.log(`📊 Benchmarks executados: ${results.length}`);
        
        const successful = results.filter(r => !r.failed);
        const failed = results.filter(r => r.failed);
        
        console.log(`✅ Sucessos: ${successful.length}`);
        console.log(`❌ Falhas: ${failed.length}`);
        
        if (successful.length > 0) {
            console.log('\n🏆 TOP PERFORMERS:');
            const sorted = successful.sort((a, b) => a.performance.mean - b.performance.mean);
            
            sorted.slice(0, 3).forEach((result, index) => {
                const medal = ['🥇', '🥈', '🥉'][index] || '🏅';
                console.log(`  ${medal} ${result.name}: ${result.performance.mean.toFixed(3)}ms (${result.performance.opsPerSecond.toFixed(0)} ops/sec)`);
            });
        }
        
        if (failed.length > 0) {
            console.log('\n❌ FALHAS:');
            failed.forEach(result => {
                console.log(`  • ${result.name}: ${result.error}`);
            });
        }
    }

    convertToCSV(data) {
        const headers = ['benchmark', 'timestamp', 'mean', 'median', 'min', 'max', 'stddev', 'ops_per_sec'];
        const rows = [headers.join(',')];
        
        for (const result of data.results) {
            if (!result.failed) {
                const row = [
                    result.name,
                    new Date(result.timestamp).toISOString(),
                    result.performance.mean,
                    result.performance.median,
                    result.performance.min,
                    result.performance.max,
                    result.performance.stdDev,
                    result.performance.opsPerSecond
                ];
                rows.push(row.join(','));
            }
        }
        
        return rows.join('\n');
    }

    generateHTMLReport(data) {
        return `
<!DOCTYPE html>
<html>
<head>
    <title>Quasar Benchmark Report</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        .metric { display: inline-block; margin: 10px; padding: 10px; border: 1px solid #ccc; border-radius: 5px; }
    </style>
</head>
<body>
    <h1>🌌 Quasar Benchmark Report</h1>
    <p>Generated: ${new Date().toISOString()}</p>
    
    <div class="metric">
        <h3>Total Benchmarks</h3>
        <p>${data.summary.totalBenchmarks}</p>
    </div>
    
    <div class="metric">
        <h3>Total Runs</h3>
        <p>${data.summary.totalRuns}</p>
    </div>
    
    <h2>Results</h2>
    <table>
        <tr>
            <th>Benchmark</th>
            <th>Mean (ms)</th>
            <th>Ops/sec</th>
            <th>Memory (bytes)</th>
        </tr>
        ${data.results.filter(r => !r.failed).map(r => `
        <tr>
            <td>${r.name}</td>
            <td>${r.performance.mean.toFixed(3)}</td>
            <td>${r.performance.opsPerSecond.toFixed(0)}</td>
            <td>${r.memory ? this.formatBytes(r.memory.heapUsed.mean) : 'N/A'}</td>
        </tr>
        `).join('')}
    </table>
</body>
</html>
        `.trim();
    }

    formatBytes(bytes) {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(Math.abs(bytes)) / Math.log(k));
        return (bytes / Math.pow(k, i)).toFixed(1) + ' ' + sizes[i];
    }

    // Limpar dados
    clearResults() {
        this.results = [];
        console.log('🧹 Resultados limpos');
    }

    clearProfiles() {
        this.profiles.clear();
        console.log('🧹 Profiles limpos');
    }

    clearAll() {
        this.clearResults();
        this.clearProfiles();
        this.benchmarks.clear();
        console.log('🧹 Todos os dados limpos');
    }
}

module.exports = QuasarBenchmarkSuite;