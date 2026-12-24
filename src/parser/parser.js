/**
 * Quasar Language Parser
 * Recursive descent parser for Quasar language
 */

const { TokenType } = require('../lexer/tokens');
const {
    ProgramNode,
    ExpressionStatementNode,
    VariableDeclarationNode,
    FunctionDeclarationNode,
    ClassDeclarationNode,
    InterfaceDeclarationNode,
    IfStatementNode,
    WhileStatementNode,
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
    ModuleImportNode,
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
} = require('./ast');

class Parser {
    constructor(tokens) {
        this.tokens = tokens;
        this.current = 0;
    }

    parse() {
        const statements = [];
        let parseAttempts = 0;
        const maxParseAttempts = 1000; // Prevent infinite loops
        
        // Skip initial newlines
        this.skipNewlines();
        
        while (!this.isAtEnd() && parseAttempts < maxParseAttempts) {
            const currentPosition = this.current;
            
            try {
                const stmt = this.statement();
                if (stmt) statements.push(stmt);
                this.skipNewlines();
                
                // Ensure we're making progress
                if (this.current === currentPosition && !this.isAtEnd()) {
                    // Force advance if we're stuck
                    this.advance();
                }
                
            } catch (error) {
                this.synchronize();
                throw error;
            }
            
            parseAttempts++;
        }
        
        if (parseAttempts >= maxParseAttempts) {
            throw new Error(`Parser exceeded maximum attempts: possible infinite loop at line ${this.peek().line}`);
        }
        
        return new ProgramNode(statements);
    }

    // Statements
    statement() {
        if (this.match(TokenType.STAR)) return this.variableDeclaration();
        if (this.match(TokenType.ORBIT)) return this.functionDeclaration();
        if (this.match(TokenType.ABSTRACT)) {
            this.consume(TokenType.GALAXY, "Expected 'galaxy' after 'abstract'");
            return this.classDeclaration(true);
        }
        if (this.match(TokenType.GALAXY)) return this.classDeclaration();
        if (this.match(TokenType.INTERFACE)) return this.interfaceDeclaration();
        if (this.match(TokenType.NEBULA)) return this.ifStatement();
        if (this.match(TokenType.VOID)) return this.whileStatement();
        if (this.match(TokenType.SPIN)) return this.forStatement();
        if (this.match(TokenType.FOREACH)) return this.forEachStatement();
        if (this.match(TokenType.MATCH)) return this.matchStatement();
        if (this.match(TokenType.WARP)) return this.returnStatement();
        if (this.match(TokenType.BREAK)) return this.breakStatement();
        if (this.match(TokenType.CONTINUE)) return this.continueStatement();
        if (this.match(TokenType.EMIT)) return this.emitStatement();
        if (this.match(TokenType.QUANTUM)) return this.importStatement();
        if (this.match(TokenType.DIMENSION)) return this.importStatement();
        if (this.match(TokenType.NOVA)) return this.tryStatement();
        
        // Database statements
        if (this.match(TokenType.CONSTELLATION)) return this.databaseConnectionStatement();
        if (this.match(TokenType.PULSAR)) return this.databaseQueryStatement();
        if (this.match(TokenType.SUPERNOVA)) return this.databaseCloseStatement();
        if (this.match(TokenType.BLACKHOLE)) return this.databaseCreateTableStatement();
        if (this.match(TokenType.METEORITE)) return this.databaseInsertStatement();
        if (this.match(TokenType.ASTEROID)) return this.databaseSelectStatement();
        if (this.match(TokenType.COMET_TAIL)) return this.databaseUpdateStatement();
        if (this.match(TokenType.NEBULA_DUST)) return this.databaseDeleteStatement();
        if (this.match(TokenType.GALAXY_MODEL)) return this.databaseModelStatement();
        if (this.match(TokenType.TEMPORAL_SHIFT)) return this.databaseMigrationStatement();

        return this.expressionStatement();
    }

    variableDeclaration() {
        const name = this.consume(TokenType.IDENTIFIER, "Expected variable name");
        
        let initializer = null;
        if (this.match(TokenType.ASSIGN)) {
            initializer = this.expression();
        }
        
        return new VariableDeclarationNode(name, initializer);
    }

    functionDeclaration() {
        const name = this.consume(TokenType.IDENTIFIER, "Expected function name");
        this.consume(TokenType.LEFT_PAREN, "Expected '(' after function name");
        const params = [];
        if (!this.check(TokenType.RIGHT_PAREN)) {
            do {
                if (this.check(TokenType.SELF)) {
                    params.push(this.advance());
                } else {
                    params.push(this.consume(TokenType.IDENTIFIER, "Expected parameter name"));
                }
            } while (this.match(TokenType.COMMA));
        }
        this.consume(TokenType.RIGHT_PAREN, "Expected ')' after parameters");
        this.consume(TokenType.COLON, "Expected ':' after function signature");
        const body = this.block();
        return new FunctionDeclarationNode(name, params, body);
    }

    classDeclaration(isAbstract = false) {
        const name = this.consume(TokenType.IDENTIFIER, "Expected class name");
        let superclass = null;
        let interfaces = [];
        if (this.match(TokenType.LEFT_PAREN)) {
            const bases = [];
            bases.push(this.consume(TokenType.IDENTIFIER, "Expected superclass or interface name"));
            while (this.match(TokenType.COMMA)) {
                bases.push(this.consume(TokenType.IDENTIFIER, "Expected superclass or interface name"));
            }
            this.consume(TokenType.RIGHT_PAREN, "Expected ')' after base types");
            if (bases.length > 0) {
                superclass = new IdentifierNode(bases[0]);
                if (bases.length > 1) {
                    interfaces = bases.slice(1).map(tok => new IdentifierNode(tok));
                }
            }
        }
        this.consume(TokenType.COLON, "Expected ':' after class name");
        this.skipNewlines();
        this.consume(TokenType.INDENT, "Expected indented block after class declaration");
        const methods = [];
        while (!this.check(TokenType.DEDENT) && !this.isAtEnd()) {
            let accessModifier = 'public';
            let isMethodAbstract = false;
            if (this.match(TokenType.ABSTRACT)) {
                isMethodAbstract = true;
            }
            if (this.match(TokenType.PRIVATE)) {
                accessModifier = 'private';
            } else if (this.match(TokenType.PROTECTED)) {
                accessModifier = 'protected';
            } else if (this.match(TokenType.PUBLIC)) {
                accessModifier = 'public';
            }
            if (this.match(TokenType.ORBIT)) {
                const method = isMethodAbstract ? this.abstractMethodDeclaration() : this.functionDeclaration();
                // Remover 'self' inicial se presente
                if (method.params.length > 0 && method.params[0].type === TokenType.SELF) {
                    method.params.shift();
                }
                method.accessModifier = accessModifier;
                method.isAbstract = isMethodAbstract;
                methods.push(method);
            } else {
                throw new Error("Expected method declaration in class");
            }
            this.skipNewlines();
        }
        this.consume(TokenType.DEDENT, "Expected dedent after class body");
        return new ClassDeclarationNode(name, superclass, methods, interfaces, isAbstract);
    }
    
    abstractMethodDeclaration() {
        const name = this.consume(TokenType.IDENTIFIER, "Expected method name");
        this.consume(TokenType.LEFT_PAREN, "Expected '(' after method name");
        const params = [];
        if (!this.check(TokenType.RIGHT_PAREN)) {
            do {
                if (this.check(TokenType.SELF)) {
                    params.push(this.advance());
                } else {
                    params.push(this.consume(TokenType.IDENTIFIER, "Expected parameter name"));
                }
            } while (this.match(TokenType.COMMA));
        }
        this.consume(TokenType.RIGHT_PAREN, "Expected ')' after parameters");
        if (params.length > 0 && params[0].type === TokenType.SELF) {
            params.shift();
        }
        return new FunctionDeclarationNode(name, params, null, 'public', true);
    }

    interfaceDeclaration() {
        const name = this.consume(TokenType.IDENTIFIER, "Expected interface name");
        this.consume(TokenType.COLON, "Expected ':' after interface name");
        this.skipNewlines();
        this.consume(TokenType.INDENT, "Expected indented block after interface declaration");
        const methods = [];
        while (!this.check(TokenType.DEDENT) && !this.isAtEnd()) {
            if (this.match(TokenType.ORBIT)) {
                const methodName = this.consume(TokenType.IDENTIFIER, "Expected method name");
                this.consume(TokenType.LEFT_PAREN, "Expected '(' after method name");
                const params = [];
                if (!this.check(TokenType.RIGHT_PAREN)) {
                    do {
                        if (this.check(TokenType.SELF)) {
                            params.push(this.advance());
                        } else {
                            params.push(this.consume(TokenType.IDENTIFIER, "Expected parameter name"));
                        }
                    } while (this.match(TokenType.COMMA));
                }
                this.consume(TokenType.RIGHT_PAREN, "Expected ')' after parameters");
                if (params.length > 0 && params[0].type === TokenType.SELF) {
                    params.shift();
                }
                methods.push({name: methodName, params: params});
            } else {
                throw new Error("Expected method signature in interface");
            }
            this.skipNewlines();
        }
        this.consume(TokenType.DEDENT, "Expected dedent after interface body");
        return new InterfaceDeclarationNode(name, methods);
    }

    ifStatement() {
        const condition = this.expression();
        this.consume(TokenType.COLON, "Expected ':' after if condition");
        
        const thenBranch = this.block();
        
        let elseBranch = null;
        if (this.match(TokenType.COMET)) {
            if (this.match(TokenType.NEBULA)) {
                // else if chain
                elseBranch = this.ifStatement();
            } else {
                this.consume(TokenType.COLON, "Expected ':' after else");
                elseBranch = this.block();
            }
        }
        
        return new IfStatementNode(condition, thenBranch, elseBranch);
    }

    whileStatement() {
        const condition = this.expression();
        this.consume(TokenType.COLON, "Expected ':' after while condition");
        const body = this.block();
        
        return new WhileStatementNode(condition, body);
    }

    forStatement() {
        const variable = this.consume(TokenType.IDENTIFIER, "Expected variable name");
        this.consume(TokenType.IN, "Expected 'in' in for loop");
        const iterable = this.expression();
        this.consume(TokenType.COLON, "Expected ':' after for clause");
        const body = this.block();
        
        // Use the variable and iterable in the ForEachStatementNode instead
        return new ForEachStatementNode(variable, iterable, body);
    }
    
    forEachStatement() {
        const variable = this.consume(TokenType.IDENTIFIER, "Expected variable name");
        this.consume(TokenType.IN, "Expected 'in' in foreach loop");
        const iterable = this.expression();
        this.consume(TokenType.COLON, "Expected ':' after foreach clause");
        const body = this.block();
        
        return new ForEachStatementNode(variable, iterable, body);
    }
    
    matchStatement() {
        const expr = this.expression();
        this.consume(TokenType.COLON, "Expected ':' after match expression");
        this.skipNewlines();
        this.consume(TokenType.INDENT, "Expected indented block");
        
        const cases = [];
        while (!this.check(TokenType.DEDENT) && !this.isAtEnd()) {
            if (this.match(TokenType.CASE)) {
                const pattern = this.expression();
                this.consume(TokenType.COLON, "Expected ':' after case pattern");
                const body = this.block();
                cases.push(new CaseNode(pattern, body, false));
            } else if (this.match(TokenType.DEFAULT)) {
                this.consume(TokenType.COLON, "Expected ':' after default");
                const body = this.block();
                cases.push(new CaseNode(null, body, true));
            } else {
                throw new Error("Expected 'case' or 'default' in match statement");
            }
            this.skipNewlines();
        }
        
        this.consume(TokenType.DEDENT, "Expected dedent after match body");
        return new MatchStatementNode(expr, cases);
    }

    returnStatement() {
        let value = null;
        if (!this.checkNewlineOrEnd()) {
            value = this.expression();
        }
        return new ReturnStatementNode(value);
    }

    breakStatement() {
        return new BreakStatementNode();
    }

    continueStatement() {
        return new ContinueStatementNode();
    }

    emitStatement() {
        const expression = this.expression();
        return new EmitStatementNode(expression);
    }

    importStatement() {
        // Two syntaxes:
        // 1. import module_name
        // 2. from module_name import name1, name2, ...
        
        if (this.previous().type === TokenType.DIMENSION) {
            // "from module import ..." syntax
            const module = this.consume(TokenType.IDENTIFIER, "Expected module name after 'from'");
            this.consume(TokenType.QUANTUM, "Expected 'import' after module name");
            
            let names = [];
            if (this.match(TokenType.STAR_OP)) {
                // from module import *
                names.push('*');
            } else {
                // from module import name1, name2, ...
                do {
                    const name = this.consume(TokenType.IDENTIFIER, "Expected import name");
                    let alias = null;
                    
                    // Support "as" alias (using existing identifier for now)
                    if (this.check(TokenType.IDENTIFIER) && this.peek().lexeme === 'as') {
                        this.advance(); // consume 'as'
                        alias = this.consume(TokenType.IDENTIFIER, "Expected alias name after 'as'");
                    }
                    
                    names.push({ name: name, alias: alias });
                } while (this.match(TokenType.COMMA));
            }
            
            return new ImportStatementNode(module, names, null);
        } else {
            // "import module" syntax
            const module = this.consume(TokenType.IDENTIFIER, "Expected module name");
            let alias = null;
            
            // Support "as" alias
            if (this.check(TokenType.IDENTIFIER) && this.peek().lexeme === 'as') {
                this.advance(); // consume 'as'
                alias = this.consume(TokenType.IDENTIFIER, "Expected alias name after 'as'");
            }
            
            return new ImportStatementNode(module, [], alias);
        }
    }

    tryStatement() {
        this.consume(TokenType.COLON, "Expected ':' after try");
        const tryBlock = this.block();
        
        let catchBlock = null;
        let catchVariable = null;
        let finallyBlock = null;
        
        if (this.match(TokenType.ECLIPSE)) { // except
            catchVariable = this.consume(TokenType.IDENTIFIER, "Expected exception variable");
            this.consume(TokenType.COLON, "Expected ':' after except");
            catchBlock = this.block();
        }
        
        if (this.match(TokenType.COSMOS)) { // finally
            this.consume(TokenType.COLON, "Expected ':' after finally");
            finallyBlock = this.block();
        }
        
        return new TryStatementNode(tryBlock, catchBlock, catchVariable, finallyBlock);
    }

    // Database statement parsing methods
    databaseConnectionStatement() {
        const path = this.expression();
        let options = {};
        
        if (this.match(TokenType.LEFT_BRACE)) {
            options = this.dictionaryExpression();
        }
        
        return new DatabaseConnectionNode(path, options);
    }

    databaseQueryStatement() {
        const query = this.expression();
        let params = [];
        
        if (this.match(TokenType.COMMA)) {
            params = this.expression();
        }
        
        return new DatabaseQueryNode(query, params);
    }

    databaseCloseStatement() {
        let connectionName = null;
        if (!this.check(TokenType.NEWLINE) && !this.isAtEnd()) {
            connectionName = this.expression();
        }
        
        return new DatabaseCloseNode(connectionName);
    }

    databaseCreateTableStatement() {
        const tableName = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after table name");
        const schema = this.expression();
        
        return new DatabaseCreateTableNode(tableName, schema);
    }

    databaseInsertStatement() {
        const tableName = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after table name");
        const data = this.expression();
        
        return new DatabaseInsertNode(tableName, data);
    }

    databaseSelectStatement() {
        const tableName = this.expression();
        let conditions = {};
        let options = {};
        
        if (this.match(TokenType.COMMA)) {
            conditions = this.expression();
            
            if (this.match(TokenType.COMMA)) {
                options = this.expression();
            }
        }
        
        return new DatabaseSelectNode(tableName, conditions, options);
    }

    databaseUpdateStatement() {
        const tableName = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after table name");
        const data = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after data");
        const conditions = this.expression();
        
        return new DatabaseUpdateNode(tableName, data, conditions);
    }

    databaseDeleteStatement() {
        const tableName = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after table name");
        const conditions = this.expression();
        
        return new DatabaseDeleteNode(tableName, conditions);
    }

    databaseModelStatement() {
        const name = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after model name");
        const schema = this.expression();
        let options = {};
        
        if (this.match(TokenType.COMMA)) {
            options = this.expression();
        }
        
        return new DatabaseModelNode(name, schema, options);
    }

    databaseMigrationStatement() {
        const name = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after migration name");
        const upFunction = this.expression();
        let downFunction = null;
        
        if (this.match(TokenType.COMMA)) {
            downFunction = this.expression();
        }
        
        return new DatabaseMigrationNode(name, upFunction, downFunction);
    }

    // Database expression methods
    databaseSelectExpression() {
        const tableName = this.expression();
        let conditions = {};
        let options = {};
        
        if (this.match(TokenType.COMMA)) {
            conditions = this.expression();
            
            if (this.match(TokenType.COMMA)) {
                options = this.expression();
            }
        }
        
        return new DatabaseSelectNode(tableName, conditions, options);
    }

    databaseInsertExpression() {
        const tableName = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after table name");
        const data = this.expression();
        
        return new DatabaseInsertNode(tableName, data);
    }

    databaseUpdateExpression() {
        const tableName = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after table name");
        const data = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after data");
        const conditions = this.expression();
        
        return new DatabaseUpdateNode(tableName, data, conditions);
    }

    databaseDeleteExpression() {
        const tableName = this.expression();
        this.consume(TokenType.COMMA, "Expected ',' after table name");
        const conditions = this.expression();
        
        return new DatabaseDeleteNode(tableName, conditions);
    }

    databaseQueryExpression() {
        const query = this.expression();
        let params = [];
        
        if (this.match(TokenType.COMMA)) {
            params = this.expression();
        }
        
        return new DatabaseQueryNode(query, params);
    }

    block() {
        this.skipNewlines(); // Skip newlines before expecting indent
        this.consume(TokenType.INDENT, "Expected indented block");
        
        const statements = [];
        this.skipNewlines();
        
        while (!this.check(TokenType.DEDENT) && !this.isAtEnd()) {
            const stmt = this.statement();
            if (stmt) statements.push(stmt);
            this.skipNewlines();
        }
        
        this.consume(TokenType.DEDENT, "Expected dedent");
        
        return new BlockStatementNode(statements);
    }

    expressionStatement() {
        const expr = this.expression();
        return new ExpressionStatementNode(expr);
    }

    // Expressions (precedence climbing)
    expression() {
        return this.assignment();
    }

    assignment() {
        // Check for lambda first
        if (this.check(TokenType.LEFT_PAREN) && this.isLambda()) {
            return this.lambdaExpression();
        }
        
        const expr = this.logicalOr();
        
        if (this.match(TokenType.ASSIGN, TokenType.PLUS_ASSIGN, TokenType.MINUS_ASSIGN)) {
            const operator = this.previous();
            const value = this.assignment();
            
            if (expr instanceof IdentifierNode || expr instanceof MemberExpressionNode) {
                return new AssignmentExpressionNode(expr, operator, value);
            }
            
            throw new Error("Invalid assignment target");
        }
        
        return expr;
    }

    logicalOr() {
        let expr = this.logicalAnd();
        
        while (this.match(TokenType.OR)) {
            const operator = this.previous();
            const right = this.logicalAnd();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    logicalAnd() {
        let expr = this.equality();
        
        while (this.match(TokenType.AND)) {
            const operator = this.previous();
            const right = this.equality();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    equality() {
        let expr = this.comparison();
        
        while (this.match(TokenType.NOT_EQUAL, TokenType.EQUAL, TokenType.IN)) {
            const operator = this.previous();
            const right = this.comparison();
            if (operator.type === TokenType.IN) {
                expr = new InExpressionNode(expr, right);
            } else {
                expr = new BinaryExpressionNode(expr, operator, right);
            }
        }
        
        return expr;
    }

    comparison() {
        let expr = this.term();
        
        while (this.match(TokenType.GREATER, TokenType.GREATER_EQUAL, TokenType.LESS, TokenType.LESS_EQUAL)) {
            const operator = this.previous();
            const right = this.term();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    term() {
        let expr = this.factor();
        
        while (this.match(TokenType.MINUS, TokenType.PLUS)) {
            const operator = this.previous();
            const right = this.factor();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    factor() {
        let expr = this.power();
        
        while (this.match(TokenType.SLASH, TokenType.STAR_OP, TokenType.MODULO)) {
            const operator = this.previous();
            const right = this.power();
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    power() {
        let expr = this.unary();
        
        if (this.match(TokenType.POWER)) {
            const operator = this.previous();
            const right = this.power(); // Right associative
            expr = new BinaryExpressionNode(expr, operator, right);
        }
        
        return expr;
    }

    unary() {
        if (this.match(TokenType.NOT, TokenType.MINUS, TokenType.PLUS)) {
            const operator = this.previous();
            const right = this.unary();
            return new UnaryExpressionNode(operator, right);
        }
        
        return this.call();
    }

    call() {
        let expr = this.primary();
        
        while (true) {
            // Permitir quebra de linha antes de continuacao da chamada
            this.skipNewlines();
            if (this.match(TokenType.LEFT_PAREN)) {
                expr = this.finishCall(expr);
            } else if (this.match(TokenType.DOT)) {
                const name = this.consume(TokenType.IDENTIFIER, "Expected property name after '.'");
                expr = new MemberExpressionNode(expr, name, false);
            } else if (this.match(TokenType.LEFT_BRACKET)) {
                const index = this.expression();
                this.consume(TokenType.RIGHT_BRACKET, "Expected ']' after index");
                expr = new MemberExpressionNode(expr, index, true);
            } else {
                break;
            }
        }
        
        return expr;
    }

    finishCall(callee) {
        const args = [];
        // Permitir quebras de linha entre argumentos
    this.skipNewlines();
    while (this.match(TokenType.INDENT, TokenType.DEDENT)) { this.skipNewlines(); }
        if (!this.check(TokenType.RIGHT_PAREN)) {
            do {
                this.skipNewlines();
        while (this.match(TokenType.INDENT, TokenType.DEDENT)) { this.skipNewlines(); }
                args.push(this.expression());
                this.skipNewlines();
        while (this.match(TokenType.INDENT, TokenType.DEDENT)) { this.skipNewlines(); }
            } while (this.match(TokenType.COMMA) && (this.skipNewlines(), true));
        }
    // Ignorar indent/dedent residuais antes de fechar
    this.skipNewlines();
    while (this.match(TokenType.INDENT, TokenType.DEDENT, TokenType.NEWLINE)) { this.skipNewlines(); }
        this.consume(TokenType.RIGHT_PAREN, "Expected ')' after arguments");
        
        return new CallExpressionNode(callee, args);
    }

    primary() {
        if (this.match(TokenType.ENERGY)) return new LiteralNode(true);
        if (this.match(TokenType.MATTER)) return new LiteralNode(false);
        if (this.match(TokenType.SPACE)) return new LiteralNode(null);
        
        if (this.match(TokenType.NUMBER, TokenType.STRING)) {
            return new LiteralNode(this.previous().literal);
        }
        
        if (this.match(TokenType.SELF)) {
            return new IdentifierNode(this.previous());
        }

        // Função anônima estilo: orbit(x, y): warp x + y
        if (this.match(TokenType.ORBIT)) {
            return this.anonymousFunction();
        }
        
        if (this.match(TokenType.SUPER)) {
            // Permitir super ou super() antes do acesso ao método
            if (this.match(TokenType.LEFT_PAREN)) {
                this.consume(TokenType.RIGHT_PAREN, "Expected ')' after 'super('");
            }
            this.consume(TokenType.DOT, "Expected '.' after 'super'");
            const method = this.consume(TokenType.IDENTIFIER, "Expected method name after 'super.'");
            return new SuperExpressionNode(method, []);
        }
        
        if (this.match(TokenType.IDENTIFIER)) {
            return new IdentifierNode(this.previous());
        }
        
        if (this.match(TokenType.LEFT_PAREN)) {
            const expr = this.expression();
            this.consume(TokenType.RIGHT_PAREN, "Expected ')' after expression");
            return expr;
        }
        
        if (this.match(TokenType.LEFT_BRACKET)) {
            return this.listExpression();
        }
        
        if (this.match(TokenType.LEFT_BRACE)) {
            return this.dictionaryExpression();
        }
        
        // Lambda expressions: (param1, param2) => expression
        if (this.check(TokenType.LEFT_PAREN) && this.isLambda()) {
            return this.lambdaExpression();
        }
        
        // Database expressions
        if (this.match(TokenType.ASTEROID)) return this.databaseSelectExpression();
        if (this.match(TokenType.METEORITE)) return this.databaseInsertExpression(); 
        if (this.match(TokenType.COMET_TAIL)) return this.databaseUpdateExpression();
        if (this.match(TokenType.NEBULA_DUST)) return this.databaseDeleteExpression();
        if (this.match(TokenType.PULSAR)) return this.databaseQueryExpression();
        
        const token = this.peek();
        throw new Error(`Unexpected token: '${token.lexeme}' at line ${token.line}`);
    }

    listExpression() {
        const elements = [];
        
        // Skip any whitespace after opening bracket
        this.skipWhitespace();
        
        if (!this.check(TokenType.RIGHT_BRACKET)) {
            do {
                // Skip whitespace before each element
                this.skipWhitespace();
                
                elements.push(this.expression());
                
                // Skip whitespace after each element
                this.skipWhitespace();
            } while (this.match(TokenType.COMMA) && (this.skipWhitespace(), true));
        }
        
        // Skip any whitespace before closing bracket
        this.skipWhitespace();
        this.consume(TokenType.RIGHT_BRACKET, "Expected ']' after list elements");
        
        return new ListExpressionNode(elements);
    }

    dictionaryExpression() {
        const pairs = [];
        
        // Skip any newlines/indents after opening brace
        this.skipWhitespace();
        
        if (!this.check(TokenType.RIGHT_BRACE)) {
            do {
                // Skip whitespace before each key-value pair
                this.skipWhitespace();
                
                const key = this.expression();
                this.consume(TokenType.COLON, "Expected ':' after dictionary key");
                const value = this.expression();
                pairs.push({ key, value });
                
                // Skip whitespace after each pair
                this.skipWhitespace();
            } while (this.match(TokenType.COMMA) && (this.skipWhitespace(), true));
        }
        
        // Skip any whitespace before closing brace
        this.skipWhitespace();
        this.consume(TokenType.RIGHT_BRACE, "Expected '}' after dictionary pairs");
        
        return new DictionaryExpressionNode(pairs);
    }

    // Utility methods
    match(...types) {
        for (const type of types) {
            if (this.check(type)) {
                this.advance();
                return true;
            }
        }
        return false;
    }

    check(type) {
        if (this.isAtEnd()) return false;
        return this.peek().type === type;
    }

    advance() {
        if (!this.isAtEnd()) this.current++;
        return this.previous();
    }

    isAtEnd() {
        return this.peek().type === TokenType.EOF;
    }

    peek() {
        return this.tokens[this.current];
    }

    previous() {
        return this.tokens[this.current - 1];
    }

    consume(type, message) {
        if (this.check(type)) return this.advance();
        throw new Error(`${message}. Got: ${this.peek().type} "${this.peek().lexeme}"`);
    }

    skipNewlines() {
        while (this.match(TokenType.NEWLINE)) {
            // Skip newlines
        }
    }

    skipWhitespace() {
        while (this.match(TokenType.NEWLINE, TokenType.INDENT, TokenType.DEDENT)) {
            // Skip newlines, indentation, and dedentation
        }
    }

    checkNewlineOrEnd() {
        return this.check(TokenType.NEWLINE) || this.isAtEnd();
    }

    forEachStatement() {
        const variable = this.consume(TokenType.IDENTIFIER, "Expected variable name");
        this.consume(TokenType.IN, "Expected 'in' in foreach loop");
        const iterable = this.expression();
        this.consume(TokenType.COLON, "Expected ':' after foreach clause");
        const body = this.block();
        
        return new ForEachStatementNode(variable, iterable, body);
    }

    matchStatement() {
        const expression = this.expression();
        this.consume(TokenType.COLON, "Expected ':' after match expression");
        this.skipNewlines();
        this.consume(TokenType.INDENT, "Expected indented block after match");
        
        const cases = [];
        
        while (!this.check(TokenType.DEDENT) && !this.isAtEnd()) {
            this.skipNewlines();
            
            if (this.match(TokenType.CASE)) {
                const pattern = this.expression();
                this.consume(TokenType.COLON, "Expected ':' after case pattern");
                this.skipNewlines();
                
                // Consume INDENT for case body
                if (this.check(TokenType.INDENT)) {
                    this.advance();
                }
                
                // Parse case body as a single block
                const statements = [];
                while (!this.check(TokenType.DEDENT) && !this.check(TokenType.CASE) && 
                       !this.check(TokenType.DEFAULT) && !this.isAtEnd()) {
                    this.skipNewlines();
                    if (!this.check(TokenType.DEDENT) && !this.check(TokenType.CASE) && 
                        !this.check(TokenType.DEFAULT)) {
                        statements.push(this.statement());
                    }
                }
                
                // Consume DEDENT for case body
                if (this.check(TokenType.DEDENT)) {
                    this.advance();
                }
                
                const body = new (require('./ast').BlockStatementNode)(statements);
                cases.push(new CaseNode(pattern, body, false));
                
            } else if (this.match(TokenType.DEFAULT)) {
                this.consume(TokenType.COLON, "Expected ':' after default");
                this.skipNewlines();
                
                // Consume INDENT for default body
                if (this.check(TokenType.INDENT)) {
                    this.advance();
                }
                
                // Parse default body as a single block
                const statements = [];
                while (!this.check(TokenType.DEDENT) && !this.check(TokenType.CASE) && 
                       !this.check(TokenType.DEFAULT) && !this.isAtEnd()) {
                    this.skipNewlines();
                    if (!this.check(TokenType.DEDENT) && !this.check(TokenType.CASE) && 
                        !this.check(TokenType.DEFAULT)) {
                        statements.push(this.statement());
                    }
                }
                
                // Consume DEDENT for default body
                if (this.check(TokenType.DEDENT)) {
                    this.advance();
                }
                
                const body = new (require('./ast').BlockStatementNode)(statements);
                cases.push(new CaseNode(null, body, true));
                
            } else {
                break;
            }
        }
        
        // Consume final DEDENT for match block
        if (this.check(TokenType.DEDENT)) {
            this.advance();
        }
        
        return new MatchStatementNode(expression, cases);
    }

    isLambda() {
        // Look ahead to see if this is a lambda: () => or (param) => or (param1, param2) =>
        let current = this.current;
        
        if (this.tokens[current].type !== TokenType.LEFT_PAREN) return false;
        current++;
        
        // Skip parameters
        while (current < this.tokens.length && 
               this.tokens[current].type !== TokenType.RIGHT_PAREN) {
            current++;
        }
        
        if (current >= this.tokens.length) return false;
        current++; // skip )
        
        // Check for =>
        return current < this.tokens.length && 
               this.tokens[current].type === TokenType.LAMBDA;
    }

    lambdaExpression() {
        this.consume(TokenType.LEFT_PAREN, "Expected '(' for lambda");
        const params = [];
        if (!this.check(TokenType.RIGHT_PAREN)) {
            do {
                if (this.check(TokenType.SELF)) {
                    params.push(this.advance());
                } else {
                    params.push(this.consume(TokenType.IDENTIFIER, "Expected parameter name"));
                }
            } while (this.match(TokenType.COMMA));
        }
        this.consume(TokenType.RIGHT_PAREN, "Expected ')' after lambda parameters");
        this.consume(TokenType.LAMBDA, "Expected '=>' in lambda expression");
        const body = this.expression();
        return new LambdaExpressionNode(params, body);
    }

    anonymousFunction() {
        const { BlockStatementNode, ReturnStatementNode } = require('./ast');
        this.consume(TokenType.LEFT_PAREN, "Expected '(' after 'orbit' in anonymous function");
        const params = [];
        if (!this.check(TokenType.RIGHT_PAREN)) {
            do {
                if (this.check(TokenType.SELF)) params.push(this.advance());
                else params.push(this.consume(TokenType.IDENTIFIER, "Expected parameter name"));
            } while (this.match(TokenType.COMMA));
        }
        this.consume(TokenType.RIGHT_PAREN, "Expected ')' after parameters");
        this.consume(TokenType.COLON, "Expected ':' after anonymous function signature");
        // Formas suportadas:
        // orbit(x): warp x * 2
        // orbit(x): expressao
        // orbit(x): \n  <bloco indentado>
        if (this.match(TokenType.NEWLINE)) {
            // Verificar se é linha única indentada com 'warp <expr>,'
            if (this.match(TokenType.INDENT)) {
                if (this.match(TokenType.WARP)) {
                    // Parse expressão até encontrar COMMA ou NEWLINE mantendo COMMA não consumida
                    const expr = this.expression();
                    const { BlockStatementNode, ReturnStatementNode } = require('./ast');
                    const bodyBlock = new BlockStatementNode([ new ReturnStatementNode(expr) ]);
                    return new LambdaExpressionNode(params, bodyBlock);
                } else {
                    // Recuar um passo para permitir block()
                    this.current--; // voltar do token após INDENT
                }
            }
            // Bloco indentado padrão
            const bodyBlock = this.block();
            return new LambdaExpressionNode(params, bodyBlock);
        }
        if (this.match(TokenType.WARP)) {
            const expr = this.expression();
            const bodyBlock = new BlockStatementNode([ new ReturnStatementNode(expr) ]);
            return new LambdaExpressionNode(params, bodyBlock);
        }
        const expr = this.expression();
        return new LambdaExpressionNode(params, expr);
    }

    synchronize() {
        this.advance();
        let attempts = 0;
        const maxAttempts = 100; // Prevent infinite loops

        while (!this.isAtEnd() && attempts < maxAttempts) {
            if (this.previous().type === TokenType.NEWLINE) return;

            switch (this.peek().type) {
                case TokenType.GALAXY:
                case TokenType.ORBIT:
                case TokenType.STAR:
                case TokenType.SPIN:
                case TokenType.NEBULA:
                case TokenType.VOID:
                case TokenType.EMIT:
                case TokenType.WARP:
                    return;
            }

            this.advance();
            attempts++;
        }
        
        if (attempts >= maxAttempts) {
            throw new Error(`Parser synchronization failed: possible infinite loop detected at line ${this.peek().line}`);
        }
    }
}

module.exports = Parser;
