/**
 * Quasar Language Interpreter
 * Main interpreter that executes the AST
 */

const { TokenType } = require('../lexer/tokens');
const Environment = require('./environment');
const {
    ProgramNode,
    ExpressionStatementNode,
    VariableDeclarationNode,
    FunctionDeclarationNode,
    ClassDeclarationNode,
    InterfaceDeclarationNode,
    IfStatementNode,
    WhileStatementNode,
    ForStatementNode,
    ReturnStatementNode,
    BreakStatementNode,
    ContinueStatementNode,
    EmitStatementNode,
    BlockStatementNode,
    ImportStatementNode,
    TryStatementNode,
    BinaryExpressionNode,
    UnaryExpressionNode,
    CallExpressionNode,
    MemberExpressionNode,
    AssignmentExpressionNode,
    LiteralNode,
    IdentifierNode,
    ListExpressionNode,
    DictionaryExpressionNode,
    LambdaExpressionNode,
    ComprehensionExpressionNode,
    MatchStatementNode,
    CaseNode,
    ForEachStatementNode,
    InExpressionNode,
    SuperExpressionNode
} = require('../parser/ast');
const {
    QuasarFunction,
    QuasarClass,
    QuasarInstance,
    QuasarModule,
    QuasarList,
    QuasarDict,
    ReturnException,
    BreakException,
    ContinueException,
    QuasarRuntimeError
} = require('../runtime/runtime');
const stdlib = require('../stdlib/stdlib');
const { moduleLoader } = require('../modules/module_loader');

class Interpreter {
    constructor() {
        this.globals = new Environment();
        this.environment = this.globals;
        this.locals = new Map();
        this.currentScriptPath = null;

        // Define built-in functions
        this.defineStandardLibrary();
    }

    defineStandardLibrary() {
        for (const [name, func] of stdlib) {
            this.globals.define(name, func);
        }
        
        // Define global variables
        this.globals.define('date', new Date());
    }

    setCurrentScript(scriptPath) {
        this.currentScriptPath = scriptPath;
    }

    interpret(statements) {
        try {
            // Use traditional for loop instead of for-of to avoid iteration issues
            for (let i = 0; i < statements.length; i++) {
                this.execute(statements[i]);
            }
        } catch (error) {
            if (error instanceof QuasarRuntimeError) {
                console.error(`Runtime Error: ${error.message}`);
                if (error.token) {
                    console.error(`  at line ${error.token.line}`);
                }
            } else {
                console.error(`Error: ${error.message}`);
            }
            throw error;
        }
    }

    execute(stmt) {
        return stmt.accept(this);
    }

    evaluate(expr) {
        return expr.accept(this);
    }

    // Statement visitors
    visitProgramNode(node) {
        for (let i = 0; i < node.statements.length; i++) {
            this.execute(node.statements[i]);
        }
    }

    visitVariableDeclarationNode(node) {
        let value = null;
        if (node.initializer !== null) {
            value = this.evaluate(node.initializer);
        }

        this.environment.define(node.name.lexeme, value);
        return null;
    }

    visitFunctionDeclarationNode(node) {
        const func = new QuasarFunction(node, this.environment);
        this.environment.define(node.name.lexeme, func);
        return null;
    }

    visitClassDeclarationNode(node) {
        let superclass = null;
        if (node.superclass !== null) {
            superclass = this.evaluate(node.superclass);
            if (!(superclass instanceof QuasarClass)) {
                throw new QuasarRuntimeError("Superclass must be a galaxy (class)");
            }
        }

        this.environment.define(node.name.lexeme, null);

        if (node.superclass !== null) {
            this.environment = new Environment(this.environment);
            this.environment.define('super', superclass);
        }

        const methods = new Map();
        for (const method of node.methods) {
            const func = new QuasarFunction(method, this.environment, method.name.lexeme === 'init');
            methods.set(method.name.lexeme, func);
        }

        const klass = new QuasarClass(node.name.lexeme, superclass, methods, node.isAbstract);

        if (superclass !== null) {
            this.environment = this.environment.enclosing;
        }

        this.environment.assign(node.name, klass);
        return null;
    }

    visitInterfaceDeclarationNode(node) {
        // Store interface definition for later validation
        const interfaceDefinition = {
            name: node.name.lexeme,
            methods: node.methods.map(m => ({
                name: m.name.lexeme,
                paramCount: m.params.length
            }))
        };
        
        this.environment.define(node.name.lexeme, interfaceDefinition);
        return null;
    }

    visitIfStatementNode(node) {
        if (this.isTruthy(this.evaluate(node.condition))) {
            this.execute(node.thenBranch);
        } else if (node.elseBranch !== null) {
            this.execute(node.elseBranch);
        }
        return null;
    }

    visitWhileStatementNode(node) {
        try {
            while (this.isTruthy(this.evaluate(node.condition))) {
                try {
                    this.execute(node.body);
                } catch (error) {
                    if (error instanceof ContinueException) {
                        continue; // Continue to next iteration
                    }
                    throw error; // Re-throw other errors including BreakException
                }
            }
        } catch (error) {
            if (error instanceof BreakException) {
                // Break out of the loop
                return null;
            }
            throw error; // Re-throw other errors
        }
        return null;
    }

    visitForStatementNode(node) {
        // Simplified for loop implementation
        if (node.initializer !== null) {
            this.execute(node.initializer);
        }

        try {
            while (true) {
                if (node.condition !== null) {
                    if (!this.isTruthy(this.evaluate(node.condition))) break;
                }

                try {
                    this.execute(node.body);
                } catch (error) {
                    if (error instanceof ContinueException) {
                        // Continue to increment and next iteration
                        if (node.increment !== null) {
                            this.evaluate(node.increment);
                        }
                        continue;
                    }
                    throw error; // Re-throw other errors including BreakException
                }

                if (node.increment !== null) {
                    this.evaluate(node.increment);
                }
            }
        } catch (error) {
            if (error instanceof BreakException) {
                // Break out of the loop
                return null;
            }
            throw error; // Re-throw other errors
        }
        return null;
    }

    visitReturnStatementNode(node) {
        let value = null;
        if (node.value !== null) value = this.evaluate(node.value);

        throw new ReturnException(value);
    }

    visitBreakStatementNode(node) {
        throw new BreakException();
    }

    visitContinueStatementNode(node) {
        throw new ContinueException();
    }

    visitEmitStatementNode(node) {
        const value = this.evaluate(node.expression);
        console.log(this.stringify(value));
        return null;
    }

    visitBlockStatementNode(node) {
        this.executeBlock(node.statements, new Environment(this.environment));
        return null;
    }

    visitExpressionStatementNode(node) {
        this.evaluate(node.expression);
        return null;
    }

    visitTryStatementNode(node) {
        try {
            this.execute(node.tryBlock);
        } catch (error) {
            if (node.catchBlock !== null) {
                const previous = this.environment;
                try {
                    this.environment = new Environment(this.environment);
                    if (node.catchVariable !== null) {
                        this.environment.define(node.catchVariable.lexeme, error.message || error.toString());
                    }
                    this.execute(node.catchBlock);
                } finally {
                    this.environment = previous;
                }
            } else {
                throw error;
            }
        } finally {
            if (node.finallyBlock !== null) {
                this.execute(node.finallyBlock);
            }
        }
        return null;
    }

    // Expression visitors
    visitBinaryExpressionNode(node) {
        const left = this.evaluate(node.left);
        const right = this.evaluate(node.right);

        switch (node.operator.type) {
            case TokenType.GREATER:
                this.checkNumberOperands(node.operator, left, right);
                return left > right;
            case TokenType.GREATER_EQUAL:
                this.checkNumberOperands(node.operator, left, right);
                return left >= right;
            case TokenType.LESS:
                this.checkNumberOperands(node.operator, left, right);
                return left < right;
            case TokenType.LESS_EQUAL:
                this.checkNumberOperands(node.operator, left, right);
                return left <= right;
            case TokenType.MINUS:
                this.checkNumberOperands(node.operator, left, right);
                return left - right;
            case TokenType.PLUS:
                if (typeof left === 'number' && typeof right === 'number') {
                    return left + right;
                }
                if (typeof left === 'string' || typeof right === 'string') {
                    return this.stringify(left) + this.stringify(right);
                }
                if (left instanceof QuasarList && right instanceof QuasarList) {
                    // List concatenation
                    const newElements = [...left.elements, ...right.elements];
                    return new QuasarList(newElements);
                }
                throw new QuasarRuntimeError("Operands must be two numbers, at least one string, or two lists", node.operator);
            case TokenType.SLASH:
                this.checkNumberOperands(node.operator, left, right);
                if (right === 0) throw new QuasarRuntimeError("Division by zero", node.operator);
                return left / right;
            case TokenType.STAR_OP:
                this.checkNumberOperands(node.operator, left, right);
                return left * right;
            case TokenType.POWER:
                this.checkNumberOperands(node.operator, left, right);
                return Math.pow(left, right);
            case TokenType.MODULO:
                this.checkNumberOperands(node.operator, left, right);
                return left % right;
            case TokenType.NOT_EQUAL:
                return !this.isEqual(left, right);
            case TokenType.EQUAL:
                return this.isEqual(left, right);
            case TokenType.AND:
                return this.isTruthy(left) && this.isTruthy(right);
            case TokenType.OR:
                return this.isTruthy(left) || this.isTruthy(right);
        }

        return null;
    }

    visitUnaryExpressionNode(node) {
        const right = this.evaluate(node.right);

        switch (node.operator.type) {
            case TokenType.NOT:
                return !this.isTruthy(right);
            case TokenType.MINUS:
                this.checkNumberOperand(node.operator, right);
                return -right;
            case TokenType.PLUS:
                this.checkNumberOperand(node.operator, right);
                return +right;
        }

        return null;
    }

    visitCallExpressionNode(node) {
        const callee = this.evaluate(node.callee);

        const args = [];
        for (const argument of node.args) {
            args.push(this.evaluate(argument));
        }

        if (!callee.call) {
            throw new QuasarRuntimeError("Can only call orbits (functions) and galaxies (classes)", node.callee);
        }

        if (callee.arity() !== -1 && args.length !== callee.arity()) {
            throw new QuasarRuntimeError(`Expected ${callee.arity()} arguments but got ${args.length}`, node.callee);
        }

        return callee.call(this, args);
    }

    visitMemberExpressionNode(node) {
        const object = this.evaluate(node.object);

        if (node.computed) {
            // Index access: obj[key]
            const key = this.evaluate(node.property);
            if (object instanceof QuasarList) {
                return object.get(key);
            }
            if (object instanceof QuasarDict) {
                return object.get(key);
            }
            if (typeof object === 'string') {
                return object.charAt(key);
            }
            throw new QuasarRuntimeError("Only lists, dictionaries, and strings can be indexed", node.property);
        } else {
            // Property access: obj.key
            if (object instanceof QuasarInstance) {
                // Check if accessing via 'self' (internal access)
                const isInternalAccess = node.object instanceof IdentifierNode && 
                                        node.object.lexeme === 'self';
                const callerContext = isInternalAccess ? object.klass : null;
                
                // For debugging - check if method is private and called internally
                if (node.property && node.property.lexeme) {
                    const method = object.klass.findMethod(node.property.lexeme);
                    if (method && method.declaration && method.declaration.accessModifier === 'private' && isInternalAccess) {
                        // Allow private method access when called via self
                        return method.bind(object);
                    }
                }
                
                return object.get(node.property, callerContext);
            }
            if (object instanceof QuasarModule) {
                return object.get(node.property);
            }
            throw new QuasarRuntimeError("Only galaxy instances and modules have properties", node.property);
        }
    }

    visitAssignmentExpressionNode(node) {
        const value = this.evaluate(node.value);

        if (node.name instanceof IdentifierNode) {
            this.environment.assign(node.name.name, value);
        } else if (node.name instanceof MemberExpressionNode) {
            const object = this.evaluate(node.name.object);
            
            if (node.name.computed) {
                // obj[key] = value
                const key = this.evaluate(node.name.property);
                if (object instanceof QuasarList) {
                    object.set(key, value);
                } else if (object instanceof QuasarDict) {
                    object.set(key, value);
                } else {
                    throw new QuasarRuntimeError("Only lists and dictionaries support indexed assignment");
                }
            } else {
                // obj.prop = value
                if (object instanceof QuasarInstance) {
                    object.set(node.name.property, value);
                } else {
                    throw new QuasarRuntimeError("Only galaxy instances have properties");
                }
            }
        }

        return value;
    }

    visitLiteralNode(node) {
        return node.value;
    }

    visitIdentifierNode(node) {
        return this.environment.get(node.name);
    }

    visitListExpressionNode(node) {
        const elements = [];
        for (const element of node.elements) {
            elements.push(this.evaluate(element));
        }
        return new QuasarList(elements);
    }

    visitDictionaryExpressionNode(node) {
        const pairs = [];
        for (const pair of node.pairs) {
            const key = this.evaluate(pair.key);
            const value = this.evaluate(pair.value);
            pairs.push({ key, value });
        }
        return new QuasarDict(pairs);
    }

    // Utility methods
    executeBlock(statements, environment) {
        const previous = this.environment;
        try {
            this.environment = environment;

            for (let i = 0; i < statements.length; i++) {
                this.execute(statements[i]);
            }
        } finally {
            this.environment = previous;
        }
    }

    checkNumberOperand(operator, operand) {
        if (typeof operand === 'number') return;
        throw new QuasarRuntimeError("Operand must be a number", operator);
    }

    checkNumberOperands(operator, left, right) {
        if (typeof left === 'number' && typeof right === 'number') return;
        throw new QuasarRuntimeError("Operands must be numbers", operator);
    }

    isTruthy(object) {
        if (object === null) return false;
        if (typeof object === 'boolean') return object;
        return true;
    }

    isEqual(a, b) {
        return a === b;
    }

    visitLambdaExpressionNode(node) {
        // Create a lambda function
        return new QuasarFunction(node, this.environment, false);
    }

    visitForEachStatementNode(node) {
        const iterable = this.evaluate(node.iterable);
        
        if (iterable instanceof QuasarList) {
            for (let i = 0; i < iterable.elements.length; i++) {
                this.environment.define(node.variable.lexeme, iterable.elements[i]);
                try {
                    this.executeBlock(node.body.statements, this.environment);
                } catch (error) {
                    if (error instanceof ReturnException) {
                        throw error;
                    }
                    throw error;
                }
            }
        } else if (iterable instanceof QuasarDict) {
            for (let [key] of iterable.map.entries()) {
                this.environment.define(node.variable.lexeme, key);
                try {
                    this.executeBlock(node.body.statements, this.environment);
                } catch (error) {
                    if (error instanceof ReturnException) {
                        throw error;
                    }
                    throw error;
                }
            }
        } else {
            throw new QuasarRuntimeError(node.variable, "Can only iterate over lists and dictionaries.");
        }
        
        return null;
    }

    visitMatchStatementNode(node) {
        const value = this.evaluate(node.expression);
        
        for (let caseNode of node.cases) {
            if (caseNode.isDefault || this.isEqual(value, this.evaluate(caseNode.pattern))) {
                return this.executeBlock(caseNode.body.statements, this.environment);
            }
        }
        
        return null;
    }

    visitCaseNode() {
        // This shouldn't be called directly
        return null;
    }

    visitInExpressionNode(node) {
        const element = this.evaluate(node.element);
        const container = this.evaluate(node.container);
        
        if (container instanceof QuasarList) {
            return container.elements.includes(element);
        } else if (container instanceof QuasarDict) {
            return container.map.has(element);
        } else if (typeof container === 'string') {
            return container.includes(element);
        }
        
        throw new QuasarRuntimeError(node.container, "Can only use 'in' with lists, dictionaries, or strings.");
    }

    visitSuperExpressionNode(node) {
        // Basic super functionality - access parent class methods
        try {
            const superclass = this.environment.get('super');
            if (!superclass || !superclass.findMethod) {
                throw new QuasarRuntimeError(node, "Super can only be used in a class with a superclass.");
            }
            
            const method = superclass.findMethod(node.method.lexeme);
            if (!method) {
                throw new QuasarRuntimeError(node.method, `Undefined super method '${node.method.lexeme}'.`);
            }
            
            // Bind the method to current instance
            const instance = this.environment.get('self');
            return method.bind(instance);
        } catch (error) {
            throw new QuasarRuntimeError(node, "Super functionality requires proper class inheritance setup.");
        }
    }

    visitImportStatementNode(node) {
        const fs = require('fs');
        const path = require('path');
        const Lexer = require('../lexer/lexer');
        const Parser = require('../parser/parser');
        
        try {
            // Construct file path
            const moduleName = typeof node.module === 'string' ? node.module : node.module.lexeme;
            const modulePath = moduleName + '.qsr';
            
            // Try multiple resolution strategies:
            // 1. Relative to current working directory
            // 2. Relative to the directory of the current script
            let fullPath = path.resolve(process.cwd(), modulePath);
            
            if (!fs.existsSync(fullPath)) {
                // Try relative to current script directory if we have access to it
                if (this.currentScriptPath) {
                    const scriptDir = path.dirname(this.currentScriptPath);
                    fullPath = path.resolve(scriptDir, modulePath);
                }
                
                // If still not found, try in examples directory (fallback)
                if (!fs.existsSync(fullPath)) {
                    fullPath = path.resolve(process.cwd(), 'examples', modulePath);
                }
            }
            
            // Read and parse the module file
            const source = fs.readFileSync(fullPath, 'utf8');
            const lexer = new Lexer(source);
            const tokens = lexer.scanTokens();
            const parser = new Parser(tokens);
            const program = parser.parse();
            const statements = program.statements;
            
            // Create a new environment for the module
            const moduleEnvironment = new Environment(this.globals);
            const previousEnvironment = this.environment;
            
            try {
                this.environment = moduleEnvironment;
                
                // Execute the module
                for (const statement of statements) {
                    this.execute(statement);
                }
                
                // Import specific names or all
                if (node.names && node.names.length > 0) {
                    for (const nameItem of node.names) {
                        if (nameItem === '*') {
                            // Import all: from module import *
                            const moduleVars = moduleEnvironment.values;
                            for (const [varName, value] of moduleVars.entries()) {
                                // Skip private names starting with _
                                if (!varName.startsWith('_')) {
                                    previousEnvironment.define(varName, value);
                                }
                            }
                        } else {
                            // Import specific names: from module import name1, name2
                            const name = typeof nameItem === 'string' ? nameItem : nameItem.name.lexeme;
                            const alias = (typeof nameItem === 'object' && nameItem.alias) ? nameItem.alias.lexeme : null;
                            
                            try {
                                const value = moduleEnvironment.get(name);
                                const importName = alias || name;
                                previousEnvironment.define(importName, value);
                            } catch (error) {
                                throw new QuasarRuntimeError(`Cannot import '${name}' from module '${moduleName}': ${error.message}`, node.module);
                            }
                        }
                    }
                } else {
                    // import module [as alias]
                    const moduleAlias = node.alias ? node.alias.lexeme : moduleName;
                    
                    // Create a QuasarModule object containing all public exports
                    const moduleExports = {};
                    const moduleVars = moduleEnvironment.values;
                    for (const [varName, value] of moduleVars.entries()) {
                        // Skip private names starting with _
                        if (!varName.startsWith('_')) {
                            moduleExports[varName] = value;
                        }
                    }
                    
                    const moduleObject = new QuasarModule(moduleName, moduleExports);
                    previousEnvironment.define(moduleAlias, moduleObject);
                }
                
            } finally {
                this.environment = previousEnvironment;
            }
            
        } catch (error) {
            throw new QuasarRuntimeError(`Cannot import module: ${error.message}`, node.module);
        }
        
        return null;
    }

    stringify(object) {
        if (object === null) return "space";
        if (object === true) return "energy";
        if (object === false) return "matter";
        if (typeof object === 'number') {
            let text = object.toString();
            if (text.endsWith('.0')) {
                text = text.substring(0, text.length - 2);
            }
            return text;
        }
        return object.toString();
    }
}

module.exports = Interpreter;
