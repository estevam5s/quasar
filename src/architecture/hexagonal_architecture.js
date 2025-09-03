/**
 * Hexagonal Architecture (Ports and Adapters) for Quasar Language
 * Implementação de Arquitetura Hexagonal com nomenclatura cósmica
 */

const { galaxy, cosmic_interface } = require('../oop/quasar_classes');
const { QuasarException, CosmicValidator, nova } = require('../exceptions/quasar_exceptions');
const QuasarString = require('../types/quasar_string');
const QuasarList = require('../types/quasar_list');
const QuasarDictionary = require('../types/quasar_dictionary');

// ========== CORE DOMAIN (HEXAGON CENTER) ==========

/**
 * Core Domain Entity - User
 */
const CosmicUser = galaxy('CosmicUser')
    .stellar(function(id, email, name) {
        this.id = id;
        this.email = email;
        this.name = name;
        this.active = true;
        this.createdAt = new Date();
    })
    .cosmic('stellar_deactivate', function() {
        this.active = false;
        this.deactivatedAt = new Date();
    })
    .cosmic('cosmic_activate', function() {
        this.active = true;
        this.activatedAt = new Date();
    })
    .cosmic('galaxy_change_email', function(newEmail) {
        this.email = newEmail;
        this.updatedAt = new Date();
    })
    .cosmic('void_is_active', function() {
        return this.active;
    })
    .warp();

/**
 * Core Domain Service
 */
const UserDomainService = galaxy('UserDomainService')
    .stellar(function(userRepository, emailService) {
        this.userRepository = userRepository;
        this.emailService = emailService;
    })
    .cosmic('stellar_create_user', async function(userData) {
        CosmicValidator.void_require_not_null(userData.email, 'Email is required');
        CosmicValidator.void_require_not_null(userData.name, 'Name is required');
        
        // Verifica se email já existe
        const existingUser = await this.userRepository.stellar_find_by_email(userData.email);
        if (existingUser) {
            throw new QuasarException('User with this email already exists');
        }
        
        // Cria usuário
        const user = new CosmicUser(
            this.galaxy_generate_id(),
            userData.email,
            userData.name
        );
        
        // Salva no repositório
        await this.userRepository.stellar_save(user);
        
        // Envia email de boas-vindas
        await this.emailService.stellar_send_welcome_email(user);
        
        return user;
    })
    .cosmic('cosmic_deactivate_user', async function(userId) {
        const user = await this.userRepository.stellar_find_by_id(userId);
        if (!user) {
            throw new QuasarException('User not found');
        }
        
        user.stellar_deactivate();
        await this.userRepository.stellar_save(user);
        
        return user;
    })
    .cosmic('galaxy_generate_id', function() {
        return Date.now().toString() + Math.random().toString(36).substr(2);
    })
    .warp();

// ========== PRIMARY PORTS (DRIVER PORTS) ==========

/**
 * User Management Use Case Port
 */
const UserManagementPort = cosmic_interface('UserManagementPort', {
    stellar_create_user: 'function',
    cosmic_get_user: 'function',
    galaxy_update_user: 'function',
    void_delete_user: 'function',
    pulsar_list_users: 'function'
});

/**
 * Notification Port
 */
const NotificationPort = cosmic_interface('NotificationPort', {
    stellar_send_notification: 'function',
    cosmic_send_bulk_notification: 'function'
});

// ========== SECONDARY PORTS (DRIVEN PORTS) ==========

/**
 * User Repository Port
 */
const UserRepositoryPort = cosmic_interface('UserRepositoryPort', {
    stellar_save: 'function',
    stellar_find_by_id: 'function',
    stellar_find_by_email: 'function',
    stellar_find_all: 'function',
    stellar_delete: 'function'
});

/**
 * Email Service Port
 */
const EmailServicePort = cosmic_interface('EmailServicePort', {
    stellar_send_welcome_email: 'function',
    cosmic_send_notification_email: 'function',
    galaxy_send_bulk_email: 'function'
});

/**
 * Storage Port
 */
const StoragePort = cosmic_interface('StoragePort', {
    stellar_store: 'function',
    cosmic_retrieve: 'function',
    galaxy_delete: 'function',
    void_exists: 'function'
});

// ========== APPLICATION LAYER (USE CASES) ==========

/**
 * User Management Application Service (Primary Adapter)
 */
const UserManagementService = galaxy('UserManagementService')
    .stellar(function(domainService) {
        this.domainService = domainService;
    })
    .cosmic('stellar_create_user', async function(userRequest) {
        try {
            CosmicValidator.void_require_not_null(userRequest, 'User request is required');
            
            const user = await this.domainService.stellar_create_user(userRequest);
            
            return {
                success: true,
                data: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    active: user.active,
                    createdAt: user.createdAt
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    })
    .cosmic('cosmic_get_user', async function(userId) {
        try {
            const user = await this.domainService.userRepository.stellar_find_by_id(userId);
            
            if (!user) {
                return {
                    success: false,
                    error: 'User not found'
                };
            }
            
            return {
                success: true,
                data: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    active: user.active,
                    createdAt: user.createdAt
                }
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    })
    .cosmic('galaxy_update_user', async function(userId, updates) {
        try {
            const user = await this.domainService.userRepository.stellar_find_by_id(userId);
            
            if (!user) {
                return {
                    success: false,
                    error: 'User not found'
                };
            }
            
            if (updates.email) {
                user.galaxy_change_email(updates.email);
            }
            
            if (updates.name) {
                user.name = updates.name;
            }
            
            await this.domainService.userRepository.stellar_save(user);
            
            return {
                success: true,
                data: user
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    })
    .cosmic('void_delete_user', async function(userId) {
        try {
            const user = await this.domainService.cosmic_deactivate_user(userId);
            
            return {
                success: true,
                data: user
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    })
    .cosmic('pulsar_list_users', async function(filters = {}) {
        try {
            const users = await this.domainService.userRepository.stellar_find_all();
            
            let filteredUsers = new QuasarList(users);
            
            if (filters.active !== undefined) {
                filteredUsers = filteredUsers.eclipse_filter(user => user.active === filters.active);
            }
            
            if (filters.email) {
                filteredUsers = filteredUsers.eclipse_filter(user => 
                    user.email.includes(filters.email)
                );
            }
            
            return {
                success: true,
                data: filteredUsers.to_array(),
                count: filteredUsers.stellar_size()
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    })
    .aurora(UserManagementPort.definition)
    .warp();

// ========== SECONDARY ADAPTERS (INFRASTRUCTURE) ==========

/**
 * In-Memory User Repository (Secondary Adapter)
 */
const InMemoryUserRepository = galaxy('InMemoryUserRepository')
    .stellar(function() {
        this.users = new QuasarDictionary();
    })
    .cosmic('stellar_save', async function(user) {
        this.users.meteor_set(user.id, user);
        return user;
    })
    .cosmic('stellar_find_by_id', async function(id) {
        return this.users.pulsar_get(id, null);
    })
    .cosmic('stellar_find_by_email', async function(email) {
        const users = this.users.cosmic_values();
        return users.pulsar_find(user => user.email === email) || null;
    })
    .cosmic('stellar_find_all', async function() {
        return this.users.cosmic_values().to_array();
    })
    .cosmic('stellar_delete', async function(id) {
        return this.users.void_remove(id);
    })
    .aurora(UserRepositoryPort.definition)
    .warp();

/**
 * Database User Repository (Secondary Adapter)
 */
const DatabaseUserRepository = galaxy('DatabaseUserRepository')
    .stellar(function(database) {
        this.database = database;
    })
    .cosmic('stellar_save', async function(user) {
        const query = user.id ? 'UPDATE users SET email = ?, name = ?, active = ? WHERE id = ?' :
                               'INSERT INTO users (email, name, active) VALUES (?, ?, ?)';
        
        const params = user.id ? [user.email, user.name, user.active, user.id] :
                                [user.email, user.name, user.active];
        
        const result = await this.database.execute(query, params);
        
        if (!user.id) {
            user.id = result.insertId;
        }
        
        return user;
    })
    .cosmic('stellar_find_by_id', async function(id) {
        const result = await this.database.execute('SELECT * FROM users WHERE id = ?', [id]);
        return result.rows.length > 0 ? this.void_map_to_user(result.rows[0]) : null;
    })
    .cosmic('stellar_find_by_email', async function(email) {
        const result = await this.database.execute('SELECT * FROM users WHERE email = ?', [email]);
        return result.rows.length > 0 ? this.void_map_to_user(result.rows[0]) : null;
    })
    .cosmic('stellar_find_all', async function() {
        const result = await this.database.execute('SELECT * FROM users');
        return result.rows.map(row => this.void_map_to_user(row));
    })
    .cosmic('stellar_delete', async function(id) {
        await this.database.execute('DELETE FROM users WHERE id = ?', [id]);
        return true;
    })
    .void('void_map_to_user', function(row) {
        const user = new CosmicUser(row.id, row.email, row.name);
        user.active = row.active;
        user.createdAt = row.created_at;
        if (row.updated_at) user.updatedAt = row.updated_at;
        if (row.deactivated_at) user.deactivatedAt = row.deactivated_at;
        return user;
    })
    .aurora(UserRepositoryPort.definition)
    .warp();

/**
 * SMTP Email Service (Secondary Adapter)
 */
const SMTPEmailService = galaxy('SMTPEmailService')
    .stellar(function(config) {
        this.config = config;
    })
    .cosmic('stellar_send_welcome_email', async function(user) {
        const emailData = {
            to: user.email,
            subject: 'Welcome to Quasar Universe!',
            body: `Hello ${user.name},\n\nWelcome to our cosmic platform!\n\nBest regards,\nQuasar Team`
        };
        
        return await this.galaxy_send_email(emailData);
    })
    .cosmic('cosmic_send_notification_email', async function(user, notification) {
        const emailData = {
            to: user.email,
            subject: notification.subject,
            body: notification.body
        };
        
        return await this.galaxy_send_email(emailData);
    })
    .cosmic('galaxy_send_bulk_email', async function(users, emailData) {
        const promises = users.map(user => {
            const personalizedEmail = {
                ...emailData,
                to: user.email,
                body: emailData.body.replace('{name}', user.name)
            };
            return this.galaxy_send_email(personalizedEmail);
        });
        
        return await Promise.all(promises);
    })
    .cosmic('galaxy_send_email', async function(emailData) {
        // Simulação de envio de email
        console.log(`📧 Sending email to ${emailData.to}: ${emailData.subject}`);
        
        // Simula delay de rede
        await new Promise(resolve => setTimeout(resolve, 100));
        
        return {
            success: true,
            messageId: this.pulsar_generate_message_id(),
            timestamp: new Date()
        };
    })
    .pulsar('pulsar_generate_message_id', function() {
        return 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    })
    .aurora(EmailServicePort.definition)
    .warp();

/**
 * Console Email Service (Secondary Adapter for Testing)
 */
const ConsoleEmailService = galaxy('ConsoleEmailService')
    .cosmic('stellar_send_welcome_email', async function(user) {
        console.log(`🌟 Welcome Email sent to ${user.name} (${user.email})`);
        return { success: true, messageId: 'console_' + Date.now() };
    })
    .cosmic('cosmic_send_notification_email', async function(user, notification) {
        console.log(`📮 Notification sent to ${user.name}: ${notification.subject}`);
        return { success: true, messageId: 'console_' + Date.now() };
    })
    .cosmic('galaxy_send_bulk_email', async function(users, emailData) {
        console.log(`📨 Bulk email sent to ${users.length} users: ${emailData.subject}`);
        return users.map(() => ({ success: true, messageId: 'console_' + Date.now() }));
    })
    .aurora(EmailServicePort.definition)
    .warp();

// ========== PRIMARY ADAPTERS (PRESENTATION LAYER) ==========

/**
 * REST API Controller (Primary Adapter)
 */
const UserRestController = galaxy('UserRestController')
    .stellar(function(userManagementService) {
        this.userManagementService = userManagementService;
    })
    .cosmic('stellar_create_user', async function(request, response) {
        try {
            const { email, name } = request.body;
            
            const result = await this.userManagementService.stellar_create_user({
                email,
                name
            });
            
            if (result.success) {
                response.status(201).json({
                    success: true,
                    data: result.data
                });
            } else {
                response.status(400).json({
                    success: false,
                    error: result.error
                });
            }
        } catch (error) {
            response.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    })
    .cosmic('cosmic_get_user', async function(request, response) {
        try {
            const { id } = request.params;
            
            const result = await this.userManagementService.cosmic_get_user(id);
            
            if (result.success) {
                response.status(200).json({
                    success: true,
                    data: result.data
                });
            } else {
                response.status(404).json({
                    success: false,
                    error: result.error
                });
            }
        } catch (error) {
            response.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    })
    .cosmic('galaxy_list_users', async function(request, response) {
        try {
            const filters = request.query;
            
            const result = await this.userManagementService.pulsar_list_users(filters);
            
            response.status(200).json({
                success: true,
                data: result.data,
                count: result.count
            });
        } catch (error) {
            response.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    })
    .warp();

/**
 * CLI Controller (Primary Adapter)
 */
const UserCLIController = galaxy('UserCLIController')
    .stellar(function(userManagementService) {
        this.userManagementService = userManagementService;
    })
    .cosmic('stellar_create_user', async function(args) {
        const [email, name] = args;
        
        if (!email || !name) {
            console.log('❌ Usage: create-user <email> <name>');
            return;
        }
        
        const result = await this.userManagementService.stellar_create_user({
            email,
            name
        });
        
        if (result.success) {
            console.log('✅ User created successfully:');
            console.log(`   ID: ${result.data.id}`);
            console.log(`   Email: ${result.data.email}`);
            console.log(`   Name: ${result.data.name}`);
        } else {
            console.log(`❌ Error creating user: ${result.error}`);
        }
    })
    .cosmic('cosmic_list_users', async function(args) {
        const result = await this.userManagementService.pulsar_list_users();
        
        if (result.success) {
            console.log(`📋 Found ${result.count} users:`);
            result.data.forEach(user => {
                const status = user.active ? '🟢' : '🔴';
                console.log(`   ${status} ${user.name} (${user.email}) - ID: ${user.id}`);
            });
        } else {
            console.log(`❌ Error listing users: ${result.error}`);
        }
    })
    .warp();

// ========== HEXAGONAL ARCHITECTURE CONFIGURATOR ==========

/**
 * Dependency Injection Container para Arquitetura Hexagonal
 */
const HexagonalContainer = galaxy('HexagonalContainer')
    .stellar(function() {
        this.primaryPorts = new QuasarDictionary();
        this.secondaryPorts = new QuasarDictionary();
        this.primaryAdapters = new QuasarDictionary();
        this.secondaryAdapters = new QuasarDictionary();
        this.domainServices = new QuasarDictionary();
    })
    
    // ========== REGISTRATION METHODS ==========
    .cosmic('stellar_register_domain_service', function(name, serviceClass, dependencies = []) {
        this.domainServices.meteor_set(name, {
            serviceClass,
            dependencies,
            instance: null
        });
        return this;
    })
    .cosmic('cosmic_register_primary_port', function(name, portInterface) {
        this.primaryPorts.meteor_set(name, portInterface);
        return this;
    })
    .cosmic('galaxy_register_secondary_port', function(name, portInterface) {
        this.secondaryPorts.meteor_set(name, portInterface);
        return this;
    })
    .cosmic('void_register_primary_adapter', function(name, adapterClass, dependencies = []) {
        this.primaryAdapters.meteor_set(name, {
            adapterClass,
            dependencies,
            instance: null
        });
        return this;
    })
    .cosmic('pulsar_register_secondary_adapter', function(name, adapterClass, dependencies = []) {
        this.secondaryAdapters.meteor_set(name, {
            adapterClass,
            dependencies,
            instance: null
        });
        return this;
    })
    
    // ========== RESOLUTION METHODS ==========
    .cosmic('stellar_get_domain_service', function(name) {
        const config = this.domainServices.pulsar_get(name);
        if (!config) {
            throw new QuasarException(`Domain service ${name} not registered`);
        }
        
        if (!config.instance) {
            const dependencies = config.dependencies.map(dep => this.galaxy_resolve_dependency(dep));
            config.instance = new config.serviceClass(...dependencies);
        }
        
        return config.instance;
    })
    .cosmic('cosmic_get_primary_adapter', function(name) {
        const config = this.primaryAdapters.pulsar_get(name);
        if (!config) {
            throw new QuasarException(`Primary adapter ${name} not registered`);
        }
        
        if (!config.instance) {
            const dependencies = config.dependencies.map(dep => this.galaxy_resolve_dependency(dep));
            config.instance = new config.adapterClass(...dependencies);
        }
        
        return config.instance;
    })
    .cosmic('galaxy_get_secondary_adapter', function(name) {
        const config = this.secondaryAdapters.pulsar_get(name);
        if (!config) {
            throw new QuasarException(`Secondary adapter ${name} not registered`);
        }
        
        if (!config.instance) {
            const dependencies = config.dependencies.map(dep => this.galaxy_resolve_dependency(dep));
            config.instance = new config.adapterClass(...dependencies);
        }
        
        return config.instance;
    })
    .cosmic('galaxy_resolve_dependency', function(dependency) {
        // Tenta resolver como domain service
        if (this.domainServices.black_hole_has(dependency)) {
            return this.stellar_get_domain_service(dependency);
        }
        
        // Tenta resolver como secondary adapter
        if (this.secondaryAdapters.black_hole_has(dependency)) {
            return this.galaxy_get_secondary_adapter(dependency);
        }
        
        throw new QuasarException(`Cannot resolve dependency: ${dependency}`);
    })
    
    // ========== WIRING METHODS ==========
    .cosmic('nova_wire_application', function(config = {}) {
        // Configura adaptadores secundários (infrastructure)
        if (config.database === 'memory') {
            this.pulsar_register_secondary_adapter('userRepository', InMemoryUserRepository);
        } else {
            this.pulsar_register_secondary_adapter('userRepository', DatabaseUserRepository, ['database']);
        }
        
        if (config.email === 'console') {
            this.pulsar_register_secondary_adapter('emailService', ConsoleEmailService);
        } else {
            this.pulsar_register_secondary_adapter('emailService', SMTPEmailService, ['emailConfig']);
        }
        
        // Configura serviços de domínio
        this.stellar_register_domain_service('userDomainService', UserDomainService, [
            'userRepository',
            'emailService'
        ]);
        
        // Configura adaptadores primários (application)
        this.void_register_primary_adapter('userManagementService', UserManagementService, [
            'userDomainService'
        ]);
        
        return this;
    })
    .cosmic('pulsar_get_application', function() {
        return {
            userManagementService: this.cosmic_get_primary_adapter('userManagementService'),
            userRestController: new UserRestController(this.cosmic_get_primary_adapter('userManagementService')),
            userCLIController: new UserCLIController(this.cosmic_get_primary_adapter('userManagementService'))
        };
    })
    
    // ========== VALIDATION METHODS ==========
    .cosmic('void_validate_architecture', function() {
        const violations = new QuasarList();
        
        // Valida se ports têm adapters correspondentes
        this.primaryPorts.plasma_for_each((portName, portInterface) => {
            const hasAdapter = this.primaryAdapters.stellar_keys().energy_some(adapterName => {
                const adapter = this.cosmic_get_primary_adapter(adapterName.toString());
                try {
                    portInterface.stellar_validate(adapter);
                    return true;
                } catch (error) {
                    return false;
                }
            });
            
            if (!hasAdapter) {
                violations.meteor_push(`Primary port ${portName} has no valid adapter`);
            }
        });
        
        this.secondaryPorts.plasma_for_each((portName, portInterface) => {
            const hasAdapter = this.secondaryAdapters.stellar_keys().energy_some(adapterName => {
                const adapter = this.galaxy_get_secondary_adapter(adapterName.toString());
                try {
                    portInterface.stellar_validate(adapter);
                    return true;
                } catch (error) {
                    return false;
                }
            });
            
            if (!hasAdapter) {
                violations.meteor_push(`Secondary port ${portName} has no valid adapter`);
            }
        });
        
        return {
            valid: violations.stellar_size() === 0,
            violations: violations.to_array()
        };
    })
    .warp();

// ========== HEXAGONAL ARCHITECTURE FACTORY ==========

/**
 * Factory para criar aplicação hexagonal configurada
 */
const HexagonalApplicationFactory = galaxy('HexagonalApplicationFactory')
    .pulsar('stellar_create_application', function(config = {}) {
        const container = new HexagonalContainer();
        
        // Registra ports
        container
            .cosmic_register_primary_port('userManagementPort', UserManagementPort)
            .galaxy_register_secondary_port('userRepositoryPort', UserRepositoryPort)
            .galaxy_register_secondary_port('emailServicePort', EmailServicePort);
        
        // Wire application
        container.nova_wire_application(config);
        
        // Valida arquitetura
        const validation = container.void_validate_architecture();
        if (!validation.valid) {
            console.warn('⚠️  Architecture validation warnings:');
            validation.violations.forEach(violation => {
                console.warn(`   - ${violation}`);
            });
        }
        
        return container.pulsar_get_application();
    })
    .pulsar('cosmic_create_test_application', function() {
        return this.stellar_create_application({
            database: 'memory',
            email: 'console'
        });
    })
    .warp();

module.exports = {
    // Domain
    CosmicUser,
    UserDomainService,
    
    // Ports
    UserManagementPort,
    NotificationPort,
    UserRepositoryPort,
    EmailServicePort,
    StoragePort,
    
    // Application Services
    UserManagementService,
    
    // Secondary Adapters
    InMemoryUserRepository,
    DatabaseUserRepository,
    SMTPEmailService,
    ConsoleEmailService,
    
    // Primary Adapters
    UserRestController,
    UserCLIController,
    
    // Infrastructure
    HexagonalContainer,
    HexagonalApplicationFactory
};