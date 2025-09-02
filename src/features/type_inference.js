/**
 * Quasar Type Inference System
 * Sistema de inferência de tipos como Python/TypeScript
 */

const { QuasarRuntimeError } = require('../runtime/runtime');

// Representa um tipo no sistema
class Type {
    constructor(name, properties = {}) {
        this.name = name;
        this.properties = properties;
        this.isUnion = false;
        this.isGeneric = false;
        this.typeArgs = [];
    }
    
    // Verificar se é compatível com outro tipo
    isCompatibleWith(otherType) {
        if (this.name === otherType.name) {
            return true;
        }
        
        // Any é compatível com qualquer tipo
        if (this.name === 'any' || otherType.name === 'any') {
            return true;
        }
        
        // Number e integer são compatíveis
        if ((this.name === 'number' && otherType.name === 'integer') ||
            (this.name === 'integer' && otherType.name === 'number')) {
            return true;
        }
        
        return false;
    }
    
    // Criar tipo união
    union(otherType) {
        const unionType = new Type(`${this.name} | ${otherType.name}`);
        unionType.isUnion = true;
        unionType.types = [this, otherType];
        return unionType;
    }
    
    toString() {
        return this.name;
    }
}

// Tipos primitivos
const PrimitiveTypes = {
    ANY: new Type('any'),
    UNKNOWN: new Type('unknown'),
    NUMBER: new Type('number'),
    INTEGER: new Type('integer'),
    FLOAT: new Type('float'),
    STRING: new Type('string'),
    BOOLEAN: new Type('boolean'),
    NULL: new Type('null'),
    UNDEFINED: new Type('undefined'),
    ARRAY: new Type('array'),
    OBJECT: new Type('object'),
    FUNCTION: new Type('function'),
    VOID: new Type('void')
};

// Contexto de tipos (ambiente de tipos)
class TypeContext {
    constructor(parent = null) {
        this.parent = parent;
        this.variables = new Map();
        this.functions = new Map();
        this.classes = new Map();
        this.constraints = new Map();
    }
    
    // Definir tipo de variável
    defineVariable(name, type) {
        this.variables.set(name, type);
    }
    
    // Obter tipo de variável
    getVariable(name) {
        if (this.variables.has(name)) {
            return this.variables.get(name);
        }
        
        if (this.parent) {
            return this.parent.getVariable(name);
        }
        
        return PrimitiveTypes.UNKNOWN;
    }
    
    // Definir tipo de função
    defineFunction(name, paramTypes, returnType) {
        this.functions.set(name, {
            params: paramTypes,
            returns: returnType
        });
    }
    
    // Obter tipo de função
    getFunction(name) {
        if (this.functions.has(name)) {
            return this.functions.get(name);
        }
        
        if (this.parent) {
            return this.parent.getFunction(name);
        }
        
        return null;
    }
    
    // Criar contexto filho
    createChild() {
        return new TypeContext(this);
    }
}

// Motor de inferência de tipos
class TypeInferenceEngine {
    constructor() {
        this.globalContext = new TypeContext();
        this.currentContext = this.globalContext;
        this.typeVariables = new Map(); // Para tipos genéricos
        this.constraints = [];
        
        // Inicializar tipos built-in
        this.initializeBuiltins();
    }
    
    initializeBuiltins() {
        // Funções built-in
        this.globalContext.defineFunction('emit', [PrimitiveTypes.ANY], PrimitiveTypes.VOID);
        this.globalContext.defineFunction('str', [PrimitiveTypes.ANY], PrimitiveTypes.STRING);
        this.globalContext.defineFunction('length', [PrimitiveTypes.ARRAY], PrimitiveTypes.INTEGER);
        this.globalContext.defineFunction('push', [PrimitiveTypes.ARRAY, PrimitiveTypes.ANY], PrimitiveTypes.INTEGER);
        this.globalContext.defineFunction('pop', [PrimitiveTypes.ARRAY], PrimitiveTypes.ANY);
    }
    
    // Inferir tipo de uma expressão literal
    inferLiteral(value) {
        if (typeof value === 'number') {
            return Number.isInteger(value) ? PrimitiveTypes.INTEGER : PrimitiveTypes.FLOAT;
        }
        if (typeof value === 'string') {
            return PrimitiveTypes.STRING;
        }
        if (typeof value === 'boolean') {
            return PrimitiveTypes.BOOLEAN;
        }
        if (value === null) {
            return PrimitiveTypes.NULL;
        }
        if (Array.isArray(value)) {
            // Inferir tipo do array baseado nos elementos
            if (value.length === 0) {
                return new Type('array<unknown>');
            }
            
            const elementTypes = value.map(item => this.inferLiteral(item));
            const elementType = this.unifyTypes(elementTypes);
            return new Type(`array<${elementType.name}>`);
        }
        if (typeof value === 'object') {
            return PrimitiveTypes.OBJECT;
        }
        
        return PrimitiveTypes.UNKNOWN;
    }
    
    // Inferir tipo de variável
    inferVariable(name) {
        return this.currentContext.getVariable(name);
    }
    
    // Inferir tipo de operação binária
    inferBinaryOperation(operator, leftType, rightType) {
        switch (operator) {
            case '+':
                if (leftType.name === 'string' || rightType.name === 'string') {
                    return PrimitiveTypes.STRING;
                }
                if (this.isNumericType(leftType) && this.isNumericType(rightType)) {
                    return this.promoteNumericTypes(leftType, rightType);
                }
                break;
                
            case '-':
            case '*':
            case '/':
                if (this.isNumericType(leftType) && this.isNumericType(rightType)) {
                    return this.promoteNumericTypes(leftType, rightType);
                }
                break;
                
            case '%':
                if (this.isNumericType(leftType) && this.isNumericType(rightType)) {
                    return PrimitiveTypes.INTEGER;
                }
                break;
                
            case '<':
            case '>':
            case '<=':
            case '>=':
            case '==':
            case '!=':
                return PrimitiveTypes.BOOLEAN;
                
            case '&&':
            case '||':
                return PrimitiveTypes.BOOLEAN;
        }
        
        return PrimitiveTypes.UNKNOWN;
    }
    
    // Inferir tipo de chamada de função
    inferFunctionCall(functionName, argTypes) {
        const functionInfo = this.currentContext.getFunction(functionName);
        
        if (!functionInfo) {
            return PrimitiveTypes.UNKNOWN;
        }
        
        // Verificar compatibilidade de argumentos
        const paramTypes = functionInfo.params;
        
        if (argTypes.length !== paramTypes.length) {
            throw new QuasarRuntimeError(`Function ${functionName} expects ${paramTypes.length} arguments, got ${argTypes.length}`);
        }
        
        for (let i = 0; i < argTypes.length; i++) {
            if (!this.typesCompatible(argTypes[i], paramTypes[i])) {
                throw new QuasarRuntimeError(`Argument ${i + 1} to ${functionName} expects ${paramTypes[i].name}, got ${argTypes[i].name}`);
            }
        }
        
        return functionInfo.returns;
    }
    
    // Verificar se dois tipos são compatíveis
    typesCompatible(actual, expected) {
        return actual.isCompatibleWith(expected);
    }
    
    // Unificar múltiplos tipos
    unifyTypes(types) {
        if (types.length === 0) {
            return PrimitiveTypes.UNKNOWN;
        }
        
        if (types.length === 1) {
            return types[0];
        }
        
        let unified = types[0];
        
        for (let i = 1; i < types.length; i++) {
            unified = this.unifyTwoTypes(unified, types[i]);
        }
        
        return unified;
    }
    
    // Unificar dois tipos
    unifyTwoTypes(type1, type2) {
        if (type1.isCompatibleWith(type2)) {
            return type1;
        }
        
        // Se não são compatíveis, criar tipo união
        return type1.union(type2);
    }
    
    // Verificar se é tipo numérico
    isNumericType(type) {
        return type.name === 'number' || 
               type.name === 'integer' || 
               type.name === 'float';
    }
    
    // Promover tipos numéricos
    promoteNumericTypes(type1, type2) {
        if (type1.name === 'float' || type2.name === 'float') {
            return PrimitiveTypes.FLOAT;
        }
        if (type1.name === 'number' || type2.name === 'number') {
            return PrimitiveTypes.NUMBER;
        }
        return PrimitiveTypes.INTEGER;
    }
    
    // Inferir tipo de uma AST node
    inferNode(node) {
        switch (node.type) {
            case 'Literal':
                return this.inferLiteral(node.value);
                
            case 'Variable':
                return this.inferVariable(node.name);
                
            case 'BinaryExpression':
                const leftType = this.inferNode(node.left);
                const rightType = this.inferNode(node.right);
                return this.inferBinaryOperation(node.operator, leftType, rightType);
                
            case 'CallExpression':
                const argTypes = node.arguments.map(arg => this.inferNode(arg));
                return this.inferFunctionCall(node.callee.name, argTypes);
                
            case 'ArrayExpression':
                if (node.elements.length === 0) {
                    return new Type('array<unknown>');
                }
                const elementTypes = node.elements.map(element => this.inferNode(element));
                const elementType = this.unifyTypes(elementTypes);
                return new Type(`array<${elementType.name}>`);
                
            case 'ObjectExpression':
                const objectType = new Type('object');
                objectType.properties = {};
                
                for (const property of node.properties) {
                    const propType = this.inferNode(property.value);
                    objectType.properties[property.key.name] = propType;
                }
                
                return objectType;
                
            default:
                return PrimitiveTypes.UNKNOWN;
        }
    }
    
    // Inferir tipos de declaração de variável
    inferVariableDeclaration(name, initializer) {
        let inferredType;
        
        if (initializer) {
            inferredType = this.inferNode(initializer);
        } else {
            inferredType = PrimitiveTypes.UNKNOWN;
        }
        
        this.currentContext.defineVariable(name, inferredType);
        return inferredType;
    }
    
    // Inferir tipos de função
    inferFunctionDeclaration(name, params, body, returnType = null) {
        // Criar novo contexto para a função
        const functionContext = this.currentContext.createChild();
        const oldContext = this.currentContext;
        this.currentContext = functionContext;
        
        // Inferir tipos dos parâmetros
        const paramTypes = params.map(param => {
            const paramType = param.type ? this.parseType(param.type) : PrimitiveTypes.UNKNOWN;
            functionContext.defineVariable(param.name, paramType);
            return paramType;
        });
        
        // Inferir tipo de retorno
        let inferredReturnType;
        if (returnType) {
            inferredReturnType = this.parseType(returnType);
        } else {
            // Inferir do corpo da função
            inferredReturnType = this.inferFunctionBody(body);
        }
        
        // Definir função no contexto pai
        oldContext.defineFunction(name, paramTypes, inferredReturnType);
        
        // Restaurar contexto
        this.currentContext = oldContext;
        
        return {
            params: paramTypes,
            returns: inferredReturnType
        };
    }
    
    // Inferir tipo de retorno do corpo da função
    inferFunctionBody(body) {
        if (!body || body.length === 0) {
            return PrimitiveTypes.VOID;
        }
        
        // Procurar statements de return
        const returnTypes = [];
        
        for (const statement of body) {
            if (statement.type === 'ReturnStatement') {
                const returnType = statement.argument ? 
                    this.inferNode(statement.argument) : 
                    PrimitiveTypes.VOID;
                returnTypes.push(returnType);
            }
        }
        
        if (returnTypes.length === 0) {
            return PrimitiveTypes.VOID;
        }
        
        return this.unifyTypes(returnTypes);
    }
    
    // Parse string de tipo
    parseType(typeString) {
        switch (typeString) {
            case 'number': return PrimitiveTypes.NUMBER;
            case 'integer': return PrimitiveTypes.INTEGER;
            case 'float': return PrimitiveTypes.FLOAT;
            case 'string': return PrimitiveTypes.STRING;
            case 'boolean': return PrimitiveTypes.BOOLEAN;
            case 'array': return PrimitiveTypes.ARRAY;
            case 'object': return PrimitiveTypes.OBJECT;
            case 'function': return PrimitiveTypes.FUNCTION;
            case 'void': return PrimitiveTypes.VOID;
            case 'any': return PrimitiveTypes.ANY;
            default:
                // Verificar tipos genéricos
                if (typeString.includes('<')) {
                    const match = typeString.match(/^(\w+)<(.+)>$/);
                    if (match) {
                        const containerType = match[1];
                        const elementType = this.parseType(match[2]);
                        const genericType = new Type(typeString);
                        genericType.isGeneric = true;
                        genericType.typeArgs = [elementType];
                        return genericType;
                    }
                }
                return new Type(typeString);
        }
    }
    
    // Gerar relatório de tipos
    generateTypeReport() {
        const report = {
            variables: {},
            functions: {},
            issues: []
        };
        
        // Coletar tipos de variáveis
        for (const [name, type] of this.currentContext.variables) {
            report.variables[name] = type.name;
        }
        
        // Coletar tipos de funções
        for (const [name, info] of this.currentContext.functions) {
            report.functions[name] = {
                params: info.params.map(p => p.name),
                returns: info.returns.name
            };
        }
        
        return report;
    }
}

// Módulo para Quasar
class TypeInferenceModule {
    static getFunctions() {
        const engine = new TypeInferenceEngine();
        
        return {
            // Criar motor de inferência
            type_engine: {
                type: 'function',
                call: (interpreter, args) => {
                    return new TypeInferenceEngine();
                }
            },
            
            // Inferir tipo de valor
            infer_type: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 1) {
                        throw new QuasarRuntimeError('infer_type() expects exactly 1 argument');
                    }
                    
                    return engine.inferLiteral(args[0]).name;
                }
            },
            
            // Definir tipo de variável
            declare_type: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 2) {
                        throw new QuasarRuntimeError('declare_type() expects exactly 2 arguments');
                    }
                    
                    const varName = args[0];
                    const typeName = args[1];
                    const type = engine.parseType(typeName);
                    
                    engine.currentContext.defineVariable(varName, type);
                    return type.name;
                }
            },
            
            // Verificar compatibilidade de tipos
            types_compatible: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length !== 2) {
                        throw new QuasarRuntimeError('types_compatible() expects exactly 2 arguments');
                    }
                    
                    const type1 = engine.parseType(args[0]);
                    const type2 = engine.parseType(args[1]);
                    
                    return engine.typesCompatible(type1, type2);
                }
            },
            
            // Gerar relatório de tipos
            type_report: {
                type: 'function',
                call: (interpreter, args) => {
                    return engine.generateTypeReport();
                }
            },
            
            // Criar tipo union
            union_type: {
                type: 'function',
                call: (interpreter, args) => {
                    if (args.length < 2) {
                        throw new QuasarRuntimeError('union_type() expects at least 2 arguments');
                    }
                    
                    const types = args.map(typeName => engine.parseType(typeName));
                    let unionType = types[0];
                    
                    for (let i = 1; i < types.length; i++) {
                        unionType = unionType.union(types[i]);
                    }
                    
                    return unionType.name;
                }
            }
        };
    }
}

module.exports = {
    Type,
    PrimitiveTypes,
    TypeContext,
    TypeInferenceEngine,
    TypeInferenceModule
};