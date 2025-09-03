/**
 * SOLID Principles Implementation for Quasar Language
 * Implementação dos princípios SOLID com nomenclatura cósmica
 */

const { galaxy, cosmic_interface } = require('../oop/quasar_classes');
const { QuasarException, CosmicValidator } = require('../exceptions/quasar_exceptions');

// ========== SINGLE RESPONSIBILITY PRINCIPLE (SRP) ==========

/**
 * Exemplo RUIM - Violação do SRP
 */
const BadUserManager = galaxy('BadUserManager')
    .stellar(function(database) {
        this.database = database;
    })
    .cosmic('stellar_create_user', function(userData) {
        // Responsabilidade 1: Validação
        if (!userData.email || !userData.name) {
            throw new QuasarException('Invalid user data');
        }

        // Responsabilidade 2: Formatação
        const formattedUser = {
            name: userData.name.trim().toLowerCase(),
            email: userData.email.toLowerCase(),
            created: new Date().toISOString()
        };

        // Responsabilidade 3: Persistência
        this.database.save('users', formattedUser);

        // Responsabilidade 4: Notificação
        this.cosmic_send_email(formattedUser.email, 'Welcome!');

        // Responsabilidade 5: Logging
        console.log(`User created: ${formattedUser.email}`);
        
        return formattedUser;
    })
    .cosmic('cosmic_send_email', function(email, message) {
        // Lógica de envio de email...
    })
    .warp();

/**
 * Exemplo BOM - Seguindo SRP
 */
const UserValidator = galaxy('UserValidator')
    .pulsar('stellar_validate', function(userData) {
        CosmicValidator.void_require_not_null(userData, 'User data is required');
        CosmicValidator.void_require_not_null(userData.email, 'Email is required');
        CosmicValidator.void_require_not_null(userData.name, 'Name is required');
        
        return true;
    })
    .warp();

const UserFormatter = galaxy('UserFormatter')
    .pulsar('cosmic_format', function(userData) {
        return {
            name: userData.name.trim().toLowerCase(),
            email: userData.email.toLowerCase(),
            created: new Date().toISOString()
        };
    })
    .warp();

const EmailNotifier = galaxy('EmailNotifier')
    .stellar(function(emailService) {
        this.emailService = emailService;
    })
    .cosmic('stellar_send_welcome', function(email) {
        return this.emailService.send(email, 'Welcome to Quasar!');
    })
    .warp();

const UserLogger = galaxy('UserLogger')
    .pulsar('cosmic_log_creation', function(user) {
        console.log(`User created: ${user.email} at ${user.created}`);
    })
    .warp();

const GoodUserManager = galaxy('GoodUserManager')
    .stellar(function(database, emailNotifier) {
        this.database = database;
        this.emailNotifier = emailNotifier;
    })
    .cosmic('stellar_create_user', function(userData) {
        // Cada responsabilidade é delegada
        UserValidator.stellar_validate(userData);
        const formattedUser = UserFormatter.cosmic_format(userData);
        
        this.database.save('users', formattedUser);
        this.emailNotifier.stellar_send_welcome(formattedUser.email);
        UserLogger.cosmic_log_creation(formattedUser);
        
        return formattedUser;
    })
    .warp();

// ========== OPEN/CLOSED PRINCIPLE (OCP) ==========

/**
 * Interface para cálculo de área
 */
const AreaCalculable = cosmic_interface('AreaCalculable', {
    stellar_calculate_area: 'function'
});

/**
 * Formas geométricas seguindo OCP
 */
const Rectangle = galaxy('Rectangle')
    .stellar(function(width, height) {
        this.width = width;
        this.height = height;
    })
    .cosmic('stellar_calculate_area', function() {
        return this.width * this.height;
    })
    .aurora(AreaCalculable.definition)
    .warp();

const Circle = galaxy('Circle')
    .stellar(function(radius) {
        this.radius = radius;
    })
    .cosmic('stellar_calculate_area', function() {
        return Math.PI * this.radius * this.radius;
    })
    .aurora(AreaCalculable.definition)
    .warp();

const Triangle = galaxy('Triangle')
    .stellar(function(base, height) {
        this.base = base;
        this.height = height;
    })
    .cosmic('stellar_calculate_area', function() {
        return (this.base * this.height) / 2;
    })
    .aurora(AreaCalculable.definition)
    .warp();

/**
 * Calculador de área - ABERTO para extensão, FECHADO para modificação
 */
const AreaCalculator = galaxy('AreaCalculator')
    .cosmic('stellar_calculate_total_area', function(shapes) {
        return shapes.reduce((total, shape) => {
            // Não precisa conhecer implementação específica - usa polimorfismo
            return total + shape.stellar_calculate_area();
        }, 0);
    })
    .cosmic('cosmic_calculate_areas', function(shapes) {
        return shapes.map(shape => ({
            type: shape.constructor.name,
            area: shape.stellar_calculate_area()
        }));
    })
    .warp();

// ========== LISKOV SUBSTITUTION PRINCIPLE (LSP) ==========

/**
 * Classe base Bird
 */
const Bird = galaxy('Bird')
    .stellar(function(name) {
        this.name = name;
    })
    .cosmic('stellar_eat', function() {
        return `${this.name} is eating`;
    })
    .cosmic('stellar_make_sound', function() {
        return `${this.name} makes a sound`;
    })
    .warp();

/**
 * RUIM - Violação do LSP
 */
const BadFlyingBird = galaxy('BadFlyingBird')
    .dimension(Bird)
    .stellar(function(name) {
        Bird.call(this, name);
    })
    .cosmic('stellar_fly', function() {
        return `${this.name} is flying`;
    })
    .warp();

const BadPenguin = galaxy('BadPenguin')
    .dimension(BadFlyingBird)
    .stellar(function(name) {
        BadFlyingBird.call(this, name);
    })
    .cosmic('stellar_fly', function() {
        // Violação do LSP - não pode voar!
        throw new QuasarException('Penguins cannot fly!');
    })
    .warp();

/**
 * BOM - Seguindo LSP com interfaces
 */
const Flyable = cosmic_interface('Flyable', {
    stellar_fly: 'function'
});

const Swimmable = cosmic_interface('Swimmable', {
    stellar_swim: 'function'
});

const Eagle = galaxy('Eagle')
    .dimension(Bird)
    .stellar(function(name) {
        Bird.call(this, name);
    })
    .cosmic('stellar_fly', function() {
        return `${this.name} soars high in the sky`;
    })
    .cosmic('stellar_make_sound', function() {
        return `${this.name} screeches`;
    })
    .aurora(Flyable.definition)
    .warp();

const Penguin = galaxy('Penguin')
    .dimension(Bird)
    .stellar(function(name) {
        Bird.call(this, name);
    })
    .cosmic('stellar_swim', function() {
        return `${this.name} swims gracefully`;
    })
    .cosmic('stellar_make_sound', function() {
        return `${this.name} makes penguin sounds`;
    })
    .aurora(Swimmable.definition)
    .warp();

// ========== INTERFACE SEGREGATION PRINCIPLE (ISP) ==========

/**
 * RUIM - Interface monolítica
 */
const BadWorkerInterface = cosmic_interface('BadWorkerInterface', {
    stellar_work: 'function',
    stellar_eat: 'function',
    stellar_sleep: 'function',
    stellar_program: 'function',
    stellar_design: 'function',
    stellar_manage: 'function'
});

/**
 * BOM - Interfaces segregadas
 */
const Workable = cosmic_interface('Workable', {
    stellar_work: 'function'
});

const Eatable = cosmic_interface('Eatable', {
    stellar_eat: 'function'
});

const Sleepable = cosmic_interface('Sleepable', {
    stellar_sleep: 'function'
});

const Programmable = cosmic_interface('Programmable', {
    stellar_program: 'function'
});

const Designable = cosmic_interface('Designable', {
    stellar_design: 'function'
});

const Manageable = cosmic_interface('Manageable', {
    stellar_manage: 'function'
});

/**
 * Implementações específicas usando apenas interfaces necessárias
 */
const Developer = galaxy('Developer')
    .stellar(function(name) {
        this.name = name;
    })
    .cosmic('stellar_work', function() {
        return `${this.name} is working`;
    })
    .cosmic('stellar_eat', function() {
        return `${this.name} is eating`;
    })
    .cosmic('stellar_sleep', function() {
        return `${this.name} is sleeping`;
    })
    .cosmic('stellar_program', function() {
        return `${this.name} is programming in Quasar`;
    })
    .aurora(Workable.definition)
    .aurora(Eatable.definition)
    .aurora(Sleepable.definition)
    .aurora(Programmable.definition)
    .warp();

const Designer = galaxy('Designer')
    .stellar(function(name) {
        this.name = name;
    })
    .cosmic('stellar_work', function() {
        return `${this.name} is working`;
    })
    .cosmic('stellar_eat', function() {
        return `${this.name} is eating`;
    })
    .cosmic('stellar_sleep', function() {
        return `${this.name} is sleeping`;
    })
    .cosmic('stellar_design', function() {
        return `${this.name} is creating cosmic designs`;
    })
    .aurora(Workable.definition)
    .aurora(Eatable.definition)
    .aurora(Sleepable.definition)
    .aurora(Designable.definition)
    .warp();

const Robot = galaxy('Robot')
    .stellar(function(name) {
        this.name = name;
    })
    .cosmic('stellar_work', function() {
        return `${this.name} robot is working`;
    })
    .cosmic('stellar_program', function() {
        return `${this.name} robot is executing programs`;
    })
    // Robot não precisa eat() nem sleep()
    .aurora(Workable.definition)
    .aurora(Programmable.definition)
    .warp();

// ========== DEPENDENCY INVERSION PRINCIPLE (DIP) ==========

/**
 * RUIM - Alto nível depende de baixo nível
 */
const MySQLDatabase = galaxy('MySQLDatabase')
    .cosmic('stellar_save', function(data) {
        return `Saving to MySQL: ${JSON.stringify(data)}`;
    })
    .cosmic('stellar_find', function(id) {
        return `Finding in MySQL with id: ${id}`;
    })
    .warp();

const BadUserService = galaxy('BadUserService')
    .stellar(function() {
        // Depende diretamente de implementação concreta
        this.database = new MySQLDatabase();
    })
    .cosmic('stellar_create_user', function(userData) {
        return this.database.stellar_save(userData);
    })
    .cosmic('stellar_get_user', function(id) {
        return this.database.stellar_find(id);
    })
    .warp();

/**
 * BOM - Usando abstração (interface)
 */
const DatabaseInterface = cosmic_interface('DatabaseInterface', {
    stellar_save: 'function',
    stellar_find: 'function',
    stellar_delete: 'function'
});

const MongoDatabase = galaxy('MongoDatabase')
    .cosmic('stellar_save', function(data) {
        return `Saving to MongoDB: ${JSON.stringify(data)}`;
    })
    .cosmic('stellar_find', function(id) {
        return `Finding in MongoDB with id: ${id}`;
    })
    .cosmic('stellar_delete', function(id) {
        return `Deleting from MongoDB id: ${id}`;
    })
    .aurora(DatabaseInterface.definition)
    .warp();

const RedisDatabase = galaxy('RedisDatabase')
    .cosmic('stellar_save', function(data) {
        return `Caching in Redis: ${JSON.stringify(data)}`;
    })
    .cosmic('stellar_find', function(id) {
        return `Finding in Redis cache with id: ${id}`;
    })
    .cosmic('stellar_delete', function(id) {
        return `Removing from Redis cache id: ${id}`;
    })
    .aurora(DatabaseInterface.definition)
    .warp();

const GoodUserService = galaxy('GoodUserService')
    .stellar(function(database) {
        // Depende de abstração, não de implementação
        CosmicValidator.void_require_not_null(database, 'Database implementation required');
        DatabaseInterface.stellar_validate(database);
        this.database = database;
    })
    .cosmic('stellar_create_user', function(userData) {
        CosmicValidator.void_require_not_null(userData, 'User data required');
        return this.database.stellar_save(userData);
    })
    .cosmic('stellar_get_user', function(id) {
        CosmicValidator.void_require_not_null(id, 'User ID required');
        return this.database.stellar_find(id);
    })
    .cosmic('stellar_delete_user', function(id) {
        CosmicValidator.void_require_not_null(id, 'User ID required');
        return this.database.stellar_delete(id);
    })
    .warp();

// ========== DEPENDENCY INJECTION CONTAINER ==========

/**
 * Container de Injeção de Dependência Cósmico
 */
const CosmicContainer = galaxy('CosmicContainer')
    .stellar(function() {
        this.services = new Map();
        this.singletons = new Map();
        this.factories = new Map();
    })
    .cosmic('stellar_register', function(name, serviceClass, options = {}) {
        this.services.set(name, {
            serviceClass,
            singleton: options.singleton || false,
            dependencies: options.dependencies || []
        });
        return this;
    })
    .cosmic('cosmic_register_factory', function(name, factory) {
        this.factories.set(name, factory);
        return this;
    })
    .cosmic('galaxy_resolve', function(name) {
        // Verifica se é factory
        if (this.factories.has(name)) {
            return this.factories.get(name)();
        }

        // Verifica se é serviço registrado
        if (!this.services.has(name)) {
            throw new QuasarException(`Service ${name} not registered`);
        }

        const serviceConfig = this.services.get(name);

        // Verifica singleton
        if (serviceConfig.singleton && this.singletons.has(name)) {
            return this.singletons.get(name);
        }

        // Resolve dependências
        const dependencies = serviceConfig.dependencies.map(dep => this.galaxy_resolve(dep));

        // Cria instância
        const ServiceClass = serviceConfig.serviceClass;
        const instance = new ServiceClass(...dependencies);

        // Armazena singleton
        if (serviceConfig.singleton) {
            this.singletons.set(name, instance);
        }

        return instance;
    })
    .cosmic('void_clear', function() {
        this.services.clear();
        this.singletons.clear();
        this.factories.clear();
        return this;
    })
    .warp();

// ========== SOLID VALIDATOR ==========

/**
 * Validador de princípios SOLID
 */
const SolidValidator = galaxy('SolidValidator')
    .stellar(function() {
        this.violations = [];
    })
    .cosmic('stellar_validate_srp', function(classInstance, className) {
        const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(classInstance))
            .filter(name => typeof classInstance[name] === 'function' && name !== 'constructor');

        const responsibilities = new Set();
        
        methods.forEach(method => {
            const methodString = classInstance[method].toString();
            
            // Detecta responsabilidades comuns
            if (methodString.match(/validate|check|verify/i)) responsibilities.add('validation');
            if (methodString.match(/save|store|persist/i)) responsibilities.add('persistence');
            if (methodString.match(/format|transform/i)) responsibilities.add('formatting');
            if (methodString.match(/send|notify|email/i)) responsibilities.add('notification');
            if (methodString.match(/log|debug|trace/i)) responsibilities.add('logging');
            if (methodString.match(/calculate|compute/i)) responsibilities.add('calculation');
        });

        if (responsibilities.size > 1) {
            this.violations.push({
                principle: 'SRP',
                class: className,
                issue: `Multiple responsibilities detected: ${Array.from(responsibilities).join(', ')}`,
                severity: 'high'
            });
        }

        return responsibilities.size <= 1;
    })
    .cosmic('stellar_validate_ocp', function(baseClass, extensions) {
        // Verifica se extensões não modificam comportamento base
        const basePrototype = Object.getPrototypeOf(new baseClass());
        const baseMethods = Object.getOwnPropertyNames(basePrototype);

        extensions.forEach(ExtensionClass => {
            const extension = new ExtensionClass();
            const extensionPrototype = Object.getPrototypeOf(extension);

            baseMethods.forEach(method => {
                if (typeof basePrototype[method] === 'function' && 
                    typeof extensionPrototype[method] === 'function' &&
                    basePrototype[method] !== extensionPrototype[method]) {
                    
                    // Método foi modificado - possível violação
                    this.violations.push({
                        principle: 'OCP',
                        class: ExtensionClass.name,
                        issue: `Method ${method} was modified instead of extended`,
                        severity: 'medium'
                    });
                }
            });
        });

        return this.violations.filter(v => v.principle === 'OCP').length === 0;
    })
    .cosmic('stellar_validate_lsp', function(instances) {
        // Testa substituibilidade
        const results = [];

        instances.forEach(instance => {
            try {
                // Testa métodos comuns
                if (typeof instance.stellar_work === 'function') {
                    instance.stellar_work();
                }
                
                results.push({
                    instance: instance.constructor.name,
                    substitutable: true
                });
            } catch (error) {
                this.violations.push({
                    principle: 'LSP',
                    class: instance.constructor.name,
                    issue: `Substitution failed: ${error.message}`,
                    severity: 'high'
                });
                
                results.push({
                    instance: instance.constructor.name,
                    substitutable: false,
                    error: error.message
                });
            }
        });

        return results;
    })
    .cosmic('stellar_validate_isp', function(classInstance, interfaces) {
        const implementedMethods = Object.getOwnPropertyNames(Object.getPrototypeOf(classInstance))
            .filter(name => typeof classInstance[name] === 'function' && name !== 'constructor');

        interfaces.forEach(interfaceObj => {
            const requiredMethods = Object.keys(interfaceObj.definition);
            const unusedMethods = [];

            requiredMethods.forEach(method => {
                if (implementedMethods.includes(method)) {
                    try {
                        // Verifica se método realmente faz algo ou apenas joga exceção
                        const result = classInstance[method]();
                        if (result && result.includes('not supported') || result.includes('cannot')) {
                            unusedMethods.push(method);
                        }
                    } catch (error) {
                        if (error.message.includes('not supported') || error.message.includes('cannot')) {
                            unusedMethods.push(method);
                        }
                    }
                }
            });

            if (unusedMethods.length > 0) {
                this.violations.push({
                    principle: 'ISP',
                    class: classInstance.constructor.name,
                    issue: `Interface too fat: unused methods ${unusedMethods.join(', ')}`,
                    severity: 'medium'
                });
            }
        });

        return this.violations.filter(v => v.principle === 'ISP').length === 0;
    })
    .cosmic('stellar_validate_dip', function(classInstance) {
        const constructor = classInstance.constructor;
        const constructorString = constructor.toString();

        // Detecta new direto no construtor
        const directInstantiations = constructorString.match(/new\s+\w+\s*\(/g);
        
        if (directInstantiations && directInstantiations.length > 0) {
            this.violations.push({
                principle: 'DIP',
                class: constructor.name,
                issue: 'Direct instantiation of concrete classes in constructor',
                severity: 'high',
                details: directInstantiations
            });
            return false;
        }

        return true;
    })
    .cosmic('nova_validate_all', function(classInstance, options = {}) {
        const className = classInstance.constructor.name;
        const results = {
            class: className,
            violations: [],
            passed: []
        };

        // SRP
        if (this.stellar_validate_srp(classInstance, className)) {
            results.passed.push('SRP');
        }

        // DIP
        if (this.stellar_validate_dip(classInstance)) {
            results.passed.push('DIP');
        }

        // ISP (se interfaces fornecidas)
        if (options.interfaces && options.interfaces.length > 0) {
            if (this.stellar_validate_isp(classInstance, options.interfaces)) {
                results.passed.push('ISP');
            }
        }

        results.violations = this.violations.filter(v => v.class === className);
        return results;
    })
    .cosmic('galaxy_generate_report', function() {
        const principlesCount = {
            SRP: this.violations.filter(v => v.principle === 'SRP').length,
            OCP: this.violations.filter(v => v.principle === 'OCP').length,
            LSP: this.violations.filter(v => v.principle === 'LSP').length,
            ISP: this.violations.filter(v => v.principle === 'ISP').length,
            DIP: this.violations.filter(v => v.principle === 'DIP').length
        };

        const severityCount = {
            high: this.violations.filter(v => v.severity === 'high').length,
            medium: this.violations.filter(v => v.severity === 'medium').length,
            low: this.violations.filter(v => v.severity === 'low').length
        };

        return {
            totalViolations: this.violations.length,
            principlesCount,
            severityCount,
            violations: this.violations,
            score: Math.max(0, 100 - (this.violations.length * 10))
        };
    })
    .warp();

module.exports = {
    // Exemplos SRP
    UserValidator,
    UserFormatter,
    EmailNotifier,
    UserLogger,
    GoodUserManager,
    
    // Exemplos OCP
    Rectangle,
    Circle,
    Triangle,
    AreaCalculator,
    
    // Exemplos LSP
    Bird,
    Eagle,
    Penguin,
    Flyable,
    Swimmable,
    
    // Exemplos ISP
    Workable,
    Eatable,
    Sleepable,
    Programmable,
    Designable,
    Manageable,
    Developer,
    Designer,
    Robot,
    
    // Exemplos DIP
    DatabaseInterface,
    MongoDatabase,
    RedisDatabase,
    GoodUserService,
    
    // Container DI
    CosmicContainer,
    
    // Validator
    SolidValidator
};