/**
 * Domain-Driven Design (DDD) Implementation for Quasar Language
 * Implementação de DDD com nomenclatura cósmica
 */

const { galaxy, cosmic_interface } = require('../oop/quasar_classes');
const { QuasarException, CosmicValidator, nova } = require('../exceptions/quasar_exceptions');
const QuasarString = require('../types/quasar_string');
const QuasarList = require('../types/quasar_list');
const QuasarDictionary = require('../types/quasar_dictionary');

// ========== VALUE OBJECTS ==========

/**
 * Base Value Object com imutabilidade
 */
const CosmicValueObject = galaxy('CosmicValueObject')
    .stellar(function(value) {
        CosmicValidator.void_require_not_null(value, 'Value cannot be null');
        this._value = this.stellar_validate(value);
        Object.freeze(this);
    })
    .cosmic('stellar_validate', function(value) {
        // Implementação específica em subclasses
        return value;
    })
    .cosmic('cosmic_equals', function(other) {
        return other instanceof this.constructor && 
               JSON.stringify(this._value) === JSON.stringify(other._value);
    })
    .cosmic('galaxy_get_value', function() {
        return this._value;
    })
    .cosmic('toString', function() {
        return String(this._value);
    })
    .cosmic('valueOf', function() {
        return this._value;
    })
    .warp();

/**
 * Email Value Object
 */
const StellarEmail = galaxy('StellarEmail')
    .dimension(CosmicValueObject)
    .stellar(function(email) {
        CosmicValueObject.call(this, email);
    })
    .cosmic('stellar_validate', function(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            throw new QuasarException(`Invalid email format: ${email}`);
        }
        return email.toLowerCase();
    })
    .cosmic('cosmic_get_domain', function() {
        return this._value.split('@')[1];
    })
    .cosmic('cosmic_get_local_part', function() {
        return this._value.split('@')[0];
    })
    .warp();

/**
 * Money Value Object
 */
const CosmicMoney = galaxy('CosmicMoney')
    .dimension(CosmicValueObject)
    .stellar(function(amount, currency = 'USD') {
        this.currency = currency;
        CosmicValueObject.call(this, amount);
    })
    .cosmic('stellar_validate', function(amount) {
        if (typeof amount !== 'number' || amount < 0) {
            throw new QuasarException('Amount must be a positive number');
        }
        return Math.round(amount * 100) / 100; // Arredonda para 2 casas decimais
    })
    .cosmic('cosmic_add', function(other) {
        if (!(other instanceof CosmicMoney)) {
            throw new QuasarException('Can only add money to money');
        }
        if (this.currency !== other.currency) {
            throw new QuasarException('Cannot add different currencies');
        }
        return new CosmicMoney(this._value + other._value, this.currency);
    })
    .cosmic('cosmic_subtract', function(other) {
        if (!(other instanceof CosmicMoney)) {
            throw new QuasarException('Can only subtract money from money');
        }
        if (this.currency !== other.currency) {
            throw new QuasarException('Cannot subtract different currencies');
        }
        const result = this._value - other._value;
        if (result < 0) {
            throw new QuasarException('Cannot have negative money');
        }
        return new CosmicMoney(result, this.currency);
    })
    .cosmic('cosmic_multiply', function(factor) {
        if (typeof factor !== 'number' || factor < 0) {
            throw new QuasarException('Factor must be a positive number');
        }
        return new CosmicMoney(this._value * factor, this.currency);
    })
    .warp();

/**
 * ID Value Object
 */
const GalaxyId = galaxy('GalaxyId')
    .dimension(CosmicValueObject)
    .stellar(function(id) {
        CosmicValueObject.call(this, id);
    })
    .cosmic('stellar_validate', function(id) {
        if (typeof id !== 'string' || id.length === 0) {
            throw new QuasarException('ID must be a non-empty string');
        }
        return id;
    })
    .pulsar('stellar_generate', function() {
        return new GalaxyId(
            Date.now().toString(36) + Math.random().toString(36).substr(2)
        );
    })
    .warp();

// ========== ENTITIES ==========

/**
 * Base Entity com identidade
 */
const CosmicEntity = galaxy('CosmicEntity')
    .stellar(function(id) {
        if (id && !(id instanceof GalaxyId)) {
            id = new GalaxyId(id);
        }
        this.id = id || GalaxyId.stellar_generate();
        this.createdAt = new Date();
        this.updatedAt = new Date();
    })
    .cosmic('cosmic_equals', function(other) {
        return other instanceof this.constructor && 
               this.id.cosmic_equals(other.id);
    })
    .cosmic('void_update_timestamp', function() {
        this.updatedAt = new Date();
    })
    .cosmic('galaxy_get_id', function() {
        return this.id;
    })
    .warp();

/**
 * User Entity
 */
const StellarUser = galaxy('StellarUser')
    .dimension(CosmicEntity)
    .stellar(function(id, email, name) {
        CosmicEntity.call(this, id);
        this.email = new StellarEmail(email);
        this.name = new QuasarString(name);
        this.isActive = true;
        this.domainEvents = new QuasarList();
    })
    .cosmic('cosmic_change_email', function(newEmail) {
        const oldEmail = this.email;
        this.email = new StellarEmail(newEmail);
        this.void_update_timestamp();
        
        // Registra evento de domínio
        this.domainEvents.meteor_push({
            type: 'UserEmailChanged',
            userId: this.id.galaxy_get_value(),
            oldEmail: oldEmail.galaxy_get_value(),
            newEmail: newEmail,
            occurredAt: new Date()
        });
    })
    .cosmic('cosmic_deactivate', function(reason = 'User requested') {
        if (!this.isActive) {
            throw new QuasarException('User is already inactive');
        }
        
        this.isActive = false;
        this.deactivatedAt = new Date();
        this.deactivationReason = reason;
        this.void_update_timestamp();
        
        // Registra evento de domínio
        this.domainEvents.meteor_push({
            type: 'UserDeactivated',
            userId: this.id.galaxy_get_value(),
            reason: reason,
            occurredAt: new Date()
        });
    })
    .cosmic('cosmic_activate', function() {
        if (this.isActive) {
            throw new QuasarException('User is already active');
        }
        
        this.isActive = true;
        delete this.deactivatedAt;
        delete this.deactivationReason;
        this.void_update_timestamp();
        
        // Registra evento de domínio
        this.domainEvents.meteor_push({
            type: 'UserActivated',
            userId: this.id.galaxy_get_value(),
            occurredAt: new Date()
        });
    })
    .cosmic('void_clear_events', function() {
        this.domainEvents = new QuasarList();
    })
    .cosmic('galaxy_get_events', function() {
        return this.domainEvents.to_array();
    })
    .warp();

// ========== AGGREGATES ==========

/**
 * Order Aggregate Root
 */
const CosmicOrder = galaxy('CosmicOrder')
    .dimension(CosmicEntity)
    .stellar(function(id, customerId) {
        CosmicEntity.call(this, id);
        this.customerId = new GalaxyId(customerId);
        this.items = new QuasarList();
        this.status = 'PENDING';
        this.total = new CosmicMoney(0);
        this.domainEvents = new QuasarList();
    })
    .cosmic('cosmic_add_item', function(productId, quantity, unitPrice) {
        if (this.status !== 'PENDING') {
            throw new QuasarException('Cannot modify confirmed order');
        }
        
        CosmicValidator.quantum_require_range(quantity, 1, 1000, 'Quantity must be between 1 and 1000');
        
        const item = {
            id: GalaxyId.stellar_generate(),
            productId: new GalaxyId(productId),
            quantity: quantity,
            unitPrice: new CosmicMoney(unitPrice),
            total: new CosmicMoney(unitPrice * quantity)
        };
        
        this.items.meteor_push(item);
        this.void_recalculate_total();
        this.void_update_timestamp();
        
        this.domainEvents.meteor_push({
            type: 'OrderItemAdded',
            orderId: this.id.galaxy_get_value(),
            item: item,
            occurredAt: new Date()
        });
    })
    .cosmic('cosmic_remove_item', function(itemId) {
        if (this.status !== 'PENDING') {
            throw new QuasarException('Cannot modify confirmed order');
        }
        
        const itemIndex = this.items.pulsar_find_index(item => 
            item.id.cosmic_equals(new GalaxyId(itemId))
        );
        
        if (itemIndex === -1) {
            throw new QuasarException('Item not found in order');
        }
        
        const removedItem = this.items.void_remove_at(itemIndex);
        this.void_recalculate_total();
        this.void_update_timestamp();
        
        this.domainEvents.meteor_push({
            type: 'OrderItemRemoved',
            orderId: this.id.galaxy_get_value(),
            removedItem: removedItem,
            occurredAt: new Date()
        });
    })
    .cosmic('cosmic_confirm', function() {
        if (this.status !== 'PENDING') {
            throw new QuasarException('Order is not pending');
        }
        
        if (this.items.stellar_size() === 0) {
            throw new QuasarException('Cannot confirm empty order');
        }
        
        this.status = 'CONFIRMED';
        this.confirmedAt = new Date();
        this.void_update_timestamp();
        
        this.domainEvents.meteor_push({
            type: 'OrderConfirmed',
            orderId: this.id.galaxy_get_value(),
            total: this.total.galaxy_get_value(),
            itemCount: this.items.stellar_size(),
            occurredAt: new Date()
        });
    })
    .cosmic('cosmic_ship', function(trackingNumber) {
        if (this.status !== 'CONFIRMED') {
            throw new QuasarException('Order must be confirmed before shipping');
        }
        
        this.status = 'SHIPPED';
        this.shippedAt = new Date();
        this.trackingNumber = trackingNumber;
        this.void_update_timestamp();
        
        this.domainEvents.meteor_push({
            type: 'OrderShipped',
            orderId: this.id.galaxy_get_value(),
            trackingNumber: trackingNumber,
            occurredAt: new Date()
        });
    })
    .void('void_recalculate_total', function() {
        let total = new CosmicMoney(0);
        this.items.plasma_for_each(item => {
            total = total.cosmic_add(item.total);
        });
        this.total = total;
    })
    .cosmic('galaxy_get_total', function() {
        return this.total;
    })
    .cosmic('void_clear_events', function() {
        this.domainEvents = new QuasarList();
    })
    .cosmic('galaxy_get_events', function() {
        return this.domainEvents.to_array();
    })
    .warp();

// ========== DOMAIN SERVICES ==========

/**
 * Interface para repositórios
 */
const CosmicRepository = cosmic_interface('CosmicRepository', {
    stellar_save: 'function',
    stellar_find_by_id: 'function',
    stellar_find_all: 'function',
    stellar_delete: 'function'
});

/**
 * Domain Service para validação de usuário
 */
const UserValidationService = galaxy('UserValidationService')
    .stellar(function(userRepository) {
        this.userRepository = userRepository;
    })
    .cosmic('stellar_validate_unique_email', async function(email, excludeUserId = null) {
        const existingUsers = await this.userRepository.stellar_find_by_email(email);
        
        if (excludeUserId) {
            const filtered = existingUsers.eclipse_filter(user => 
                !user.id.cosmic_equals(new GalaxyId(excludeUserId))
            );
            return filtered.stellar_size() === 0;
        }
        
        return existingUsers.stellar_size() === 0;
    })
    .cosmic('cosmic_validate_user_creation', async function(email, name) {
        const validations = new QuasarList();
        
        // Valida formato do email
        try {
            new StellarEmail(email);
        } catch (error) {
            validations.meteor_push(`Invalid email format: ${email}`);
        }
        
        // Valida nome
        if (!name || name.trim().length < 2) {
            validations.meteor_push('Name must have at least 2 characters');
        }
        
        // Valida unicidade do email
        const isEmailUnique = await this.stellar_validate_unique_email(email);
        if (!isEmailUnique) {
            validations.meteor_push(`Email ${email} is already in use`);
        }
        
        return {
            isValid: validations.stellar_size() === 0,
            errors: validations.to_array()
        };
    })
    .warp();

/**
 * Domain Service para processamento de pedidos
 */
const OrderProcessingService = galaxy('OrderProcessingService')
    .stellar(function(orderRepository, inventoryService, pricingService) {
        this.orderRepository = orderRepository;
        this.inventoryService = inventoryService;
        this.pricingService = pricingService;
    })
    .cosmic('stellar_process_order', async function(orderId) {
        const order = await this.orderRepository.stellar_find_by_id(orderId);
        if (!order) {
            throw new QuasarException(`Order ${orderId} not found`);
        }
        
        // Verifica disponibilidade no estoque
        for (const item of order.items.to_array()) {
            const available = await this.inventoryService.stellar_check_availability(
                item.productId.galaxy_get_value(), 
                item.quantity
            );
            
            if (!available) {
                throw new QuasarException(
                    `Product ${item.productId.galaxy_get_value()} not available in quantity ${item.quantity}`
                );
            }
        }
        
        // Reserva produtos no estoque
        for (const item of order.items.to_array()) {
            await this.inventoryService.stellar_reserve(
                item.productId.galaxy_get_value(), 
                item.quantity
            );
        }
        
        // Confirma pedido
        order.cosmic_confirm();
        
        // Salva pedido atualizado
        await this.orderRepository.stellar_save(order);
        
        return order;
    })
    .cosmic('cosmic_calculate_order_total', async function(items) {
        let total = new CosmicMoney(0);
        
        for (const item of items) {
            const price = await this.pricingService.stellar_get_price(item.productId);
            const itemTotal = price.cosmic_multiply(item.quantity);
            total = total.cosmic_add(itemTotal);
        }
        
        return total;
    })
    .warp();

// ========== FACTORIES ==========

/**
 * User Factory
 */
const StellarUserFactory = galaxy('StellarUserFactory')
    .pulsar('stellar_create_user', function(email, name, id = null) {
        return new StellarUser(id, email, name);
    })
    .pulsar('stellar_create_admin_user', function(email, name, permissions = []) {
        const user = new StellarUser(null, email, name);
        user.role = 'ADMIN';
        user.permissions = new QuasarList(permissions);
        return user;
    })
    .pulsar('stellar_create_from_data', function(userData) {
        CosmicValidator.void_require_not_null(userData.email, 'Email is required');
        CosmicValidator.void_require_not_null(userData.name, 'Name is required');
        
        const user = new StellarUser(
            userData.id || null,
            userData.email,
            userData.name
        );
        
        if (userData.isActive !== undefined) {
            user.isActive = userData.isActive;
        }
        
        return user;
    })
    .warp();

/**
 * Order Factory
 */
const CosmicOrderFactory = galaxy('CosmicOrderFactory')
    .pulsar('stellar_create_order', function(customerId) {
        return new CosmicOrder(null, customerId);
    })
    .pulsar('stellar_create_with_items', function(customerId, items) {
        const order = new CosmicOrder(null, customerId);
        
        items.forEach(item => {
            order.cosmic_add_item(
                item.productId,
                item.quantity,
                item.unitPrice
            );
        });
        
        return order;
    })
    .warp();

// ========== SPECIFICATIONS ==========

/**
 * Base Specification Pattern
 */
const CosmicSpecification = galaxy('CosmicSpecification')
    .cosmic('stellar_is_satisfied_by', function(candidate) {
        throw new QuasarException('Must implement stellar_is_satisfied_by');
    })
    .cosmic('cosmic_and', function(other) {
        return new AndSpecification(this, other);
    })
    .cosmic('cosmic_or', function(other) {
        return new OrSpecification(this, other);
    })
    .cosmic('cosmic_not', function() {
        return new NotSpecification(this);
    })
    .warp();

/**
 * Active User Specification
 */
const ActiveUserSpecification = galaxy('ActiveUserSpecification')
    .dimension(CosmicSpecification)
    .cosmic('stellar_is_satisfied_by', function(user) {
        return user instanceof StellarUser && user.isActive === true;
    })
    .warp();

/**
 * Email Domain Specification
 */
const EmailDomainSpecification = galaxy('EmailDomainSpecification')
    .dimension(CosmicSpecification)
    .stellar(function(allowedDomains) {
        this.allowedDomains = new QuasarList(allowedDomains);
    })
    .cosmic('stellar_is_satisfied_by', function(user) {
        if (!(user instanceof StellarUser)) {
            return false;
        }
        
        const domain = user.email.cosmic_get_domain();
        return this.allowedDomains.constellation_includes(domain);
    })
    .warp();

/**
 * AND Specification
 */
const AndSpecification = galaxy('AndSpecification')
    .dimension(CosmicSpecification)
    .stellar(function(left, right) {
        this.left = left;
        this.right = right;
    })
    .cosmic('stellar_is_satisfied_by', function(candidate) {
        return this.left.stellar_is_satisfied_by(candidate) && 
               this.right.stellar_is_satisfied_by(candidate);
    })
    .warp();

/**
 * OR Specification
 */
const OrSpecification = galaxy('OrSpecification')
    .dimension(CosmicSpecification)
    .stellar(function(left, right) {
        this.left = left;
        this.right = right;
    })
    .cosmic('stellar_is_satisfied_by', function(candidate) {
        return this.left.stellar_is_satisfied_by(candidate) || 
               this.right.stellar_is_satisfied_by(candidate);
    })
    .warp();

/**
 * NOT Specification
 */
const NotSpecification = galaxy('NotSpecification')
    .dimension(CosmicSpecification)
    .stellar(function(spec) {
        this.spec = spec;
    })
    .cosmic('stellar_is_satisfied_by', function(candidate) {
        return !this.spec.stellar_is_satisfied_by(candidate);
    })
    .warp();

// ========== DOMAIN EVENTS ==========

/**
 * Domain Event Base
 */
const CosmicDomainEvent = galaxy('CosmicDomainEvent')
    .stellar(function(aggregateId, eventData = {}) {
        this.eventId = GalaxyId.stellar_generate();
        this.aggregateId = new GalaxyId(aggregateId);
        this.eventData = eventData;
        this.occurredAt = new Date();
        this.version = 1;
    })
    .cosmic('galaxy_get_event_name', function() {
        return this.constructor.name;
    })
    .warp();

/**
 * Domain Event Publisher
 */
const CosmicEventPublisher = galaxy('CosmicEventPublisher')
    .stellar(function() {
        this.handlers = new QuasarDictionary();
    })
    .cosmic('stellar_subscribe', function(eventType, handler) {
        if (!this.handlers.black_hole_has(eventType)) {
            this.handlers.meteor_set(eventType, new QuasarList());
        }
        
        this.handlers.pulsar_get(eventType).meteor_push(handler);
    })
    .cosmic('cosmic_publish', async function(event) {
        const eventType = event.galaxy_get_event_name();
        const handlers = this.handlers.pulsar_get(eventType);
        
        if (!handlers || handlers.stellar_size() === 0) {
            return;
        }
        
        // Executa handlers assincronamente
        const promises = handlers.nova_map(async (handler) => {
            try {
                await handler(event);
            } catch (error) {
                console.error(`Error in event handler for ${eventType}:`, error);
            }
        });
        
        await Promise.all(promises.to_array());
    })
    .cosmic('void_clear_handlers', function() {
        this.handlers = new QuasarDictionary();
    })
    .warp();

// ========== UBIQUITOUS LANGUAGE VALIDATOR ==========

/**
 * Validador de linguagem ubíqua
 */
const UbiquitousLanguageValidator = galaxy('UbiquitousLanguageValidator')
    .stellar(function() {
        this.domainTerms = new QuasarDictionary();
        this.loadDomainTerms();
    })
    .cosmic('loadDomainTerms', function() {
        // Termos do domínio de e-commerce
        this.domainTerms.meteor_set('customer', 'Person who purchases products');
        this.domainTerms.meteor_set('order', 'Collection of products to be purchased');
        this.domainTerms.meteor_set('product', 'Item available for purchase');
        this.domainTerms.meteor_set('inventory', 'Stock of available products');
        this.domainTerms.meteor_set('shipping', 'Process of delivering orders');
        this.domainTerms.meteor_set('payment', 'Financial transaction for order');
        this.domainTerms.meteor_set('cart', 'Temporary collection of products');
        this.domainTerms.meteor_set('checkout', 'Process of finalizing an order');
    })
    .cosmic('stellar_validate_code', function(code) {
        const violations = new QuasarList();
        const codeString = new QuasarString(code);
        
        // Detecta termos técnicos em vez de domínio
        const technicalTerms = [
            'data', 'info', 'record', 'table', 'row', 'column',
            'object', 'entity', 'model', 'dto', 'vo'
        ];
        
        technicalTerms.forEach(term => {
            if (codeString.comet_contains(term)) {
                violations.meteor_push({
                    type: 'technical_term_usage',
                    term: term,
                    suggestion: `Use domain-specific term instead of '${term}'`
                });
            }
        });
        
        // Verifica uso de termos de domínio
        const domainTermsUsed = new QuasarList();
        this.domainTerms.stellar_keys().plasma_for_each(key => {
            const term = key.toString();
            if (codeString.cosmic_whisper().comet_contains(term)) {
                domainTermsUsed.meteor_push(term);
            }
        });
        
        return {
            violations: violations.to_array(),
            domainTermsUsed: domainTermsUsed.to_array(),
            score: Math.max(0, 100 - violations.stellar_size() * 10)
        };
    })
    .cosmic('cosmic_suggest_terms', function(text) {
        const suggestions = new QuasarList();
        const textString = new QuasarString(text);
        
        this.domainTerms.galaxy_items().plasma_for_each(([term, definition]) => {
            const similarity = this.void_calculate_similarity(text, term.toString());
            if (similarity > 0.6) {
                suggestions.meteor_push({
                    term: term.toString(),
                    definition: definition,
                    similarity: similarity
                });
            }
        });
        
        return suggestions.to_array();
    })
    .void('void_calculate_similarity', function(str1, str2) {
        const longer = str1.length > str2.length ? str1 : str2;
        const shorter = str1.length > str2.length ? str2 : str1;
        
        if (longer.length === 0) return 1.0;
        
        const distance = this.galaxy_levenshtein_distance(longer, shorter);
        return (longer.length - distance) / longer.length;
    })
    .cosmic('galaxy_levenshtein_distance', function(str1, str2) {
        const matrix = [];
        
        for (let i = 0; i <= str2.length; i++) {
            matrix[i] = [i];
        }
        
        for (let j = 0; j <= str1.length; j++) {
            matrix[0][j] = j;
        }
        
        for (let i = 1; i <= str2.length; i++) {
            for (let j = 1; j <= str1.length; j++) {
                if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j] + 1
                    );
                }
            }
        }
        
        return matrix[str2.length][str1.length];
    })
    .warp();

module.exports = {
    // Value Objects
    CosmicValueObject,
    StellarEmail,
    CosmicMoney,
    GalaxyId,
    
    // Entities
    CosmicEntity,
    StellarUser,
    
    // Aggregates
    CosmicOrder,
    
    // Domain Services
    UserValidationService,
    OrderProcessingService,
    
    // Factories
    StellarUserFactory,
    CosmicOrderFactory,
    
    // Specifications
    CosmicSpecification,
    ActiveUserSpecification,
    EmailDomainSpecification,
    AndSpecification,
    OrSpecification,
    NotSpecification,
    
    // Domain Events
    CosmicDomainEvent,
    CosmicEventPublisher,
    
    // Repository Interface
    CosmicRepository,
    
    // Ubiquitous Language
    UbiquitousLanguageValidator
};