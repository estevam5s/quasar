/**
 * Quasar Data Analysis Module
 * Biblioteca completa de análise de dados para a linguagem Quasar
 */

const { QuasarCallable, QuasarDict } = require('../../runtime/runtime');

// === CLASSE DATASET ===
class QuasarDataset {
    constructor(data = []) {
        this.data = Array.isArray(data) ? data : [];
        this.columns = this.data.length > 0 ? Object.keys(this.data[0]) : [];
    }
    
    // Métodos básicos
    size() { return this.data.length; }
    shape() { return [this.data.length, this.columns.length]; }
    head(n = 5) { return this.data.slice(0, n); }
    tail(n = 5) { return this.data.slice(-n); }
    
    // Seleção de dados
    select(columns) {
        if (!Array.isArray(columns)) columns = [columns];
        return new QuasarDataset(
            this.data.map(row => {
                const newRow = {};
                columns.forEach(col => {
                    if (this.columns.includes(col)) {
                        newRow[col] = row[col];
                    }
                });
                return newRow;
            })
        );
    }
    
    filter(predicate) {
        return new QuasarDataset(this.data.filter(predicate));
    }
    
    // Operações de agregação
    groupBy(column) {
        const groups = {};
        this.data.forEach(row => {
            const key = row[column];
            if (!groups[key]) groups[key] = [];
            groups[key].push(row);
        });
        
        return Object.keys(groups).map(key => ({
            key: key,
            data: new QuasarDataset(groups[key]),
            count: groups[key].length
        }));
    }
    
    // Estatísticas descritivas
    describe() {
        const stats = {};
        const numericColumns = this.columns.filter(col => 
            this.data.every(row => typeof row[col] === 'number')
        );
        
        numericColumns.forEach(col => {
            const values = this.data.map(row => row[col]).filter(v => v != null);
            if (values.length === 0) return;
            
            values.sort((a, b) => a - b);
            const sum = values.reduce((acc, val) => acc + val, 0);
            const mean = sum / values.length;
            const variance = values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / values.length;
            
            stats[col] = {
                count: values.length,
                mean: mean,
                std: Math.sqrt(variance),
                min: values[0],
                '25%': values[Math.floor(values.length * 0.25)],
                '50%': values[Math.floor(values.length * 0.5)],
                '75%': values[Math.floor(values.length * 0.75)],
                max: values[values.length - 1]
            };
        });
        
        return stats;
    }
    
    // Correlação
    correlation(col1, col2) {
        const values1 = this.data.map(row => row[col1]).filter(v => v != null && typeof v === 'number');
        const values2 = this.data.map(row => row[col2]).filter(v => v != null && typeof v === 'number');
        
        if (values1.length !== values2.length || values1.length === 0) {
            throw new Error("Cannot calculate correlation: invalid data");
        }
        
        const mean1 = values1.reduce((acc, val) => acc + val, 0) / values1.length;
        const mean2 = values2.reduce((acc, val) => acc + val, 0) / values2.length;
        
        let numerator = 0;
        let sumSq1 = 0;
        let sumSq2 = 0;
        
        for (let i = 0; i < values1.length; i++) {
            const diff1 = values1[i] - mean1;
            const diff2 = values2[i] - mean2;
            numerator += diff1 * diff2;
            sumSq1 += diff1 * diff1;
            sumSq2 += diff2 * diff2;
        }
        
        const denominator = Math.sqrt(sumSq1 * sumSq2);
        return denominator === 0 ? 0 : numerator / denominator;
    }
}

// === FUNÇÕES DE DATASET ===
class CreateDatasetFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const data = args[0];
        if (!Array.isArray(data)) throw new Error("createDataset() requires an array");
        return new QuasarDataset(data);
    }
    toString() { return "<native fn createDataset>"; }
}

class LoadCsvFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const csvData = args[0];
        if (typeof csvData !== 'string') throw new Error("loadCsv() requires a string");
        
        const lines = csvData.trim().split('\n');
        if (lines.length === 0) return new QuasarDataset([]);
        
        const headers = lines[0].split(',').map(h => h.trim());
        const data = [];
        
        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',').map(v => v.trim());
            const row = {};
            
            headers.forEach((header, index) => {
                let value = values[index] || '';
                // Try to convert to number
                const numValue = parseFloat(value);
                row[header] = !isNaN(numValue) && isFinite(numValue) ? numValue : value;
            });
            
            data.push(row);
        }
        
        return new QuasarDataset(data);
    }
    toString() { return "<native fn loadCsv>"; }
}

class DatasetSelectFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const dataset = args[0];
        const columns = args[1];
        if (!(dataset instanceof QuasarDataset)) {
            throw new Error("datasetSelect() requires a dataset");
        }
        return dataset.select(columns);
    }
    toString() { return "<native fn datasetSelect>"; }
}

class DatasetFilterFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const dataset = args[0];
        const predicate = args[1];
        if (!(dataset instanceof QuasarDataset)) {
            throw new Error("datasetFilter() requires a dataset");
        }
        return dataset.filter(predicate);
    }
    toString() { return "<native fn datasetFilter>"; }
}

class DatasetGroupByFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const dataset = args[0];
        const column = args[1];
        if (!(dataset instanceof QuasarDataset)) {
            throw new Error("datasetGroupBy() requires a dataset");
        }
        return dataset.groupBy(column);
    }
    toString() { return "<native fn datasetGroupBy>"; }
}

class DatasetDescribeFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const dataset = args[0];
        if (!(dataset instanceof QuasarDataset)) {
            throw new Error("datasetDescribe() requires a dataset");
        }
        return dataset.describe();
    }
    toString() { return "<native fn datasetDescribe>"; }
}

class DatasetCorrelationFunction extends QuasarCallable {
    arity() { return 3; }
    call(interpreter, args) {
        const dataset = args[0];
        const col1 = args[1];
        const col2 = args[2];
        if (!(dataset instanceof QuasarDataset)) {
            throw new Error("datasetCorrelation() requires a dataset");
        }
        return dataset.correlation(col1, col2);
    }
    toString() { return "<native fn datasetCorrelation>"; }
}

// === ANÁLISE ESTATÍSTICA AVANÇADA ===
class LinearRegressionFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const x = args[0];
        const y = args[1];
        
        if (!Array.isArray(x) || !Array.isArray(y) || x.length !== y.length) {
            throw new Error("linearRegression() requires arrays of equal length");
        }
        
        const n = x.length;
        if (n === 0) throw new Error("Cannot perform regression on empty arrays");
        
        const sumX = x.reduce((acc, val) => acc + val, 0);
        const sumY = y.reduce((acc, val) => acc + val, 0);
        const sumXY = x.reduce((acc, val, i) => acc + val * y[i], 0);
        const sumXX = x.reduce((acc, val) => acc + val * val, 0);
        
        const meanX = sumX / n;
        const meanY = sumY / n;
        
        const slope = (sumXY - n * meanX * meanY) / (sumXX - n * meanX * meanX);
        const intercept = meanY - slope * meanX;
        
        // R-squared
        const yPred = x.map(val => slope * val + intercept);
        const ssRes = y.reduce((acc, val, i) => acc + Math.pow(val - yPred[i], 2), 0);
        const ssTot = y.reduce((acc, val) => acc + Math.pow(val - meanY, 2), 0);
        const rSquared = 1 - (ssRes / ssTot);
        
        return {
            slope: slope,
            intercept: intercept,
            rSquared: rSquared,
            equation: `y = ${slope.toFixed(4)}x + ${intercept.toFixed(4)}`,
            predict: (xVal) => slope * xVal + intercept
        };
    }
    toString() { return "<native fn linearRegression>"; }
}

class TTestFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const sample1 = args[0];
        const sample2 = args[1];
        
        if (!Array.isArray(sample1) || !Array.isArray(sample2)) {
            throw new Error("tTest() requires two arrays");
        }
        
        if (sample1.length === 0 || sample2.length === 0) {
            throw new Error("Cannot perform t-test on empty arrays");
        }
        
        const mean1 = sample1.reduce((acc, val) => acc + val, 0) / sample1.length;
        const mean2 = sample2.reduce((acc, val) => acc + val, 0) / sample2.length;
        
        const var1 = sample1.reduce((acc, val) => acc + Math.pow(val - mean1, 2), 0) / (sample1.length - 1);
        const var2 = sample2.reduce((acc, val) => acc + Math.pow(val - mean2, 2), 0) / (sample2.length - 1);
        
        const pooledStd = Math.sqrt(var1 / sample1.length + var2 / sample2.length);
        const tStatistic = (mean1 - mean2) / pooledStd;
        const degreesOfFreedom = sample1.length + sample2.length - 2;
        
        return {
            tStatistic: tStatistic,
            degreesOfFreedom: degreesOfFreedom,
            mean1: mean1,
            mean2: mean2,
            difference: mean1 - mean2,
            significance: Math.abs(tStatistic) > 2.0 ? 'Significant' : 'Not Significant'
        };
    }
    toString() { return "<native fn tTest>"; }
}

// === ANÁLISE DE SÉRIES TEMPORAIS ===
class MovingAverageFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const data = args[0];
        const window = args[1];
        
        if (!Array.isArray(data)) throw new Error("movingAverage() requires an array");
        if (typeof window !== 'number' || window <= 0) {
            throw new Error("movingAverage() requires positive window size");
        }
        
        const result = [];
        for (let i = 0; i < data.length; i++) {
            if (i < window - 1) {
                result.push(null);
            } else {
                const sum = data.slice(i - window + 1, i + 1).reduce((acc, val) => acc + val, 0);
                result.push(sum / window);
            }
        }
        
        return result;
    }
    toString() { return "<native fn movingAverage>"; }
}

class TrendAnalysisFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const data = args[0];
        if (!Array.isArray(data) || data.length < 3) {
            throw new Error("trendAnalysis() requires array with at least 3 elements");
        }
        
        // Análise de tendência usando diferenças consecutivas
        const differences = [];
        for (let i = 1; i < data.length; i++) {
            differences.push(data[i] - data[i - 1]);
        }
        
        const avgDifference = differences.reduce((acc, val) => acc + val, 0) / differences.length;
        
        let increasing = 0;
        let decreasing = 0;
        let stable = 0;
        
        differences.forEach(diff => {
            if (diff > 0.01) increasing++;
            else if (diff < -0.01) decreasing++;
            else stable++;
        });
        
        const trend = increasing > decreasing ? 
                     (increasing > stable ? 'Increasing' : 'Mixed Increasing') :
                     (decreasing > stable ? 'Decreasing' : 'Mixed Decreasing');
        
        return {
            trend: trend,
            averageChange: avgDifference,
            increasingPeriods: increasing,
            decreasingPeriods: decreasing,
            stablePeriods: stable,
            volatility: Math.sqrt(differences.reduce((acc, val) => acc + Math.pow(val - avgDifference, 2), 0) / differences.length)
        };
    }
    toString() { return "<native fn trendAnalysis>"; }
}

// === VISUALIZAÇÃO DE DADOS (texto) ===
class TextHistogramFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const data = args[0];
        const bins = args[1] || 10;
        
        if (!Array.isArray(data)) throw new Error("textHistogram() requires an array");
        
        const numData = data.filter(x => typeof x === 'number');
        if (numData.length === 0) throw new Error("No numeric data found");
        
        const min = Math.min(...numData);
        const max = Math.max(...numData);
        const binWidth = (max - min) / bins;
        
        const histogram = Array(bins).fill(0);
        const binLabels = [];
        
        for (let i = 0; i < bins; i++) {
            const binStart = min + i * binWidth;
            const binEnd = min + (i + 1) * binWidth;
            binLabels.push(`${binStart.toFixed(2)}-${binEnd.toFixed(2)}`);
        }
        
        numData.forEach(value => {
            const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
            histogram[binIndex]++;
        });
        
        const maxCount = Math.max(...histogram);
        const scale = 50; // Maximum width of bars
        
        let result = '\nHistogram:\n';
        result += '=' * 50 + '\n';
        
        for (let i = 0; i < bins; i++) {
            const barLength = Math.round((histogram[i] / maxCount) * scale);
            const bar = '█'.repeat(barLength);
            result += `${binLabels[i].padEnd(15)} |${bar} (${histogram[i]})\n`;
        }
        
        return result;
    }
    toString() { return "<native fn textHistogram>"; }
}

// === EXPORTAÇÃO DO MÓDULO ===
module.exports = {
    name: 'dataanalysis',
    version: '1.0.0',
    description: 'Complete data analysis library for Quasar',
    
    functions: {
        // Dataset operations
        'createDataset': CreateDatasetFunction,
        'loadCsv': LoadCsvFunction,
        'datasetSelect': DatasetSelectFunction,
        'datasetFilter': DatasetFilterFunction,
        'datasetGroupBy': DatasetGroupByFunction,
        'datasetDescribe': DatasetDescribeFunction,
        'datasetCorrelation': DatasetCorrelationFunction,
        
        // Statistical analysis
        'linearRegression': LinearRegressionFunction,
        'tTest': TTestFunction,
        
        // Time series analysis
        'movingAverage': MovingAverageFunction,
        'trendAnalysis': TrendAnalysisFunction,
        
        // Visualization
        'textHistogram': TextHistogramFunction
    },
    
    classes: {
        'QuasarDataset': QuasarDataset
    },
    
    constants: {
        SIGNIFICANCE_LEVEL: 0.05,
        DEFAULT_BINS: 10,
        MIN_SAMPLE_SIZE: 3
    }
};