/**
 * Quasar Language AST Nodes
 * Abstract Syntax Tree node definitions
 */

// Base class for all AST nodes
class ASTNode {
    accept(visitor) {
        const methodName = `visit${this.constructor.name}`;
        return visitor[methodName](this);
    }
}

// Program root
class ProgramNode extends ASTNode {
    constructor(statements) {
        super();
        this.statements = statements;
    }
}

// Statements
class ExpressionStatementNode extends ASTNode {
    constructor(expression) {
        super();
        this.expression = expression;
    }
}

class VariableDeclarationNode extends ASTNode {
    constructor(name, initializer) {
        super();
        this.name = name;
        this.initializer = initializer;
    }
}

class FunctionDeclarationNode extends ASTNode {
    constructor(name, params, body, accessModifier = 'public', isAbstract = false) {
        super();
        this.name = name;
        this.params = params;
        this.body = body;
        this.accessModifier = accessModifier; // 'public', 'private', 'protected'
        this.isAbstract = isAbstract;
    }
}

class ClassDeclarationNode extends ASTNode {
    constructor(name, superclass, methods, interfaces = [], isAbstract = false) {
        super();
        this.name = name;
        this.superclass = superclass;
        this.methods = methods;
        this.interfaces = interfaces;
        this.isAbstract = isAbstract;
    }
}

class InterfaceDeclarationNode extends ASTNode {
    constructor(name, methods) {
        super();
        this.name = name;
        this.methods = methods; // Array de assinaturas de métodos
    }
}

class IfStatementNode extends ASTNode {
    constructor(condition, thenBranch, elseBranch) {
        super();
        this.condition = condition;
        this.thenBranch = thenBranch;
        this.elseBranch = elseBranch;
    }
}

class WhileStatementNode extends ASTNode {
    constructor(condition, body) {
        super();
        this.condition = condition;
        this.body = body;
    }
}

class ForStatementNode extends ASTNode {
    constructor(initializer, condition, increment, body) {
        super();
        this.initializer = initializer;
        this.condition = condition;
        this.increment = increment;
        this.body = body;
    }
}

class ReturnStatementNode extends ASTNode {
    constructor(value) {
        super();
        this.value = value;
    }
}

class BreakStatementNode extends ASTNode {
    constructor() {
        super();
    }
}

class ContinueStatementNode extends ASTNode {
    constructor() {
        super();
    }
}

class EmitStatementNode extends ASTNode {
    constructor(expression) {
        super();
        this.expression = expression;
    }
}

class BlockStatementNode extends ASTNode {
    constructor(statements) {
        super();
        this.statements = statements;
    }
}

class ImportStatementNode extends ASTNode {
    constructor(module, names, alias) {
        super();
        this.module = module;
        this.names = names; // Array of imported names
        this.alias = alias;
    }
}

class TryStatementNode extends ASTNode {
    constructor(tryBlock, catchBlock, catchVariable, finallyBlock) {
        super();
        this.tryBlock = tryBlock;
        this.catchBlock = catchBlock;
        this.catchVariable = catchVariable;
        this.finallyBlock = finallyBlock;
    }
}

// Expressions
class BinaryExpressionNode extends ASTNode {
    constructor(left, operator, right) {
        super();
        this.left = left;
        this.operator = operator;
        this.right = right;
    }
}

class UnaryExpressionNode extends ASTNode {
    constructor(operator, right) {
        super();
        this.operator = operator;
        this.right = right;
    }
}

class CallExpressionNode extends ASTNode {
    constructor(callee, args) {
        super();
        this.callee = callee;
        this.args = args;
    }
}

class MemberExpressionNode extends ASTNode {
    constructor(object, property, computed) {
        super();
        this.object = object;
        this.property = property;
        this.computed = computed; // true for obj[prop], false for obj.prop
    }
}

class AssignmentExpressionNode extends ASTNode {
    constructor(name, operator, value) {
        super();
        this.name = name;
        this.operator = operator;
        this.value = value;
    }
}

class LiteralNode extends ASTNode {
    constructor(value) {
        super();
        this.value = value;
    }
}

class IdentifierNode extends ASTNode {
    constructor(name) {
        super();
        this.name = name;
    }
}

class ListExpressionNode extends ASTNode {
    constructor(elements) {
        super();
        this.elements = elements;
    }
}

class DictionaryExpressionNode extends ASTNode {
    constructor(pairs) {
        super();
        this.pairs = pairs; // Array of {key, value}
    }
}

class LambdaExpressionNode extends ASTNode {
    constructor(params, body) {
        super();
        this.params = params;
        this.body = body;
    }
}

class ComprehensionExpressionNode extends ASTNode {
    constructor(expression, variable, iterable, condition) {
        super();
        this.expression = expression;
        this.variable = variable;
        this.iterable = iterable;
        this.condition = condition; // optional
    }
}

// Novos nós para funcionalidades avançadas
class MatchStatementNode extends ASTNode {
    constructor(expression, cases) {
        super();
        this.expression = expression;
        this.cases = cases;
    }
}

class CaseNode extends ASTNode {
    constructor(pattern, body, isDefault = false) {
        super();
        this.pattern = pattern;
        this.body = body;
        this.isDefault = isDefault;
    }
}

class ForEachStatementNode extends ASTNode {
    constructor(variable, iterable, body) {
        super();
        this.variable = variable;
        this.iterable = iterable;
        this.body = body;
    }
}

class InExpressionNode extends ASTNode {
    constructor(element, container) {
        super();
        this.element = element;
        this.container = container;
    }
}

class SuperExpressionNode extends ASTNode {
    constructor(method, args) {
        super();
        this.method = method;
        this.args = args;
    }
}

class ModuleImportNode extends ASTNode {
    constructor(moduleName, importItems, alias) {
        super();
        this.moduleName = moduleName;
        this.importItems = importItems;
        this.alias = alias;
    }
}

// Database AST Nodes
class DatabaseConnectionNode extends ASTNode {
    constructor(path, options = {}) {
        super();
        this.path = path;
        this.options = options;
    }
}

class DatabaseQueryNode extends ASTNode {
    constructor(query, params = []) {
        super();
        this.query = query;
        this.params = params;
    }
}

class DatabaseCloseNode extends ASTNode {
    constructor(connectionName = null) {
        super();
        this.connectionName = connectionName;
    }
}

class DatabaseCreateTableNode extends ASTNode {
    constructor(tableName, schema) {
        super();
        this.tableName = tableName;
        this.schema = schema;
    }
}

class DatabaseInsertNode extends ASTNode {
    constructor(tableName, data) {
        super();
        this.tableName = tableName;
        this.data = data;
    }
}

class DatabaseSelectNode extends ASTNode {
    constructor(tableName, conditions = {}, options = {}) {
        super();
        this.tableName = tableName;
        this.conditions = conditions;
        this.options = options;
    }
}

class DatabaseUpdateNode extends ASTNode {
    constructor(tableName, data, conditions) {
        super();
        this.tableName = tableName;
        this.data = data;
        this.conditions = conditions;
    }
}

class DatabaseDeleteNode extends ASTNode {
    constructor(tableName, conditions) {
        super();
        this.tableName = tableName;
        this.conditions = conditions;
    }
}

class DatabaseModelNode extends ASTNode {
    constructor(name, schema, options = {}) {
        super();
        this.name = name;
        this.schema = schema;
        this.options = options;
    }
}

class DatabaseMigrationNode extends ASTNode {
    constructor(name, upFunction, downFunction = null) {
        super();
        this.name = name;
        this.upFunction = upFunction;
        this.downFunction = downFunction;
    }
}

module.exports = {
    ASTNode,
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
};
