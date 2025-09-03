/**
 * Quasar YAML Module
 * Biblioteca completa de parser e serializer YAML para a linguagem Quasar
 */

const { QuasarCallable } = require('../../runtime/runtime');

// === PARSER YAML SIMPLES ===
class SimpleYAMLParser {
    constructor() {
        this.lines = [];
        this.currentLine = 0;
    }

    parse(yamlString) {
        this.lines = yamlString.split('\n').map(line => line.replace(/\r$/, ''));
        this.currentLine = 0;
        
        return this.parseValue();
    }

    parseValue(indentLevel = 0) {
        if (this.currentLine >= this.lines.length) {
            return null;
        }

        const line = this.lines[this.currentLine];
        const trimmed = line.trim();
        const currentIndent = this.getIndentLevel(line);

        // Skip empty lines and comments
        if (!trimmed || trimmed.startsWith('#')) {
            this.currentLine++;
            return this.parseValue(indentLevel);
        }

        // Handle arrays
        if (trimmed.startsWith('- ')) {
            return this.parseArray(indentLevel);
        }

        // Handle objects
        if (trimmed.includes(':')) {
            const colonIndex = trimmed.indexOf(':');
            const key = trimmed.substring(0, colonIndex).trim();
            const valueStr = trimmed.substring(colonIndex + 1).trim();

            if (!valueStr) {
                // Multi-line object
                this.currentLine++;
                const value = this.parseValue(currentIndent + 1);
                return { [key]: value };
            } else {
                // Single-line key-value
                this.currentLine++;
                return { [key]: this.parseScalar(valueStr) };
            }
        }

        // Handle scalars
        this.currentLine++;
        return this.parseScalar(trimmed);
    }

    parseArray(indentLevel) {
        const array = [];
        
        while (this.currentLine < this.lines.length) {
            const line = this.lines[this.currentLine];
            const trimmed = line.trim();
            const currentIndent = this.getIndentLevel(line);

            if (!trimmed || trimmed.startsWith('#')) {
                this.currentLine++;
                continue;
            }

            if (currentIndent < indentLevel) {
                break;
            }

            if (trimmed.startsWith('- ')) {
                const valueStr = trimmed.substring(2).trim();
                if (valueStr) {
                    array.push(this.parseScalar(valueStr));
                    this.currentLine++;
                } else {
                    // Multi-line array item
                    this.currentLine++;
                    const value = this.parseValue(currentIndent + 1);
                    array.push(value);
                }
            } else {
                break;
            }
        }

        return array;
    }

    parseScalar(value) {
        // Handle null
        if (value === 'null' || value === '~' || value === '') {
            return null;
        }

        // Handle booleans
        if (value === 'true') return true;
        if (value === 'false') return false;

        // Handle numbers
        if (/^-?\d+$/.test(value)) {
            return parseInt(value, 10);
        }
        if (/^-?\d+\.\d+$/.test(value)) {
            return parseFloat(value);
        }

        // Handle strings
        if ((value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))) {
            return value.slice(1, -1);
        }

        return value;
    }

    getIndentLevel(line) {
        let indent = 0;
        for (const char of line) {
            if (char === ' ') {
                indent++;
            } else if (char === '\t') {
                indent += 4; // Treat tab as 4 spaces
            } else {
                break;
            }
        }
        return indent;
    }
}

// === SERIALIZER YAML ===
class SimpleYAMLSerializer {
    serialize(obj, indent = 0) {
        const spaces = '  '.repeat(indent);
        
        if (obj === null || obj === undefined) {
            return 'null';
        }

        if (typeof obj === 'boolean') {
            return obj.toString();
        }

        if (typeof obj === 'number') {
            return obj.toString();
        }

        if (typeof obj === 'string') {
            // Check if string needs quoting
            if (this.needsQuoting(obj)) {
                return `"${this.escapeString(obj)}"`;
            }
            return obj;
        }

        if (Array.isArray(obj)) {
            if (obj.length === 0) {
                return '[]';
            }

            let yaml = '';
            for (let i = 0; i < obj.length; i++) {
                const item = obj[i];
                if (typeof item === 'object' && item !== null && !Array.isArray(item)) {
                    yaml += `${spaces}- `;
                    const itemYaml = this.serialize(item, indent + 1);
                    if (itemYaml.includes('\n')) {
                        yaml += '\n' + itemYaml.split('\n').map(line => '  ' + spaces + line).join('\n');
                    } else {
                        yaml += itemYaml;
                    }
                } else {
                    yaml += `${spaces}- ${this.serialize(item, 0)}`;
                }
                if (i < obj.length - 1) yaml += '\n';
            }
            return yaml;
        }

        if (typeof obj === 'object') {
            const keys = Object.keys(obj);
            if (keys.length === 0) {
                return '{}';
            }

            let yaml = '';
            for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                const value = obj[key];
                
                yaml += `${spaces}${key}:`;
                
                if (typeof value === 'object' && value !== null) {
                    yaml += '\n' + this.serialize(value, indent + 1);
                } else {
                    yaml += ` ${this.serialize(value, 0)}`;
                }
                
                if (i < keys.length - 1) yaml += '\n';
            }
            return yaml;
        }

        return String(obj);
    }

    needsQuoting(str) {
        // Needs quoting if contains special YAML characters or looks like other types
        return /[:\[\]{}|>@`!"#%&*,\s]/.test(str) ||
               str === 'true' || str === 'false' || str === 'null' ||
               /^-?\d+(\.\d+)?$/.test(str);
    }

    escapeString(str) {
        return str
            .replace(/\\/g, '\\\\')
            .replace(/"/g, '\\"')
            .replace(/\n/g, '\\n')
            .replace(/\t/g, '\\t')
            .replace(/\r/g, '\\r');
    }
}

// === FUNÇÕES YAML PARA QUASAR ===

class YamlParseFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const yamlString = args[0];
        if (typeof yamlString !== 'string') {
            throw new Error("yamlParse() requires a string");
        }
        
        try {
            const parser = new SimpleYAMLParser();
            return parser.parse(yamlString);
        } catch (error) {
            throw new Error(`YAML parse error: ${error.message}`);
        }
    }
    toString() { return "<native fn yamlParse>"; }
}

class YamlStringifyFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const obj = args[0];
        
        try {
            const serializer = new SimpleYAMLSerializer();
            return serializer.serialize(obj);
        } catch (error) {
            throw new Error(`YAML stringify error: ${error.message}`);
        }
    }
    toString() { return "<native fn yamlStringify>"; }
}

class YamlValidateFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const yamlString = args[0];
        if (typeof yamlString !== 'string') return false;
        
        try {
            const parser = new SimpleYAMLParser();
            parser.parse(yamlString);
            return true;
        } catch (error) {
            return false;
        }
    }
    toString() { return "<native fn yamlValidate>"; }
}

module.exports = {
    name: 'yaml',
    version: '1.0.0',
    description: 'YAML parser and serializer library for Quasar',
    
    functions: {
        'yamlParse': YamlParseFunction,
        'yamlStringify': YamlStringifyFunction,
        'yamlValidate': YamlValidateFunction
    }
};