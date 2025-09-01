/**
 * Quasar Logging Module
 * Sistema de logging estruturado para a linguagem Quasar
 */

const fs = require('fs');
const path = require('path');
const { QuasarCallable } = require('../../runtime/runtime');

// === CLASSE LOGGER ===
class QuasarLogger {
    constructor(name = 'quasar') {
        this.name = name;
        this.level = 'INFO';
        this.handlers = [];
        this.formatter = this.defaultFormatter;
        
        // Adicionar handler console por padrão
        this.addConsoleHandler();
    }
    
    setLevel(level) {
        this.level = level.toUpperCase();
        return this;
    }
    
    addConsoleHandler() {
        this.handlers.push({
            type: 'console',
            write: (message) => console.log(message)
        });
        return this;
    }
    
    addFileHandler(filePath) {
        this.handlers.push({
            type: 'file',
            path: filePath,
            write: (message) => {
                try {
                    fs.appendFileSync(filePath, message + '\n');
                } catch (error) {
                    console.error(`Failed to write to log file: ${error.message}`);
                }
            }
        });
        return this;
    }
    
    defaultFormatter(level, message, data, timestamp) {
        const ts = timestamp.toISOString();
        const dataStr = data ? ` | ${JSON.stringify(data)}` : '';
        return `${ts} [${level}] ${this.name}: ${message}${dataStr}`;
    }
    
    log(level, message, data = null) {
        const levels = ['DEBUG', 'INFO', 'WARN', 'ERROR'];
        const currentLevelIndex = levels.indexOf(this.level);
        const messageLevelIndex = levels.indexOf(level);
        
        if (messageLevelIndex < currentLevelIndex) return;
        
        const timestamp = new Date();
        const formattedMessage = this.formatter(level, message, data, timestamp);
        
        this.handlers.forEach(handler => {
            handler.write(formattedMessage);
        });
    }
    
    debug(message, data) { this.log('DEBUG', message, data); }
    info(message, data) { this.log('INFO', message, data); }
    warn(message, data) { this.log('WARN', message, data); }
    error(message, data) { this.log('ERROR', message, data); }
}

// === FUNÇÕES DE LOGGING ===
class CreateLoggerFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const name = args[0] || 'quasar';
        return new QuasarLogger(name);
    }
    toString() { return "<native fn createLogger>"; }
}

class LogFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const level = args[0] || 'INFO';
        const message = args[1] || '';
        const data = args[2] || null;
        const logger = args[3] || this.getDefaultLogger();
        
        logger.log(level.toString().toUpperCase(), message.toString(), data);
        return true;
    }
    
    getDefaultLogger() {
        return new QuasarLogger('default');
    }
    
    toString() { return "<native fn log>"; }
}

class LogInfoFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const message = args[0] || '';
        const data = args[1] || null;
        const logger = args[2] || this.getDefaultLogger();
        
        logger.info(message.toString(), data);
        return true;
    }
    
    getDefaultLogger() {
        return new QuasarLogger('default');
    }
    
    toString() { return "<native fn logInfo>"; }
}

class LogErrorFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const message = args[0] || '';
        const data = args[1] || null;
        const logger = args[2] || this.getDefaultLogger();
        
        logger.error(message.toString(), data);
        return true;
    }
    
    getDefaultLogger() {
        return new QuasarLogger('default');
    }
    
    toString() { return "<native fn logError>"; }
}

module.exports = {
    name: 'logging',
    version: '1.0.0',
    description: 'Structured logging library for Quasar',
    
    functions: {
        'createLogger': CreateLoggerFunction,
        'log': LogFunction,
        'logInfo': LogInfoFunction,
        'logError': LogErrorFunction
    },
    
    classes: {
        'QuasarLogger': QuasarLogger
    }
};