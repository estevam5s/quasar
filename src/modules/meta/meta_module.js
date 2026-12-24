/**
 * Quasar Metaprogramming and Reflection Module
 * Advanced metaprogramming, reflection, and runtime manipulation
 */

const { QuasarCallable, QuasarFunction, QuasarClass } = require('../../runtime/runtime');

// Type reflection and inspection
class ReflectTypeFunction extends QuasarCallable {
    arity() { return 1; }

    call(interpreter, args) {
        const [value] = args;
        
        const baseType = typeof value;
        let detailedType = baseType;
        
        // More specific type detection
        if (baseType === 'object' && value !== null) {
            if (Array.isArray(value)) {
                detailedType = 'array';
            } else if (value instanceof Date) {
                detailedType = 'date';
            } else if (value instanceof RegExp) {
                detailedType = 'regex';
            } else if (value.constructor && value.constructor.name) {
                detailedType = value.constructor.name.toLowerCase();
            }
        } else if (baseType === 'number') {
            detailedType = Number.isInteger(value) ? 'integer' : 'float';
        }
        
        return {
            type: detailedType,
            baseType: baseType,
            isArray: Array.isArray(value),
            isObject: baseType === 'object' && value !== null && !Array.isArray(value),
            isFunction: baseType === 'function' || value instanceof QuasarCallable,
            isClass: value instanceof QuasarClass,
            constructor: value && value.constructor ? value.constructor.name : null
        };
    }

    toString() { return "<native fn reflectType>"; }
}

// Property inspection
class GetPropertiesFunction extends QuasarCallable {
    arity() { return 1; }

    call(interpreter, args) {
        const [obj] = args;
        
        if (!obj || typeof obj !== 'object') {
            return [];
        }
        
        const properties = [];
        
        // Get own properties
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                properties.push({
                    name: key,
                    value: obj[key],
                    type: typeof obj[key],
                    enumerable: true,
                    writable: true
                });
            }
        }
        
        // Get prototype properties if available
        const proto = Object.getPrototypeOf(obj);
        if (proto && proto !== Object.prototype) {
            for (const key in proto) {
                if (typeof proto[key] === 'function') {
                    properties.push({
                        name: key,
                        value: proto[key],
                        type: 'method',
                        enumerable: false,
                        writable: false
                    });
                }
            }
        }
        
        return properties;
    }

    toString() { return "<native fn getProperties>"; }
}

// Dynamic property access
class GetPropertyFunction extends QuasarCallable {
    arity() { return 2; }

    call(interpreter, args) {
        const [obj, propertyName] = args;
        
        if (!obj || typeof obj !== 'object') {
            throw new Error("getProperty() requires an object");
        }
        
        if (typeof propertyName !== 'string') {
            throw new Error("getProperty() requires a string property name");
        }
        
        return obj[propertyName];
    }

    toString() { return "<native fn getProperty>"; }
}

class SetPropertyFunction extends QuasarCallable {
    arity() { return 3; }

    call(interpreter, args) {
        const [obj, propertyName, value] = args;
        
        if (!obj || typeof obj !== 'object') {
            throw new Error("setProperty() requires an object");
        }
        
        if (typeof propertyName !== 'string') {
            throw new Error("setProperty() requires a string property name");
        }
        
        obj[propertyName] = value;
        return obj;
    }

    toString() { return "<native fn setProperty>"; }
}

// Method invocation
class InvokeMethodFunction extends QuasarCallable {
    arity() { return 3; }

    call(interpreter, args) {
        const [obj, methodName, methodArgs] = args;
        
        if (!obj || typeof obj !== 'object') {
            throw new Error("invokeMethod() requires an object");
        }
        
        if (typeof methodName !== 'string') {
            throw new Error("invokeMethod() requires a string method name");
        }
        
        const method = obj[methodName];
        if (typeof method !== 'function' && !(method instanceof QuasarCallable)) {
            throw new Error(`Method '${methodName}' not found or not callable`);
        }
        
        const argsArray = Array.isArray(methodArgs) ? methodArgs : [];
        
        if (method instanceof QuasarCallable) {
            return method.call(interpreter, argsArray);
        } else {
            return method.apply(obj, argsArray);
        }
    }

    toString() { return "<native fn invokeMethod>"; }
}

// Class creation at runtime
class CreateClassFunction extends QuasarCallable {
    arity() { return 3; }

    call(interpreter, args) {
        const [className, methods, properties] = args;
        
        if (typeof className !== 'string') {
            throw new Error("createClass() requires a string class name");
        }
        
        const methodsObj = methods || {};
        const propsObj = properties || {};
        
        // Create a dynamic class constructor
        function DynamicClass() {
            // Initialize properties
            for (const [key, value] of Object.entries(propsObj)) {
                this[key] = typeof value === 'function' ? value() : value;
            }
            
            // Call init method if available
            if (methodsObj.init && typeof methodsObj.init === 'function') {
                methodsObj.init.apply(this, arguments);
            }
        }
        
        // Add methods to prototype
        for (const [methodName, methodFunc] of Object.entries(methodsObj)) {
            if (typeof methodFunc === 'function' || methodFunc instanceof QuasarCallable) {
                DynamicClass.prototype[methodName] = methodFunc;
            }
        }
        
        // Set class name
        Object.defineProperty(DynamicClass, 'name', { value: className });
        
        return DynamicClass;
    }

    toString() { return "<native fn createClass>"; }
}

// Code generation and template system
class CodeTemplate {
    constructor(template) {
        this.template = template;
        this.placeholders = this.findPlaceholders();
    }

    findPlaceholders() {
        const regex = /\$\{([^}]+)\}/g;
        const placeholders = [];
        let match;
        
        while ((match = regex.exec(this.template)) !== null) {
            placeholders.push(match[1]);
        }
        
        return [...new Set(placeholders)]; // Remove duplicates
    }

    render(values) {
        let result = this.template;
        
        for (const placeholder of this.placeholders) {
            if (values.hasOwnProperty(placeholder)) {
                const regex = new RegExp(`\\$\\{${placeholder}\\}`, 'g');
                result = result.replace(regex, values[placeholder]);
            }
        }
        
        return result;
    }
}

class CreateTemplateFunction extends QuasarCallable {
    arity() { return 1; }

    call(interpreter, args) {
        const [templateString] = args;
        
        if (typeof templateString !== 'string') {
            throw new Error("createTemplate() requires a string template");
        }
        
        const template = new CodeTemplate(templateString);
        
        return {
            render: (values) => template.render(values || {}),
            placeholders: template.placeholders,
            template: templateString,
            type: 'code_template'
        };
    }

    toString() { return "<native fn createTemplate>"; }
}

// Dynamic function creation
class CreateFunctionFunction extends QuasarCallable {
    arity() { return 3; }

    call(interpreter, args) {
        const [name, parameters, body] = args;
        
        if (typeof name !== 'string') {
            throw new Error("createFunction() requires a string name");
        }
        
        const params = Array.isArray(parameters) ? parameters : [];
        
        if (typeof body !== 'string') {
            throw new Error("createFunction() requires a string body");
        }
        
        // Create function wrapper
        class DynamicFunction extends QuasarCallable {
            constructor() {
                super();
                this.functionName = name;
                this.params = params;
                this.body = body;
            }

            arity() {
                return this.params.length;
            }

            call(interpreter, args) {
                // This would need to be parsed and executed by the interpreter
                // For now, return a placeholder
                return `Dynamic function ${this.functionName} called with args: ${args.join(', ')}`;
            }

            toString() {
                return `<dynamic fn ${this.functionName}>`;
            }
        }
        
        return new DynamicFunction();
    }

    toString() { return "<native fn createFunction>"; }
}

// Macro system
class MacroSystem {
    constructor() {
        this.macros = new Map();
    }

    define(name, parameters, body) {
        this.macros.set(name, {
            name,
            parameters: Array.isArray(parameters) ? parameters : [],
            body,
            expansions: 0
        });
    }

    expand(name, args) {
        const macro = this.macros.get(name);
        if (!macro) {
            throw new Error(`Macro '${name}' not found`);
        }

        macro.expansions++;
        let result = macro.body;

        // Simple parameter substitution
        for (let i = 0; i < macro.parameters.length && i < args.length; i++) {
            const param = macro.parameters[i];
            const arg = args[i];
            const regex = new RegExp(`\\b${param}\\b`, 'g');
            result = result.replace(regex, String(arg));
        }

        return result;
    }

    list() {
        const macroList = [];
        for (const [name, macro] of this.macros) {
            macroList.push({
                name: macro.name,
                parameters: macro.parameters,
                expansions: macro.expansions
            });
        }
        return macroList;
    }
}

const globalMacroSystem = new MacroSystem();

class DefineMacroFunction extends QuasarCallable {
    arity() { return 3; }

    call(interpreter, args) {
        const [name, parameters, body] = args;
        
        if (typeof name !== 'string') {
            throw new Error("defineMacro() requires a string name");
        }
        
        if (typeof body !== 'string') {
            throw new Error("defineMacro() requires a string body");
        }
        
        globalMacroSystem.define(name, parameters, body);
        return true;
    }

    toString() { return "<native fn defineMacro>"; }
}

class ExpandMacroFunction extends QuasarCallable {
    arity() { return 2; }

    call(interpreter, args) {
        const [name, macroArgs] = args;
        
        if (typeof name !== 'string') {
            throw new Error("expandMacro() requires a string name");
        }
        
        const argsArray = Array.isArray(macroArgs) ? macroArgs : [];
        return globalMacroSystem.expand(name, argsArray);
    }

    toString() { return "<native fn expandMacro>"; }
}

class ListMacrosFunction extends QuasarCallable {
    arity() { return 0; }

    call(interpreter, args) {
        return globalMacroSystem.list();
    }

    toString() { return "<native fn listMacros>"; }
}

module.exports = {
    name: 'meta',
    functions: {
        // Reflection
        'reflectType': ReflectTypeFunction,
        'getProperties': GetPropertiesFunction,
        'getProperty': GetPropertyFunction,
        'setProperty': SetPropertyFunction,
        'invokeMethod': InvokeMethodFunction,
        
        // Dynamic creation
        'createClass': CreateClassFunction,
        'createFunction': CreateFunctionFunction,
        'createTemplate': CreateTemplateFunction,
        
        // Macros
        'defineMacro': DefineMacroFunction,
        'expandMacro': ExpandMacroFunction,
        'listMacros': ListMacrosFunction
    },
    classes: {
        CodeTemplate,
        MacroSystem
    }
};