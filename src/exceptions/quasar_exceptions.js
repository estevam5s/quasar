/**
 * Quasar Exceptions System
 * Sistema completo de exceções para linguagem Quasar com palavras-chave cósmicas
 * Keywords: nova (try), eclipse (catch), cosmos (finally)
 */

// Base exception class
class QuasarException {
    constructor(message = '', type = 'QuasarException', details = {}) {
        this.message = message;
        this.type = type;
        this.details = details;
        this.timestamp = new Date().toISOString();
        this.stack = this.generateStackTrace();
        this.cosmic_id = this.generateCosmicId();
    }

    generateStackTrace() {
        const stack = new Error().stack;
        return stack ? stack.split('\n').slice(2) : [];
    }

    generateCosmicId() {
        return `${this.type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    toString() {
        return `${this.type}: ${this.message}`;
    }

    inspect() {
        return `QuasarException(${this.type}: "${this.message}")`;
    }

    // Métodos cósmicos para informações da exceção
    stellar_message() {
        return this.message;
    }

    cosmic_type() {
        return this.type;
    }

    void_details() {
        return this.details;
    }

    galaxy_timestamp() {
        return this.timestamp;
    }

    nebula_stack() {
        return this.stack;
    }
}

// Exceções específicas da linguagem Quasar
class StellarError extends QuasarException {
    constructor(message = 'Stellar system error occurred', details = {}) {
        super(message, 'StellarError', details);
    }
}

class CosmicTypeError extends QuasarException {
    constructor(message = 'Cosmic type mismatch', expectedType = null, actualType = null) {
        super(message, 'CosmicTypeError', { expectedType, actualType });
    }
}

class GalaxyIndexError extends QuasarException {
    constructor(message = 'Galaxy index out of bounds', index = null, maxIndex = null) {
        super(message, 'GalaxyIndexError', { index, maxIndex });
    }
}

class QuantumKeyError extends QuasarException {
    constructor(message = 'Quantum key not found', key = null) {
        super(message, 'QuantumKeyError', { key });
    }
}

class DimensionImportError extends QuasarException {
    constructor(message = 'Dimension import failed', moduleName = null) {
        super(message, 'DimensionImportError', { moduleName });
    }
}

class VoidNullError extends QuasarException {
    constructor(message = 'Void null reference error') {
        super(message, 'VoidNullError');
    }
}

class PulsarRuntimeError extends QuasarException {
    constructor(message = 'Pulsar runtime error', context = {}) {
        super(message, 'PulsarRuntimeError', context);
    }
}

class AuroraValidationError extends QuasarException {
    constructor(message = 'Aurora validation failed', validationRules = {}) {
        super(message, 'AuroraValidationError', { validationRules });
    }
}

// Sistema de tratamento de exceções com palavras-chave cósmicas
class QuasarExceptionHandler {
    constructor() {
        this.handlers = new Map();
        this.globalHandler = null;
        this.logEnabled = true;
        this.cosmicLog = [];
    }

    /**
     * nova() - equivalente ao try
     * Executa código que pode gerar exceções
     */
    nova(tryBlock) {
        return new NovaBlock(tryBlock, this);
    }

    /**
     * registerHandler() - registra manipulador para tipo específico
     */
    registerHandler(exceptionType, handler) {
        this.handlers.set(exceptionType, handler);
        return this;
    }

    /**
     * setGlobalHandler() - define manipulador global
     */
    setGlobalHandler(handler) {
        this.globalHandler = handler;
        return this;
    }

    /**
     * handleException() - processa exceção
     */
    handleException(exception) {
        if (this.logEnabled) {
            this.cosmicLog.push({
                exception: exception,
                timestamp: new Date().toISOString(),
                handled: false
            });
        }

        const handler = this.handlers.get(exception.type) || 
                       this.handlers.get(exception.constructor.name) ||
                       this.globalHandler;

        if (handler) {
            try {
                const result = handler(exception);
                this.markAsHandled(exception);
                return result;
            } catch (handlerError) {
                console.error('Handler error:', handlerError);
                throw exception;
            }
        }

        throw exception;
    }

    markAsHandled(exception) {
        const logEntry = this.cosmicLog.find(entry => 
            entry.exception.cosmic_id === exception.cosmic_id
        );
        if (logEntry) {
            logEntry.handled = true;
        }
    }

    /**
     * cosmic_log_exceptions() - obtém log de exceções
     */
    cosmic_log_exceptions() {
        return [...this.cosmicLog];
    }

    /**
     * void_clear_log() - limpa log de exceções
     */
    void_clear_log() {
        this.cosmicLog = [];
        return this;
    }
}

// Classe para bloco nova (try)
class NovaBlock {
    constructor(tryBlock, handler) {
        this.tryBlock = tryBlock;
        this.handler = handler;
        this.eclipseHandlers = [];
        this.cosmosBlock = null;
    }

    /**
     * eclipse() - equivalente ao catch
     * Define tratamento para exceções
     */
    eclipse(exceptionType, catchBlock) {
        if (typeof exceptionType === 'function' && !catchBlock) {
            // Se apenas um parâmetro, trata todas as exceções
            catchBlock = exceptionType;
            exceptionType = null;
        }

        this.eclipseHandlers.push({
            type: exceptionType,
            handler: catchBlock
        });
        return this;
    }

    /**
     * cosmos() - equivalente ao finally
     * Define código que sempre executa
     */
    cosmos(finallyBlock) {
        this.cosmosBlock = finallyBlock;
        return this;
    }

    /**
     * execute() - executa o bloco try-catch-finally
     */
    async execute() {
        let result = null;
        let caughtException = null;

        try {
            result = await this.tryBlock();
        } catch (error) {
            const exception = error instanceof QuasarException ? 
                error : new PulsarRuntimeError(error.message, { originalError: error });

            caughtException = exception;
            let handled = false;

            // Procura handler específico
            for (const eclipseHandler of this.eclipseHandlers) {
                const shouldHandle = !eclipseHandler.type || 
                                   exception.type === eclipseHandler.type ||
                                   exception.constructor.name === eclipseHandler.type ||
                                   (typeof eclipseHandler.type === 'function' && 
                                    exception instanceof eclipseHandler.type);

                if (shouldHandle) {
                    try {
                        result = await eclipseHandler.handler(exception);
                        handled = true;
                        break;
                    } catch (handlerError) {
                        throw new PulsarRuntimeError(
                            'Exception handler failed', 
                            { originalException: exception, handlerError }
                        );
                    }
                }
            }

            if (!handled) {
                throw exception;
            }
        } finally {
            if (this.cosmosBlock) {
                try {
                    await this.cosmosBlock(caughtException, result);
                } catch (finallyError) {
                    throw new PulsarRuntimeError(
                        'Finally block failed', 
                        { finallyError, originalResult: result }
                    );
                }
            }
        }

        return result;
    }
}

// Funções utilitárias para validação e assertions
class CosmicValidator {
    /**
     * stellar_assert(condition, message) - assertion cósmica
     */
    static stellar_assert(condition, message = 'Stellar assertion failed') {
        if (!condition) {
            throw new AuroraValidationError(message);
        }
        return true;
    }

    /**
     * galaxy_require_type(value, expectedType, message) - validação de tipo
     */
    static galaxy_require_type(value, expectedType, message = null) {
        const actualType = Array.isArray(value) ? 'array' : typeof value;
        const msg = message || `Expected ${expectedType}, got ${actualType}`;
        
        if (actualType !== expectedType) {
            throw new CosmicTypeError(msg, expectedType, actualType);
        }
        return value;
    }

    /**
     * void_require_not_null(value, message) - validação não-nulo
     */
    static void_require_not_null(value, message = 'Value cannot be null or undefined') {
        if (value === null || value === undefined) {
            throw new VoidNullError(message);
        }
        return value;
    }

    /**
     * quantum_require_range(value, min, max, message) - validação de intervalo
     */
    static quantum_require_range(value, min, max, message = null) {
        const msg = message || `Value ${value} must be between ${min} and ${max}`;
        
        if (value < min || value > max) {
            throw new AuroraValidationError(msg, { value, min, max });
        }
        return value;
    }

    /**
     * nebula_validate_schema(object, schema) - validação de esquema
     */
    static nebula_validate_schema(object, schema) {
        const validateProperty = (obj, key, rule) => {
            const value = obj[key];
            
            if (rule.required && (value === undefined || value === null)) {
                throw new AuroraValidationError(`Property ${key} is required`);
            }
            
            if (value !== undefined && rule.type) {
                const actualType = Array.isArray(value) ? 'array' : typeof value;
                if (actualType !== rule.type) {
                    throw new CosmicTypeError(
                        `Property ${key} must be of type ${rule.type}`, 
                        rule.type, 
                        actualType
                    );
                }
            }
            
            if (value !== undefined && rule.validator) {
                if (!rule.validator(value)) {
                    throw new AuroraValidationError(
                        `Property ${key} failed custom validation`
                    );
                }
            }
        };

        Object.entries(schema).forEach(([key, rule]) => {
            validateProperty(object, key, rule);
        });

        return object;
    }
}

// Sistema de retry com backoff exponencial
class CosmicRetry {
    constructor(maxAttempts = 3, baseDelay = 1000, maxDelay = 10000) {
        this.maxAttempts = maxAttempts;
        this.baseDelay = baseDelay;
        this.maxDelay = maxDelay;
    }

    /**
     * nova_with_retry() - executa com retry automático
     */
    async nova_with_retry(operation, shouldRetry = null) {
        let lastException = null;

        for (let attempt = 1; attempt <= this.maxAttempts; attempt++) {
            try {
                return await operation(attempt);
            } catch (error) {
                const exception = error instanceof QuasarException ? 
                    error : new PulsarRuntimeError(error.message, { originalError: error });

                lastException = exception;

                if (attempt === this.maxAttempts) {
                    break;
                }

                if (shouldRetry && !shouldRetry(exception, attempt)) {
                    break;
                }

                const delay = Math.min(
                    this.baseDelay * Math.pow(2, attempt - 1),
                    this.maxDelay
                );

                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }

        throw lastException;
    }
}

// Instância global do handler de exceções
const globalExceptionHandler = new QuasarExceptionHandler();

// Função de conveniência para nova-eclipse-cosmos
function nova(tryBlock) {
    return globalExceptionHandler.nova(tryBlock);
}

// Função para criar exceções personalizadas
function createCosmicException(name, baseClass = QuasarException) {
    return class extends baseClass {
        constructor(message = `${name} occurred`, details = {}) {
            super(message, name, details);
        }
    };
}

module.exports = {
    // Classes base
    QuasarException,
    
    // Exceções específicas
    StellarError,
    CosmicTypeError,
    GalaxyIndexError,
    QuantumKeyError,
    DimensionImportError,
    VoidNullError,
    PulsarRuntimeError,
    AuroraValidationError,
    
    // Sistema de tratamento
    QuasarExceptionHandler,
    NovaBlock,
    
    // Utilitários
    CosmicValidator,
    CosmicRetry,
    
    // Instância global
    globalExceptionHandler,
    
    // Funções de conveniência
    nova,
    createCosmicException,
    
    // Keywords aliases para facilitar uso
    eclipse: (type, handler) => ({ type, handler }),
    cosmos: (block) => ({ finallyBlock: block })
};