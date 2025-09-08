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
    SuperExpressionNode,
    DatabaseConnectionNode,
    DatabaseQueryNode,
    DatabaseCloseNode,
    DatabaseCreateTableNode,
    DatabaseInsertNode,
    DatabaseSelectNode,
    DatabaseUpdateNode,
    DatabaseDeleteNode,
    DatabaseModelNode,
    DatabaseMigrationNode
} = require('../parser/ast');
const {
    QuasarCallable,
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
        
        // Define event-driven architecture constructs
        this.defineEventDrivenArchitecture();
    }
    
    defineEventDrivenArchitecture() {
        try {
            const {
                CosmicEvent,
                CosmicDomainEvent,
                CosmicIntegrationEvent,
                CosmicEventBus,
                CosmicEventStore,
                CosmicSaga,
                CosmicCommandHandler,
                CosmicQueryHandler
            } = require('../architecture/event_driven_architecture');
            
            // Define cosmic event bus constructor
            this.globals.define('CosmicEventBus', new (class extends QuasarCallable {
                constructor() { 
                    super('CosmicEventBus', 1); 
                }
                call(interpreter, args) {
                    return new CosmicEventBus(args[0] || {});
                }
            })());
            
            // Define cosmic event constructor
            this.globals.define('CosmicEvent', new (class extends QuasarCallable {
                constructor() { 
                    super('CosmicEvent', 3); 
                }
                call(interpreter, args) {
                    return new CosmicEvent(args[0], args[1] || {}, args[2] || {});
                }
            })());
            
            // Define cosmic domain event constructor
            this.globals.define('CosmicDomainEvent', new (class extends QuasarCallable {
                constructor() { 
                    super('CosmicDomainEvent', 4); 
                }
                call(interpreter, args) {
                    return new CosmicDomainEvent(args[0], args[1], args[2] || {}, args[3] || 1);
                }
            })());
            
            // Define cosmic integration event constructor
            this.globals.define('CosmicIntegrationEvent', new (class extends QuasarCallable {
                constructor() { 
                    super('CosmicIntegrationEvent', 4); 
                }
                call(interpreter, args) {
                    return new CosmicIntegrationEvent(args[0], args[1] || {}, args[2], args[3] || null);
                }
            })());
            
            // Define cosmic event store constructor
            this.globals.define('CosmicEventStore', new (class extends QuasarCallable {
                constructor() { 
                    super('CosmicEventStore', 1); 
                }
                call(interpreter, args) {
                    return new CosmicEventStore(args[0]);
                }
            })());
            
            // Define cosmic saga constructor
            this.globals.define('CosmicSaga', new (class extends QuasarCallable {
                constructor() { 
                    super('CosmicSaga', 2); 
                }
                call(interpreter, args) {
                    return new CosmicSaga(args[0], args[1] || []);
                }
            })());
            
            // Define cosmic command handler constructor
            this.globals.define('CosmicCommandHandler', new (class extends QuasarCallable {
                constructor() { 
                    super('CosmicCommandHandler', 1); 
                }
                call(interpreter, args) {
                    return new CosmicCommandHandler(args[0]);
                }
            })());
            
            // Define cosmic query handler constructor
            this.globals.define('CosmicQueryHandler', new (class extends QuasarCallable {
                constructor() { 
                    super('CosmicQueryHandler', 0); 
                }
                call(interpreter, args) {
                    return new CosmicQueryHandler();
                }
            })());
            
        } catch (error) {
            console.warn('Event-driven architecture not available:', error.message);
        }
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
                const msg = (typeof error.message === 'string') ? error.message : JSON.stringify(error.message);
                console.error(`Runtime Error: ${msg}`);
                if (error.token) {
                    console.error(`  at line ${error.token.line}`);
                }
            } else {
                const msg = (typeof error.message === 'string') ? error.message : JSON.stringify(error.message);
                console.error(`Error: ${msg}`);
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
            // Mapear '__init__' para 'init' como construtor padrão
            const originalName = method.name.lexeme;
            const runtimeName = (originalName === '__init__') ? 'init' : originalName;
            const func = new QuasarFunction(method, this.environment, runtimeName === 'init');
            methods.set(runtimeName, func);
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
                // Support string repetition (string * number or number * string)
                if (typeof left === 'string' && typeof right === 'number') {
                    if (right < 0) return '';
                    return left.repeat(Math.floor(right));
                } else if (typeof left === 'number' && typeof right === 'string') {
                    if (left < 0) return '';
                    return right.repeat(Math.floor(left));
                } else {
                    this.checkNumberOperands(node.operator, left, right);
                    return left * right;
                }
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
        // Support QuasarCallable, plain JS functions, and lightweight method objects
        if (callee) {
            const isQuasarCallable = typeof callee.arity === 'function' && typeof callee.call === 'function' && !(callee instanceof Function);
            if (isQuasarCallable) {
                try {
                    const ar = callee.arity();
                    if (ar !== -1 && ar !== undefined && ar !== null && args.length !== ar) {
                        throw new QuasarRuntimeError(`Expected ${ar} arguments but got ${args.length}`, node.callee);
                    }
                } catch (e) {}
                return callee.call(this, args);
            }
            if (typeof callee === 'function') {
                return callee(...args);
            }
            // Objects with call but no arity (like wrapper methods)
            if (typeof callee.call === 'function' && typeof callee.arity !== 'function') {
                return callee.call(...[this, ...args]);
            }
        }
        throw new QuasarRuntimeError("Can only call orbits (functions), galaxies (classes) or native methods", node.callee);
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
            // Built-in list method emulation
            if (object instanceof QuasarList) {
                const prop = node.property.lexeme;
                if (prop === 'append') {
                    return new (class extends QuasarCallable {
                        arity() { return 1; }
                        call(interp, args) { object.elements.push(args[0]); return null; }
                        toString() { return '<native list.append>'; }
                    })();
                }
            }
            if (object instanceof QuasarDict) {
                const prop = node.property.lexeme;
                if (prop === 'get') {
                    return new (class extends QuasarCallable {
                        arity() { return 1; }
                        call(interp, args) { return object.get(args[0]); }
                        toString() { return '<native dict.get>'; }
                    })();
                }
                if (prop === 'set') {
                    return new (class extends QuasarCallable {
                        arity() { return 2; }
                        call(interp, args) { object.set(args[0], args[1]); return null; }
                        toString() { return '<native dict.set>'; }
                    })();
                }
            }
            if (object instanceof QuasarModule) {
                return object.get(node.property);
            }
            if (object instanceof QuasarClass) {
                const propName = node.property.lexeme;
                if (object.hasStatic(propName)) {
                    return object.getStatic(propName);
                }
            }
            // Fallback: permitir acesso a propriedades de objetos JS simples
            if (object && typeof object === 'object') {
                const propName = node.property.lexeme;
                if (propName in object) {
                    return object[propName];
                }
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
                } else if (object instanceof QuasarClass) {
                    const propName = node.name.property.lexeme;
                    object.setStatic(propName, value);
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
            throw new QuasarRuntimeError("Can only iterate over lists and dictionaries.", node.variable);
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
        
    throw new QuasarRuntimeError("Can only use 'in' with lists, dictionaries, or strings.", node.container);
    }

    visitSuperExpressionNode(node) {
        // Basic super functionality - access parent class methods
        try {
            const superclass = this.environment.get('super');
            if (!superclass || !superclass.findMethod) {
                throw new QuasarRuntimeError(node, "Super can only be used in a class with a superclass.");
            }
            const targetName = node.method.lexeme === '__init__' ? 'init' : node.method.lexeme;
            const method = superclass.findMethod(targetName);
            if (!method) {
                throw new QuasarRuntimeError(node.method, `Undefined super method '${node.method.lexeme}'.`);
            }
            // Bind the method to current instance
            const instance = this.environment.get('self');
            return method.bind(instance);
        } catch (error) {
            throw new QuasarRuntimeError("Super functionality requires proper class inheritance setup.", node);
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

    // Database visitor methods
    visitDatabaseConnectionNode(node) {
        try {
            const path = this.evaluate(node.path);
            const options = (node.options && typeof node.options.accept === 'function') ? this.evaluate(node.options) : {};
            
            if (!this.database) {
                const { QuasarDatabase } = require('../database/database');
                this.database = new QuasarDatabase();
            }
            
            const result = this.database.constellation(path, options);
            return result;
        } catch (error) {
            throw new QuasarRuntimeError(`Database connection error: ${error.message}`);
        }
    }

    visitDatabaseQueryNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const query = this.evaluate(node.query);
        const params = (node.params && typeof node.params.accept === 'function') ? this.evaluate(node.params) : [];
        
        return this.database.pulsar_sync(query, params);
    }

    visitDatabaseCloseNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection to close.");
        }
        
        const connectionName = (node.connectionName && typeof node.connectionName.accept === 'function') ? this.evaluate(node.connectionName) : null;
        return this.database.supernova(connectionName);
    }

    visitDatabaseCreateTableNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const tableName = this.evaluate(node.tableName);
        const schema = this.evaluate(node.schema);
        
        return this.database.blackhole(tableName, schema);
    }

    visitDatabaseInsertNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const tableName = this.evaluate(node.tableName);
        const data = this.evaluate(node.data);
        
        return this.database.meteorite(tableName, data);
    }

    visitDatabaseSelectNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const tableName = this.evaluate(node.tableName);
        const conditions = (node.conditions && typeof node.conditions.accept === 'function') ? this.evaluate(node.conditions) : {};
        const options = (node.options && typeof node.options.accept === 'function') ? this.evaluate(node.options) : {};
        
        return this.database.asteroid(tableName, conditions, options);
    }

    visitDatabaseUpdateNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const tableName = this.evaluate(node.tableName);
        const data = this.evaluate(node.data);
        const conditions = this.evaluate(node.conditions);
        
        return this.database.comet_tail(tableName, data, conditions);
    }

    visitDatabaseDeleteNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const tableName = this.evaluate(node.tableName);
        const conditions = this.evaluate(node.conditions);
        
        return this.database.nebula_dust(tableName, conditions);
    }

    visitDatabaseModelNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const name = this.evaluate(node.name);
        const schema = this.evaluate(node.schema);
        const options = (node.options && typeof node.options.accept === 'function') ? this.evaluate(node.options) : {};
        
        const orm = this.database.getORM();
        return orm.galaxy_model(name, schema, options);
    }

    visitDatabaseMigrationNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const name = this.evaluate(node.name);
        const upFunction = this.evaluate(node.upFunction);
        const downFunction = (node.downFunction && typeof node.downFunction.accept === 'function') ? this.evaluate(node.downFunction) : null;
        
        if (!this.migrationSystem) {
            this.migrationSystem = new (require('../database/database').QuasarMigration)(this.database);
            this.migrationSystem.init();
        }
        
        return this.migrationSystem.temporal_shift(name, upFunction, downFunction);
    }

    visitMigrationInitNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        if (!this.migrationSystem) {
            this.migrationSystem = new (require('../database/database').QuasarMigration)(this.database);
        }
        
        return this.migrationSystem.init();
    }

    visitMigrationHistoryNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        if (!this.migrationSystem) {
            this.migrationSystem = new (require('../database/database').QuasarMigration)(this.database);
        }
        
        return this.migrationSystem.cosmic_history();
    }

    visitMigrationRollbackNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const name = this.evaluate(node.name);
        
        if (!this.migrationSystem) {
            this.migrationSystem = new (require('../database/database').QuasarMigration)(this.database);
        }
        
        return this.migrationSystem.time_warp(name);
    }

    visitMigrationPendingNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const availableMigrations = this.evaluate(node.availableMigrations);
        
        if (!this.migrationSystem) {
            this.migrationSystem = new (require('../database/database').QuasarMigration)(this.database);
        }
        
        return this.migrationSystem.pending_migrations(availableMigrations);
    }

    // ORM Methods
    visitORMGetModelNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const modelName = this.evaluate(node.modelName);
        const orm = this.database.getORM();
        return orm.solar_system(modelName);
    }

    visitORMCreateNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const modelName = this.evaluate(node.modelName);
        const data = this.evaluate(node.data);
        
        const orm = this.database.getORM();
        const model = orm.solar_system(modelName);
        if (!model) {
            throw new QuasarRuntimeError(`Model ${modelName} not found. Use galaxy_model first.`);
        }
        
        return model.planet_create(data);
    }

    visitORMFindOneNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const modelName = this.evaluate(node.modelName);
        const conditions = this.evaluate(node.conditions);
        
        const orm = this.database.getORM();
        const model = orm.solar_system(modelName);
        if (!model) {
            throw new QuasarRuntimeError(`Model ${modelName} not found. Use galaxy_model first.`);
        }
        
        return model.moon_find(conditions);
    }

    visitORMFindAllNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const modelName = this.evaluate(node.modelName);
        const conditions = (node.conditions && typeof node.conditions.accept === 'function') ? this.evaluate(node.conditions) : {};
        const options = (node.options && typeof node.options.accept === 'function') ? this.evaluate(node.options) : {};
        
        const orm = this.database.getORM();
        const model = orm.solar_system(modelName);
        if (!model) {
            throw new QuasarRuntimeError(`Model ${modelName} not found. Use galaxy_model first.`);
        }
        
        return model.star_find_all(conditions, options);
    }

    visitORMUpdateNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const modelName = this.evaluate(node.modelName);
        const data = this.evaluate(node.data);
        const conditions = this.evaluate(node.conditions);
        
        const orm = this.database.getORM();
        const model = orm.solar_system(modelName);
        if (!model) {
            throw new QuasarRuntimeError(`Model ${modelName} not found. Use galaxy_model first.`);
        }
        
        return model.orbit_update(data, conditions);
    }

    visitORMDeleteNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const modelName = this.evaluate(node.modelName);
        const conditions = this.evaluate(node.conditions);
        
        const orm = this.database.getORM();
        const model = orm.solar_system(modelName);
        if (!model) {
            throw new QuasarRuntimeError(`Model ${modelName} not found. Use galaxy_model first.`);
        }
        
        return model.void_delete(conditions);
    }

    visitORMCountNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const modelName = this.evaluate(node.modelName);
        const conditions = (node.conditions && typeof node.conditions.accept === 'function') ? this.evaluate(node.conditions) : {};
        
        const orm = this.database.getORM();
        const model = orm.solar_system(modelName);
        if (!model) {
            throw new QuasarRuntimeError(`Model ${modelName} not found. Use galaxy_model first.`);
        }
        
        return model.gravity_count(conditions);
    }

    visitORMSyncNode(node) {
        if (!this.database) {
            throw new QuasarRuntimeError("No database connection. Use constellation first.");
        }
        
        const modelName = this.evaluate(node.modelName);
        
        const orm = this.database.getORM();
        const model = orm.solar_system(modelName);
        if (!model) {
            throw new QuasarRuntimeError(`Model ${modelName} not found. Use galaxy_model first.`);
        }
        
        return model.sync();
    }

    // NoSQL Database Methods
    visitNoSQLConnectNode(node) {
        try {
            const type = this.evaluate(node.type);
            const config = this.evaluate(node.config);
            
            const { NoSQLFactory } = require('../database/nosql');
            this.nosqlAdapter = NoSQLFactory.create(type, config);
            
            return this.nosqlAdapter.connect();
        } catch (error) {
            throw new QuasarRuntimeError(`NoSQL connection error: ${error.message}`);
        }
    }

    visitNoSQLDisconnectNode(node) {
        if (!this.nosqlAdapter) {
            throw new QuasarRuntimeError("No NoSQL connection to close.");
        }
        
        const result = this.nosqlAdapter.disconnect();
        this.nosqlAdapter = null;
        return result;
    }

    // MongoDB Methods
    visitMongoCollectionNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'MongoDBAdapter') {
            throw new QuasarRuntimeError("No MongoDB connection. Connect to MongoDB first.");
        }
        
        const collectionName = this.evaluate(node.collectionName);
        return this.nosqlAdapter.nebula_collection(collectionName);
    }

    visitMongoInsertNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'MongoDBAdapter') {
            throw new QuasarRuntimeError("No MongoDB connection. Connect to MongoDB first.");
        }
        
        const collection = this.evaluate(node.collection);
        const document = this.evaluate(node.document);
        return this.nosqlAdapter.stardust_insert(collection, document);
    }

    visitMongoFindNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'MongoDBAdapter') {
            throw new QuasarRuntimeError("No MongoDB connection. Connect to MongoDB first.");
        }
        
        const collection = this.evaluate(node.collection);
        const query = (node.query && typeof node.query.accept === 'function') ? this.evaluate(node.query) : {};
        const options = (node.options && typeof node.options.accept === 'function') ? this.evaluate(node.options) : {};
        
        return this.nosqlAdapter.cosmic_find(collection, query, options);
    }

    visitMongoUpdateNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'MongoDBAdapter') {
            throw new QuasarRuntimeError("No MongoDB connection. Connect to MongoDB first.");
        }
        
        const collection = this.evaluate(node.collection);
        const query = this.evaluate(node.query);
        const update = this.evaluate(node.update);
        
        return this.nosqlAdapter.galaxy_update(collection, query, update);
    }

    visitMongoDeleteNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'MongoDBAdapter') {
            throw new QuasarRuntimeError("No MongoDB connection. Connect to MongoDB first.");
        }
        
        const collection = this.evaluate(node.collection);
        const query = this.evaluate(node.query);
        
        return this.nosqlAdapter.void_delete(collection, query);
    }

    // Redis Methods
    visitRedisSetNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'RedisAdapter') {
            throw new QuasarRuntimeError("No Redis connection. Connect to Redis first.");
        }
        
        const key = this.evaluate(node.key);
        const value = this.evaluate(node.value);
        const options = (node.options && typeof node.options.accept === 'function') ? this.evaluate(node.options) : {};
        
        return this.nosqlAdapter.photon_set(key, value, options);
    }

    visitRedisGetNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'RedisAdapter') {
            throw new QuasarRuntimeError("No Redis connection. Connect to Redis first.");
        }
        
        const key = this.evaluate(node.key);
        return this.nosqlAdapter.photon_get(key);
    }

    visitRedisDeleteNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'RedisAdapter') {
            throw new QuasarRuntimeError("No Redis connection. Connect to Redis first.");
        }
        
        const key = this.evaluate(node.key);
        return this.nosqlAdapter.photon_delete(key);
    }

    visitRedisKeysNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'RedisAdapter') {
            throw new QuasarRuntimeError("No Redis connection. Connect to Redis first.");
        }
        
        const pattern = (node.pattern && typeof node.pattern.accept === 'function') ? this.evaluate(node.pattern) : '*';
        return this.nosqlAdapter.wave_keys(pattern);
    }

    visitRedisHashSetNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'RedisAdapter') {
            throw new QuasarRuntimeError("No Redis connection. Connect to Redis first.");
        }
        
        const hash = this.evaluate(node.hash);
        const field = this.evaluate(node.field);
        const value = this.evaluate(node.value);
        
        return this.nosqlAdapter.quantum_hash_set(hash, field, value);
    }

    visitRedisHashGetNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'RedisAdapter') {
            throw new QuasarRuntimeError("No Redis connection. Connect to Redis first.");
        }
        
        const hash = this.evaluate(node.hash);
        const field = this.evaluate(node.field);
        
        return this.nosqlAdapter.quantum_hash_get(hash, field);
    }

    visitRedisHashGetAllNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'RedisAdapter') {
            throw new QuasarRuntimeError("No Redis connection. Connect to Redis first.");
        }
        
        const hash = this.evaluate(node.hash);
        return this.nosqlAdapter.quantum_hash_getall(hash);
    }

    // Cassandra Methods  
    visitCassandraKeyspaceCreateNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'CassandraAdapter') {
            throw new QuasarRuntimeError("No Cassandra connection. Connect to Cassandra first.");
        }
        
        const name = this.evaluate(node.name);
        const replication = (node.replication && typeof node.replication.accept === 'function') ? this.evaluate(node.replication) : 1;
        
        return this.nosqlAdapter.keyspace_create(name, replication);
    }

    visitCassandraKeyspaceUseNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'CassandraAdapter') {
            throw new QuasarRuntimeError("No Cassandra connection. Connect to Cassandra first.");
        }
        
        const name = this.evaluate(node.name);
        return this.nosqlAdapter.keyspace_use(name);
    }

    visitCassandraTableCreateNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'CassandraAdapter') {
            throw new QuasarRuntimeError("No Cassandra connection. Connect to Cassandra first.");
        }
        
        const tableName = this.evaluate(node.tableName);
        const schema = this.evaluate(node.schema);
        const primaryKey = this.evaluate(node.primaryKey);
        
        return this.nosqlAdapter.table_create(tableName, schema, primaryKey);
    }

    visitCassandraInsertNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'CassandraAdapter') {
            throw new QuasarRuntimeError("No Cassandra connection. Connect to Cassandra first.");
        }
        
        const tableName = this.evaluate(node.tableName);
        const data = this.evaluate(node.data);
        
        return this.nosqlAdapter.ring_insert(tableName, data);
    }

    visitCassandraSelectNode(node) {
        if (!this.nosqlAdapter || this.nosqlAdapter.constructor.name !== 'CassandraAdapter') {
            throw new QuasarRuntimeError("No Cassandra connection. Connect to Cassandra first.");
        }
        
        const tableName = this.evaluate(node.tableName);
        const where = (node.where && typeof node.where.accept === 'function') ? this.evaluate(node.where) : {};
        
        return this.nosqlAdapter.cluster_select(tableName, where);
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
        if (typeof object === 'string') {
            return object;
        }
        if (Array.isArray(object)) {
            return '[' + object.map(item => this.stringify(item)).join(', ') + ']';
        }
        if (typeof object === 'object' && object !== null) {
            // Handle QuasarDict and regular objects
            if (object.constructor && object.constructor.name === 'QuasarDict') {
                const data = object.data || object;
                const entries = Object.entries(data)
                    .map(([key, value]) => `${key}: ${this.stringify(value)}`)
                    .join(', ');
                return `{${entries}}`;
            }
            // Handle QuasarList
            if (object.constructor && object.constructor.name === 'QuasarList') {
                return '[' + object.elements.map(item => this.stringify(item)).join(', ') + ']';
            }
            // Check if it's a database result that should be treated as an array
            if (object.length !== undefined && typeof object.length === 'number' && object.length >= 0) {
                // Convert array-like object to real array
                const array = Array.from(object);
                return '[' + array.map(item => this.stringify(item)).join(', ') + ']';
            }
            // Handle regular JavaScript objects
            try {
                const entries = Object.entries(object)
                    .map(([key, value]) => `${key}: ${this.stringify(value)}`)
                    .join(', ');
                return `{${entries}}`;
            } catch (e) {
                // Fallback for complex objects
                return object.toString();
            }
        }
        return object.toString();
    }
}

module.exports = Interpreter;
