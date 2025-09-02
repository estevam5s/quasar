/**
 * String Interpolation for Quasar Language
 * Implementa interpolação de strings com sintaxe {variavel}
 */

class StringInterpolator {
    constructor(interpreter) {
        this.interpreter = interpreter;
    }

    // Interpola string com variáveis usando {nome}
    interpolate(template, environment) {
        if (typeof template !== 'string') {
            return template;
        }

        // Regex para encontrar expressões {variavel} ou {expressão}
        const interpolationPattern = /\{([^}]+)\}/g;
        
        return template.replace(interpolationPattern, (match, expression) => {
            try {
                // Remove espaços em branco
                expression = expression.trim();
                
                // Tenta avaliar a expressão
                const result = this.evaluateExpression(expression, environment);
                
                // Converte resultado para string
                return this.valueToString(result);
                
            } catch (error) {
                // Se não conseguir avaliar, mantém o texto original
                return match;
            }
        });
    }

    // Avalia uma expressão simples no contexto atual
    evaluateExpression(expression, environment) {
        // Casos simples: apenas nome de variável
        if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(expression)) {
            const value = environment.get(expression);
            if (value === undefined) {
                throw new Error(`Variable '${expression}' not found`);
            }
            return value;
        }
        
        // Casos mais complexos: propriedades de objeto
        if (expression.includes('.')) {
            return this.evaluatePropertyAccess(expression, environment);
        }
        
        // Operações matemáticas simples
        if (/^[\d\s+\-*/().\w]+$/.test(expression)) {
            return this.evaluateSimpleMath(expression, environment);
        }
        
        // Chamadas de função simples
        if (expression.includes('(') && expression.includes(')')) {
            return this.evaluateFunctionCall(expression, environment);
        }
        
        throw new Error(`Cannot evaluate expression: ${expression}`);
    }

    // Avalia acesso a propriedades (obj.prop)
    evaluatePropertyAccess(expression, environment) {
        const parts = expression.split('.');
        let current = environment.get(parts[0]);
        
        if (current === undefined) {
            throw new Error(`Variable '${parts[0]}' not found`);
        }
        
        for (let i = 1; i < parts.length; i++) {
            const prop = parts[i];
            if (current && typeof current === 'object' && prop in current) {
                current = current[prop];
            } else {
                throw new Error(`Property '${prop}' not found`);
            }
        }
        
        return current;
    }

    // Avalia expressões matemáticas simples
    evaluateSimpleMath(expression, environment) {
        // Substitui nomes de variáveis pelos seus valores
        const variablePattern = /[a-zA-Z_][a-zA-Z0-9_]*/g;
        
        const evaluatedExpression = expression.replace(variablePattern, (varName) => {
            const value = environment.get(varName);
            if (value !== undefined && typeof value === 'number') {
                return value.toString();
            }
            return varName; // Mantém se não for número
        });
        
        // Avalia a expressão de forma segura
        try {
            // Só permite operações matemáticas básicas
            if (/^[\d\s+\-*/().]+$/.test(evaluatedExpression)) {
                return Function('"use strict"; return (' + evaluatedExpression + ')')();
            }
        } catch (error) {
            throw new Error(`Math evaluation error: ${error.message}`);
        }
        
        throw new Error(`Invalid math expression: ${expression}`);
    }

    // Avalia chamadas de função simples
    evaluateFunctionCall(expression, environment) {
        const funcPattern = /^([a-zA-Z_][a-zA-Z0-9_]*)\s*\(\s*(.*?)\s*\)$/;
        const match = expression.match(funcPattern);
        
        if (!match) {
            throw new Error(`Invalid function call: ${expression}`);
        }
        
        const funcName = match[1];
        const argsStr = match[2];
        
        // Busca função no ambiente
        const func = environment.get(funcName);
        if (!func || typeof func.call !== 'function') {
            throw new Error(`Function '${funcName}' not found or not callable`);
        }
        
        // Processa argumentos simples
        const args = [];
        if (argsStr.trim()) {
            const argParts = argsStr.split(',');
            for (const argPart of argParts) {
                const arg = argPart.trim();
                
                // String literal
                if (arg.startsWith('"') && arg.endsWith('"')) {
                    args.push(arg.slice(1, -1));
                }
                // Número
                else if (/^\d+(\.\d+)?$/.test(arg)) {
                    args.push(parseFloat(arg));
                }
                // Variável
                else {
                    const value = environment.get(arg);
                    if (value !== undefined) {
                        args.push(value);
                    } else {
                        args.push(arg);
                    }
                }
            }
        }
        
        // Chama função
        return func.call(this.interpreter, args);
    }

    // Converte valor para string considerando tipos Quasar
    valueToString(value) {
        if (value === null) return 'space';
        if (value === true) return 'energy';
        if (value === false) return 'matter';
        if (value === undefined) return 'undefined';
        
        // Objetos Quasar
        if (value && typeof value.toString === 'function') {
            const str = value.toString();
            if (str !== '[object Object]') {
                return str;
            }
        }
        
        // Arrays/Lists
        if (Array.isArray(value)) {
            return '[' + value.map(v => this.valueToString(v)).join(', ') + ']';
        }
        
        // Objetos
        if (typeof value === 'object' && value !== null) {
            const pairs = [];
            for (const [key, val] of Object.entries(value)) {
                pairs.push(`${key}: ${this.valueToString(val)}`);
            }
            return '{' + pairs.join(', ') + '}';
        }
        
        return String(value);
    }

    // Detecta se uma string contém interpolação
    hasInterpolation(str) {
        return typeof str === 'string' && /\{[^}]+\}/.test(str);
    }

    // Processa template literal completo (strings multilinha com """)
    processTemplateLiteral(template, environment) {
        // Remove delimitadores de template literal
        let content = template;
        if (content.startsWith('"""') && content.endsWith('"""')) {
            content = content.slice(3, -3);
        }
        
        // Processa interpolação
        return this.interpolate(content, environment);
    }
}

module.exports = { StringInterpolator };