/**
 * Quasar Advanced Debugger
 * Sistema de debugging avançado para linguagem Quasar
 */

const fs = require('fs');
const path = require('path');
const { EventEmitter } = require('events');

class QuasarAdvancedDebugger extends EventEmitter {
    constructor() {
        super();
        this.breakpoints = new Set();
        this.watchedVariables = new Map();
        this.callStack = [];
        this.executionHistory = [];
        this.memorySnapshots = [];
        this.isDebugging = false;
        this.currentFrame = 0;
        this.stepMode = 'none'; // none, over, into, out
        this.lastError = null;
        
        this.debugSettings = {
            maxHistorySize: 1000,
            maxSnapshotSize: 100,
            enableMemoryTracking: true,
            enablePerformanceTracking: true,
            logLevel: 'debug' // debug, info, warn, error
        };
    }

    // Iniciar sessão de debug
    startDebugSession(scriptPath, options = {}) {
        console.log(`🐛 Iniciando debug de: ${scriptPath}`);
        
        this.isDebugging = true;
        this.scriptPath = scriptPath;
        this.debugSettings = { ...this.debugSettings, ...options };
        
        this.emit('session-started', { scriptPath, options });
        
        return this.attachToScript(scriptPath);
    }

    // Anexar ao script
    attachToScript(scriptPath) {
        if (!fs.existsSync(scriptPath)) {
            throw new Error(`Script não encontrado: ${scriptPath}`);
        }
        
        const sourceCode = fs.readFileSync(scriptPath, 'utf8');
        const instrumentedCode = this.instrumentCode(sourceCode);
        
        this.originalCode = sourceCode;
        this.instrumentedCode = instrumentedCode;
        this.sourceLines = sourceCode.split('\n');
        
        console.log('🔧 Código instrumentado para debugging');
        return instrumentedCode;
    }

    // Instrumentar código para debugging
    instrumentCode(sourceCode) {
        const lines = sourceCode.split('\n');
        const instrumented = [];
        
        lines.forEach((line, index) => {
            const lineNumber = index + 1;
            
            // Adicionar hook de linha
            instrumented.push(`__debug_hook(${lineNumber}, '${this.escapeString(line.trim())}');`);
            instrumented.push(line);
            
            // Instrumentar declarações especiais
            if (line.trim().startsWith('orbit ')) {
                instrumented.push(`__debug_function_enter('${this.extractFunctionName(line)}', ${lineNumber});`);
            }
            
            if (line.trim().startsWith('warp ') || line.trim().startsWith('return ')) {
                instrumented.push(`__debug_function_exit(${lineNumber});`);
            }
        });
        
        return instrumented.join('\n');
    }

    // Definir breakpoint
    setBreakpoint(lineNumber, condition = null) {
        const breakpoint = {
            line: lineNumber,
            condition: condition,
            enabled: true,
            hitCount: 0,
            id: Date.now() + Math.random()
        };
        
        this.breakpoints.add(breakpoint);
        
        console.log(`🔴 Breakpoint definido na linha ${lineNumber}${condition ? ` (condição: ${condition})` : ''}`);
        this.emit('breakpoint-set', breakpoint);
        
        return breakpoint.id;
    }

    // Remover breakpoint
    removeBreakpoint(lineNumber) {
        for (const breakpoint of this.breakpoints) {
            if (breakpoint.line === lineNumber) {
                this.breakpoints.delete(breakpoint);
                console.log(`🟢 Breakpoint removido da linha ${lineNumber}`);
                this.emit('breakpoint-removed', { line: lineNumber });
                return true;
            }
        }
        return false;
    }

    // Listar breakpoints
    listBreakpoints() {
        const breakpoints = Array.from(this.breakpoints);
        
        if (breakpoints.length === 0) {
            console.log('📝 Nenhum breakpoint definido');
            return [];
        }
        
        console.log('📝 Breakpoints ativos:');
        breakpoints.forEach(bp => {
            const status = bp.enabled ? '🔴' : '⚪';
            const condition = bp.condition ? ` (${bp.condition})` : '';
            const hits = bp.hitCount > 0 ? ` [${bp.hitCount} hits]` : '';
            
            console.log(`  ${status} Linha ${bp.line}${condition}${hits}`);
        });
        
        return breakpoints;
    }

    // Observar variável
    watchVariable(variableName, callback) {
        this.watchedVariables.set(variableName, {
            name: variableName,
            callback: callback,
            lastValue: undefined,
            changeCount: 0
        });
        
        console.log(`👁️  Observando variável: ${variableName}`);
        this.emit('variable-watched', { name: variableName });
    }

    // Parar de observar variável
    unwatchVariable(variableName) {
        if (this.watchedVariables.has(variableName)) {
            this.watchedVariables.delete(variableName);
            console.log(`👁️  Parou de observar: ${variableName}`);
            this.emit('variable-unwatched', { name: variableName });
            return true;
        }
        return false;
    }

    // Executar próximo passo
    stepOver() {
        this.stepMode = 'over';
        this.continueExecution();
        console.log('👣 Step Over');
    }

    stepInto() {
        this.stepMode = 'into';
        this.continueExecution();
        console.log('👣 Step Into');
    }

    stepOut() {
        this.stepMode = 'out';
        this.continueExecution();
        console.log('👣 Step Out');
    }

    // Continuar execução
    continueExecution() {
        this.stepMode = 'none';
        console.log('▶️  Continuando execução');
        this.emit('continue');
    }

    // Parar execução
    pauseExecution() {
        this.stepMode = 'pause';
        console.log('⏸️  Execução pausada');
        this.emit('pause');
    }

    // Avaliar expressão no contexto atual
    evaluateExpression(expression, context = {}) {
        try {
            // Simular avaliação de expressão
            const result = this.evaluateInContext(expression, context);
            
            console.log(`📊 ${expression} = ${this.formatValue(result)}`);
            return result;
            
        } catch (error) {
            console.error(`❌ Erro ao avaliar '${expression}': ${error.message}`);
            return undefined;
        }
    }

    // Obter stack trace
    getStackTrace() {
        if (this.callStack.length === 0) {
            console.log('📚 Stack vazio');
            return [];
        }
        
        console.log('📚 Stack Trace:');
        this.callStack.forEach((frame, index) => {
            const current = index === this.currentFrame ? '→' : ' ';
            console.log(`${current} ${index}: ${frame.function} (linha ${frame.line})`);
        });
        
        return this.callStack;
    }

    // Obter variáveis locais
    getLocalVariables() {
        if (this.callStack.length === 0) {
            return {};
        }
        
        const currentFrame = this.callStack[this.currentFrame];
        return currentFrame ? currentFrame.locals : {};
    }

    // Obter histórico de execução
    getExecutionHistory(limit = 50) {
        const history = this.executionHistory.slice(-limit);
        
        console.log(`📈 Histórico de execução (últimas ${history.length} operações):`);
        history.forEach((entry, index) => {
            const timestamp = new Date(entry.timestamp).toLocaleTimeString();
            console.log(`  ${index + 1}: [${timestamp}] Linha ${entry.line}: ${entry.operation}`);
        });
        
        return history;
    }

    // Capturar snapshot de memória
    captureMemorySnapshot() {
        const snapshot = {
            timestamp: Date.now(),
            callStack: [...this.callStack],
            watchedVariables: new Map(this.watchedVariables),
            memoryUsage: process.memoryUsage(),
            frame: this.currentFrame
        };
        
        this.memorySnapshots.push(snapshot);
        
        // Manter apenas os últimos snapshots
        if (this.memorySnapshots.length > this.debugSettings.maxSnapshotSize) {
            this.memorySnapshots.shift();
        }
        
        console.log(`📸 Snapshot capturado (${this.memorySnapshots.length} total)`);
        return snapshot;
    }

    // Comparar snapshots
    compareSnapshots(snapshot1, snapshot2) {
        const differences = {
            stackChanges: [],
            variableChanges: [],
            memoryChanges: {}
        };
        
        // Comparar stacks
        if (snapshot1.callStack.length !== snapshot2.callStack.length) {
            differences.stackChanges.push(`Stack size: ${snapshot1.callStack.length} → ${snapshot2.callStack.length}`);
        }
        
        // Comparar memória
        const mem1 = snapshot1.memoryUsage;
        const mem2 = snapshot2.memoryUsage;
        
        differences.memoryChanges = {
            heapUsed: mem2.heapUsed - mem1.heapUsed,
            heapTotal: mem2.heapTotal - mem1.heapTotal,
            external: mem2.external - mem1.external
        };
        
        return differences;
    }

    // Análise de performance
    analyzePerformance() {
        const analysis = {
            totalExecutionTime: 0,
            functionCalls: {},
            hotspots: [],
            memoryGrowth: []
        };
        
        // Analisar histórico
        this.executionHistory.forEach((entry, index) => {
            if (index > 0) {
                const duration = entry.timestamp - this.executionHistory[index - 1].timestamp;
                analysis.totalExecutionTime += duration;
                
                if (entry.operation.startsWith('function_enter:')) {
                    const funcName = entry.operation.split(':')[1];
                    analysis.functionCalls[funcName] = (analysis.functionCalls[funcName] || 0) + 1;
                }
            }
        });
        
        // Identificar hotspots
        for (const [func, count] of Object.entries(analysis.functionCalls)) {
            if (count > 10) { // Threshold arbitrário
                analysis.hotspots.push({ function: func, calls: count });
            }
        }
        
        console.log('🚀 Análise de Performance:');
        console.log(`  ⏱️  Tempo total: ${analysis.totalExecutionTime}ms`);
        console.log(`  📞 Chamadas de função: ${Object.keys(analysis.functionCalls).length}`);
        console.log(`  🔥 Hotspots: ${analysis.hotspots.length}`);
        
        return analysis;
    }

    // Gerar relatório de debug
    generateDebugReport() {
        const report = {
            sessionInfo: {
                scriptPath: this.scriptPath,
                startTime: this.sessionStartTime,
                duration: Date.now() - this.sessionStartTime
            },
            breakpoints: Array.from(this.breakpoints),
            watchedVariables: Array.from(this.watchedVariables.keys()),
            executionStats: {
                totalOperations: this.executionHistory.length,
                functionsEntered: this.callStack.length,
                snapshotsCaptured: this.memorySnapshots.length
            },
            performance: this.analyzePerformance(),
            errors: this.lastError ? [this.lastError] : []
        };
        
        const reportPath = path.join(process.cwd(), `debug-report-${Date.now()}.json`);
        fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
        
        console.log(`📋 Relatório salvo em: ${reportPath}`);
        return report;
    }

    // Hooks para instrumentação
    onLineExecuted(lineNumber, line) {
        this.addExecutionHistory('line', lineNumber, line);
        
        // Verificar breakpoints
        for (const breakpoint of this.breakpoints) {
            if (breakpoint.line === lineNumber && breakpoint.enabled) {
                if (!breakpoint.condition || this.evaluateCondition(breakpoint.condition)) {
                    breakpoint.hitCount++;
                    this.pauseAt(lineNumber, 'breakpoint');
                    return;
                }
            }
        }
        
        // Verificar step mode
        if (this.stepMode !== 'none') {
            this.pauseAt(lineNumber, 'step');
        }
        
        this.emit('line-executed', { line: lineNumber, content: line });
    }

    onFunctionEntered(functionName, lineNumber) {
        const frame = {
            function: functionName,
            line: lineNumber,
            locals: {},
            timestamp: Date.now()
        };
        
        this.callStack.push(frame);
        this.currentFrame = this.callStack.length - 1;
        
        this.addExecutionHistory('function_enter', lineNumber, functionName);
        this.emit('function-entered', { function: functionName, line: lineNumber });
    }

    onFunctionExited(lineNumber) {
        if (this.callStack.length > 0) {
            const frame = this.callStack.pop();
            this.currentFrame = Math.max(0, this.callStack.length - 1);
            
            this.addExecutionHistory('function_exit', lineNumber, frame.function);
            this.emit('function-exited', { function: frame.function, line: lineNumber });
        }
    }

    // Métodos auxiliares
    pauseAt(lineNumber, reason) {
        console.log(`⏸️  Pausado na linha ${lineNumber} (${reason})`);
        
        this.emit('paused', {
            line: lineNumber,
            reason: reason,
            context: this.getDebugContext()
        });
    }

    getDebugContext() {
        return {
            currentLine: this.currentFrame >= 0 ? this.callStack[this.currentFrame]?.line : 0,
            stackTrace: this.callStack,
            localVariables: this.getLocalVariables(),
            watchedVariables: this.getWatchedVariableValues()
        };
    }

    getWatchedVariableValues() {
        const values = {};
        
        for (const [name, watcher] of this.watchedVariables) {
            try {
                values[name] = this.evaluateInContext(name, this.getLocalVariables());
            } catch (error) {
                values[name] = `<error: ${error.message}>`;
            }
        }
        
        return values;
    }

    addExecutionHistory(type, line, operation) {
        const entry = {
            type: type,
            line: line,
            operation: operation,
            timestamp: Date.now()
        };
        
        this.executionHistory.push(entry);
        
        // Limitar tamanho do histórico
        if (this.executionHistory.length > this.debugSettings.maxHistorySize) {
            this.executionHistory.shift();
        }
    }

    evaluateCondition(condition) {
        try {
            // Implementação básica - em um caso real, usaria um parser mais robusto
            return eval(condition);
        } catch (error) {
            console.warn(`⚠️  Erro na condição do breakpoint: ${error.message}`);
            return false;
        }
    }

    evaluateInContext(expression, context) {
        // Implementação simulada
        if (context[expression]) {
            return context[expression];
        }
        
        // Tentar avaliar expressões simples
        if (expression.includes('+') || expression.includes('-') || expression.includes('*')) {
            return eval(expression);
        }
        
        return `<não encontrado: ${expression}>`;
    }

    formatValue(value) {
        if (value === null) return 'null';
        if (value === undefined) return 'undefined';
        if (typeof value === 'string') return `"${value}"`;
        if (typeof value === 'object') return JSON.stringify(value);
        return String(value);
    }

    escapeString(str) {
        return str.replace(/'/g, "\\'").replace(/\n/g, '\\n');
    }

    extractFunctionName(line) {
        const match = line.match(/orbit\s+(\w+)/);
        return match ? match[1] : '<anonymous>';
    }

    // Finalizar sessão
    endDebugSession() {
        console.log('🏁 Finalizando sessão de debug');
        
        this.isDebugging = false;
        const report = this.generateDebugReport();
        
        // Limpar estado
        this.breakpoints.clear();
        this.watchedVariables.clear();
        this.callStack = [];
        this.executionHistory = [];
        this.memorySnapshots = [];
        
        this.emit('session-ended', report);
        return report;
    }
}

module.exports = QuasarAdvancedDebugger;