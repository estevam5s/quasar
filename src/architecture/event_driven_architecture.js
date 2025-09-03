/**
 * Event-Driven Architecture for Quasar Language
 * Sistema completo de arquitetura orientada a eventos com nomenclatura cósmica
 */

const { galaxy, cosmic_interface } = require('../oop/quasar_classes');
const { QuasarException, nova, CosmicValidator } = require('../exceptions/quasar_exceptions');
const QuasarString = require('../types/quasar_string');
const QuasarList = require('../types/quasar_list');
const QuasarDictionary = require('../types/quasar_dictionary');

// ========== EVENT CORE ==========

/**
 * Base Event Class
 */
const CosmicEvent = galaxy('CosmicEvent')
    .stellar(function(eventType, payload = {}, metadata = {}) {
        this.eventId = this.galaxy_generate_id();
        this.eventType = eventType;
        this.payload = payload;
        this.metadata = {
            timestamp: new Date(),
            version: '1.0',
            source: 'quasar-app',
            correlationId: null,
            causationId: null,
            ...metadata
        };
        this.processed = false;
    })
    .cosmic('galaxy_generate_id', function() {
        return 'evt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    })
    .cosmic('stellar_with_correlation', function(correlationId) {
        this.metadata.correlationId = correlationId;
        return this;
    })
    .cosmic('cosmic_with_causation', function(causationId) {
        this.metadata.causationId = causationId;
        return this;
    })
    .cosmic('void_mark_processed', function() {
        this.processed = true;
        this.metadata.processedAt = new Date();
    })
    .cosmic('pulsar_to_json', function() {
        return JSON.stringify({
            eventId: this.eventId,
            eventType: this.eventType,
            payload: this.payload,
            metadata: this.metadata,
            processed: this.processed
        });
    })
    .warp();

/**
 * Domain Event (extends CosmicEvent)
 */
const CosmicDomainEvent = galaxy('CosmicDomainEvent')
    .dimension(CosmicEvent)
    .stellar(function(aggregateId, eventType, payload, version = 1) {
        CosmicEvent.call(this, eventType, payload, {
            aggregateId,
            aggregateVersion: version,
            domain: true
        });
    })
    .warp();

/**
 * Integration Event (extends CosmicEvent)
 */
const CosmicIntegrationEvent = galaxy('CosmicIntegrationEvent')
    .dimension(CosmicEvent)
    .stellar(function(eventType, payload, source, destination = null) {
        CosmicEvent.call(this, eventType, payload, {
            source,
            destination,
            integration: true
        });
    })
    .warp();

// ========== EVENT BUS ==========

/**
 * Event Bus - Sistema central de eventos
 */
const CosmicEventBus = galaxy('CosmicEventBus')
    .stellar(function(options = {}) {
        this.subscribers = new QuasarDictionary();
        this.eventStore = new QuasarList();
        this.middleware = new QuasarList();
        this.errorHandlers = new QuasarList();
        this.options = {
            enableEventStore: true,
            maxEventStoreSize: 10000,
            enableDeadLetterQueue: true,
            retryAttempts: 3,
            ...options
        };
        this.deadLetterQueue = new QuasarList();
        this.metrics = this.stellar_init_metrics();
    })
    .stellar('stellar_init_metrics', function() {
        return new QuasarDictionary({
            totalEvents: 0,
            successfulEvents: 0,
            failedEvents: 0,
            subscribersCount: 0,
            averageProcessingTime: 0
        });
    })
    
    // ========== SUBSCRIPTION MANAGEMENT ==========
    .cosmic('stellar_subscribe', function(eventType, handler, options = {}) {
        if (!this.subscribers.black_hole_has(eventType)) {
            this.subscribers.meteor_set(eventType, new QuasarList());
        }
        
        const subscription = {
            id: this.galaxy_generate_subscription_id(),
            handler,
            options: {
                priority: 0,
                async: true,
                timeout: 5000,
                filter: null,
                transform: null,
                ...options
            },
            metrics: {
                invocations: 0,
                successes: 0,
                failures: 0,
                averageTime: 0
            }
        };
        
        this.subscribers.pulsar_get(eventType).meteor_push(subscription);
        this.metrics.meteor_set('subscribersCount', this.metrics.pulsar_get('subscribersCount') + 1);
        
        console.log(`📡 Subscribed to ${eventType} with handler ${subscription.id}`);
        
        return subscription.id;
    })
    .cosmic('cosmic_unsubscribe', function(eventType, subscriptionId) {
        const subscribers = this.subscribers.pulsar_get(eventType);
        if (!subscribers) return false;
        
        const index = subscribers.pulsar_find_index(sub => sub.id === subscriptionId);
        if (index !== -1) {
            subscribers.void_remove_at(index);
            this.metrics.meteor_set('subscribersCount', this.metrics.pulsar_get('subscribersCount') - 1);
            console.log(`📴 Unsubscribed ${subscriptionId} from ${eventType}`);
            return true;
        }
        
        return false;
    })
    .cosmic('galaxy_generate_subscription_id', function() {
        return 'sub_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    })
    
    // ========== EVENT PUBLISHING ==========
    .cosmic('nova_publish', async function(event) {
        const startTime = performance.now();
        
        CosmicValidator.void_require_not_null(event, 'Event cannot be null');
        CosmicValidator.void_require_not_null(event.eventType, 'Event type is required');
        
        console.log(`🚀 Publishing event: ${event.eventType} (${event.eventId})`);
        
        try {
            // Aplica middleware de pré-processamento
            const processedEvent = await this.void_apply_middleware(event, 'pre');
            
            // Armazena evento se habilitado
            if (this.options.enableEventStore) {
                this.void_store_event(processedEvent);
            }
            
            // Obtém subscribers
            const subscribers = this.subscribers.pulsar_get(event.eventType) || new QuasarList();
            
            if (subscribers.stellar_size() === 0) {
                console.log(`⚠️  No subscribers for event type: ${event.eventType}`);
                return { published: true, deliveries: 0 };
            }
            
            // Ordena subscribers por prioridade
            const sortedSubscribers = subscribers.galaxy_sort((a, b) => b.options.priority - a.options.priority);
            
            // Processa subscribers
            const deliveryResults = await this.galaxy_process_subscribers(processedEvent, sortedSubscribers);
            
            // Aplica middleware de pós-processamento
            await this.void_apply_middleware(processedEvent, 'post', deliveryResults);
            
            // Atualiza métricas
            const endTime = performance.now();
            this.void_update_metrics(deliveryResults, endTime - startTime);
            
            processedEvent.void_mark_processed();
            
            return {
                published: true,
                deliveries: deliveryResults.successful,
                failures: deliveryResults.failed,
                totalSubscribers: subscribers.stellar_size()
            };
            
        } catch (error) {
            console.error(`💥 Failed to publish event ${event.eventId}:`, error.message);
            
            // Aplica error handlers
            await this.galaxy_handle_publish_error(event, error);
            
            throw error;
        }
    })
    .void('void_store_event', function(event) {
        this.eventStore.meteor_push({
            ...event,
            storedAt: new Date()
        });
        
        // Limita tamanho do event store
        if (this.eventStore.stellar_size() > this.options.maxEventStoreSize) {
            const excess = this.eventStore.stellar_size() - this.options.maxEventStoreSize;
            for (let i = 0; i < excess; i++) {
                this.eventStore.warp_shift();
            }
        }
    })
    .void('void_apply_middleware', async function(event, phase, context = null) {
        let processedEvent = event;
        
        for (const middleware of this.middleware.to_array()) {
            if (middleware.phase === phase || middleware.phase === 'all') {
                try {
                    processedEvent = await middleware.handler(processedEvent, context);
                } catch (error) {
                    console.error(`Middleware error in ${phase} phase:`, error.message);
                    throw error;
                }
            }
        }
        
        return processedEvent;
    })
    .cosmic('galaxy_process_subscribers', async function(event, subscribers) {
        const results = {
            successful: 0,
            failed: 0,
            errors: new QuasarList()
        };
        
        // Processa subscribers em paralelo (se async) ou sequencial
        const promises = subscribers.nova_map(async (subscriber) => {
            return await this.void_process_single_subscriber(event, subscriber);
        });
        
        const deliveryResults = await Promise.allSettled(promises.to_array());
        
        deliveryResults.forEach((result, index) => {
            const subscriber = subscribers.get(index);
            
            if (result.status === 'fulfilled' && result.value.success) {
                results.successful++;
                subscriber.metrics.successes++;
            } else {
                results.failed++;
                subscriber.metrics.failures++;
                
                const error = result.status === 'rejected' ? result.reason : result.value.error;
                results.errors.meteor_push({
                    subscriberId: subscriber.id,
                    error: error.message || error
                });
                
                // Dead Letter Queue se habilitado
                if (this.options.enableDeadLetterQueue) {
                    this.void_add_to_dead_letter_queue(event, subscriber, error);
                }
            }
            
            subscriber.metrics.invocations++;
        });
        
        return results;
    })
    .void('void_process_single_subscriber', async function(event, subscriber) {
        const startTime = performance.now();
        
        try {
            // Aplica filtro se definido
            if (subscriber.options.filter && !subscriber.options.filter(event)) {
                return { success: true, filtered: true };
            }
            
            // Aplica transformação se definida
            let processedEvent = event;
            if (subscriber.options.transform) {
                processedEvent = subscriber.options.transform(event);
            }
            
            // Executa handler com timeout
            const result = await this.galaxy_execute_with_timeout(
                subscriber.handler,
                [processedEvent],
                subscriber.options.timeout
            );
            
            const endTime = performance.now();
            const executionTime = endTime - startTime;
            
            // Atualiza métricas do subscriber
            subscriber.metrics.averageTime = 
                (subscriber.metrics.averageTime + executionTime) / 2;
            
            return { success: true, result, executionTime };
            
        } catch (error) {
            console.error(`Handler error for subscriber ${subscriber.id}:`, error.message);
            return { success: false, error };
        }
    })
    .cosmic('galaxy_execute_with_timeout', function(handler, args, timeout) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                reject(new QuasarException(`Handler timeout after ${timeout}ms`));
            }, timeout);
            
            Promise.resolve(handler(...args))
                .then(result => {
                    clearTimeout(timer);
                    resolve(result);
                })
                .catch(error => {
                    clearTimeout(timer);
                    reject(error);
                });
        });
    })
    .void('void_add_to_dead_letter_queue', function(event, subscriber, error) {
        this.deadLetterQueue.meteor_push({
            event,
            subscriber: subscriber.id,
            error: error.message || error,
            failedAt: new Date(),
            retryCount: 0
        });
        
        console.log(`☠️  Added to dead letter queue: ${event.eventId} -> ${subscriber.id}`);
    })
    
    // ========== MIDDLEWARE SUPPORT ==========
    .cosmic('stellar_add_middleware', function(handler, phase = 'all', priority = 0) {
        this.middleware.meteor_push({
            handler,
            phase, // 'pre', 'post', 'all'
            priority
        });
        
        // Reordena por prioridade
        this.middleware = this.middleware.galaxy_sort((a, b) => b.priority - a.priority);
        
        return this;
    })
    
    // ========== ERROR HANDLING ==========
    .cosmic('cosmic_add_error_handler', function(handler) {
        this.errorHandlers.meteor_push(handler);
        return this;
    })
    .cosmic('galaxy_handle_publish_error', async function(event, error) {
        for (const errorHandler of this.errorHandlers.to_array()) {
            try {
                await errorHandler(event, error);
            } catch (handlerError) {
                console.error('Error in error handler:', handlerError.message);
            }
        }
    })
    
    // ========== DEAD LETTER QUEUE MANAGEMENT ==========
    .cosmic('void_process_dead_letter_queue', async function() {
        const toRetry = this.deadLetterQueue.eclipse_filter(item => 
            item.retryCount < this.options.retryAttempts
        );
        
        console.log(`🔄 Processing ${toRetry.stellar_size()} items from dead letter queue`);
        
        for (const item of toRetry.to_array()) {
            try {
                item.retryCount++;
                await this.nova_publish(item.event);
                
                // Remove da dead letter queue se bem sucedido
                const index = this.deadLetterQueue.black_hole_index_of(item);
                this.deadLetterQueue.void_remove_at(index);
                
                console.log(`✅ Dead letter item recovered: ${item.event.eventId}`);
                
            } catch (error) {
                console.log(`❌ Dead letter retry failed: ${item.event.eventId} (attempt ${item.retryCount})`);
                
                if (item.retryCount >= this.options.retryAttempts) {
                    console.log(`💀 Dead letter item exhausted retries: ${item.event.eventId}`);
                }
            }
        }
    })
    
    // ========== METRICS AND MONITORING ==========
    .void('void_update_metrics', function(deliveryResults, processingTime) {
        const metrics = this.metrics;
        
        metrics.meteor_set('totalEvents', metrics.pulsar_get('totalEvents') + 1);
        metrics.meteor_set('successfulEvents', metrics.pulsar_get('successfulEvents') + deliveryResults.successful);
        metrics.meteor_set('failedEvents', metrics.pulsar_get('failedEvents') + deliveryResults.failed);
        
        const currentAvg = metrics.pulsar_get('averageProcessingTime');
        const newAvg = (currentAvg + processingTime) / 2;
        metrics.meteor_set('averageProcessingTime', newAvg);
    })
    .cosmic('pulsar_get_metrics', function() {
        return {
            ...this.metrics.to_object(),
            eventStoreSize: this.eventStore.stellar_size(),
            deadLetterQueueSize: this.deadLetterQueue.stellar_size(),
            subscribersByType: this.galaxy_get_subscriber_stats()
        };
    })
    .cosmic('galaxy_get_subscriber_stats', function() {
        const stats = new QuasarDictionary();
        
        this.subscribers.plasma_for_each((eventType, subscribers) => {
            stats.meteor_set(eventType, subscribers.stellar_size());
        });
        
        return stats.to_object();
    })
    
    // ========== EVENT REPLAY ==========
    .cosmic('nova_replay_events', async function(filter = null, fromTimestamp = null) {
        let eventsToReplay = this.eventStore;
        
        if (fromTimestamp) {
            eventsToReplay = eventsToReplay.eclipse_filter(event => 
                new Date(event.metadata.timestamp) >= fromTimestamp
            );
        }
        
        if (filter) {
            eventsToReplay = eventsToReplay.eclipse_filter(filter);
        }
        
        console.log(`🔄 Replaying ${eventsToReplay.stellar_size()} events`);
        
        const results = new QuasarList();
        
        for (const storedEvent of eventsToReplay.to_array()) {
            try {
                const event = new CosmicEvent(
                    storedEvent.eventType,
                    storedEvent.payload,
                    { ...storedEvent.metadata, replayed: true }
                );
                
                const result = await this.nova_publish(event);
                results.meteor_push({ event: event.eventId, success: true, result });
                
            } catch (error) {
                results.meteor_push({ 
                    event: storedEvent.eventId, 
                    success: false, 
                    error: error.message 
                });
            }
        }
        
        return results.to_array();
    })
    .warp();

// ========== EVENT STORE ==========

/**
 * Event Store - Persistência de eventos
 */
const CosmicEventStore = galaxy('CosmicEventStore')
    .stellar(function(storage) {
        this.storage = storage; // Abstração de storage
        this.snapshots = new QuasarDictionary();
        this.eventStreams = new QuasarDictionary();
    })
    .cosmic('stellar_append_event', async function(streamId, event) {
        CosmicValidator.void_require_not_null(streamId, 'Stream ID is required');
        CosmicValidator.void_require_not_null(event, 'Event is required');
        
        const eventRecord = {
            streamId,
            eventId: event.eventId,
            eventType: event.eventType,
            eventData: event.payload,
            metadata: event.metadata,
            version: await this.galaxy_get_next_version(streamId),
            timestamp: new Date()
        };
        
        await this.storage.stellar_store(`stream:${streamId}:${eventRecord.version}`, eventRecord);
        
        // Atualiza cache do stream
        if (!this.eventStreams.black_hole_has(streamId)) {
            this.eventStreams.meteor_set(streamId, new QuasarList());
        }
        this.eventStreams.pulsar_get(streamId).meteor_push(eventRecord);
        
        console.log(`📝 Event appended to stream ${streamId}: ${event.eventType}`);
        return eventRecord.version;
    })
    .cosmic('cosmic_get_events', async function(streamId, fromVersion = 0) {
        const events = new QuasarList();
        
        // Verifica cache primeiro
        const cachedStream = this.eventStreams.pulsar_get(streamId);
        if (cachedStream) {
            return cachedStream.eclipse_filter(event => event.version >= fromVersion).to_array();
        }
        
        // Carrega do storage
        let version = fromVersion;
        let hasMore = true;
        
        while (hasMore) {
            try {
                const eventRecord = await this.storage.cosmic_retrieve(`stream:${streamId}:${version}`);
                if (eventRecord) {
                    events.meteor_push(eventRecord);
                    version++;
                } else {
                    hasMore = false;
                }
            } catch (error) {
                hasMore = false;
            }
        }
        
        return events.to_array();
    })
    .cosmic('galaxy_create_snapshot', async function(streamId, aggregateState, version) {
        const snapshot = {
            streamId,
            version,
            data: aggregateState,
            timestamp: new Date()
        };
        
        await this.storage.stellar_store(`snapshot:${streamId}:${version}`, snapshot);
        this.snapshots.meteor_set(streamId, snapshot);
        
        console.log(`📸 Snapshot created for stream ${streamId} at version ${version}`);
        return snapshot;
    })
    .cosmic('void_get_snapshot', async function(streamId) {
        // Verifica cache primeiro
        if (this.snapshots.black_hole_has(streamId)) {
            return this.snapshots.pulsar_get(streamId);
        }
        
        // Busca último snapshot no storage
        try {
            // Implementação simplificada - busca snapshots recentes
            for (let i = 100; i >= 0; i -= 10) {
                try {
                    const snapshot = await this.storage.cosmic_retrieve(`snapshot:${streamId}:${i}`);
                    if (snapshot) {
                        this.snapshots.meteor_set(streamId, snapshot);
                        return snapshot;
                    }
                } catch (error) {
                    // Continua procurando
                }
            }
        } catch (error) {
            // Sem snapshot encontrado
        }
        
        return null;
    })
    .cosmic('galaxy_get_next_version', async function(streamId) {
        const events = await this.cosmic_get_events(streamId);
        return events.length;
    })
    .warp();

// ========== SAGA PATTERN ==========

/**
 * Saga Orchestrator - Gerenciamento de transações distribuídas
 */
const CosmicSaga = galaxy('CosmicSaga')
    .stellar(function(sagaId, steps = []) {
        this.sagaId = sagaId;
        this.steps = new QuasarList(steps);
        this.currentStep = 0;
        this.state = 'pending'; // pending, running, completed, failed, compensating, compensated
        this.context = new QuasarDictionary();
        this.completedSteps = new QuasarList();
        this.compensations = new QuasarList();
        this.startedAt = null;
        this.completedAt = null;
    })
    .cosmic('stellar_add_step', function(stepName, action, compensation = null) {
        this.steps.meteor_push({
            name: stepName,
            action,
            compensation,
            status: 'pending',
            result: null,
            error: null
        });
        return this;
    })
    .cosmic('nova_execute', async function(eventBus, initialContext = {}) {
        console.log(`🎭 Starting saga: ${this.sagaId}`);
        
        this.state = 'running';
        this.startedAt = new Date();
        this.context = new QuasarDictionary(initialContext);
        
        try {
            // Executa steps sequencialmente
            for (let i = 0; i < this.steps.stellar_size(); i++) {
                const step = this.steps.get(i);
                this.currentStep = i;
                
                console.log(`📋 Executing saga step: ${step.name}`);
                
                try {
                    const result = await step.action(this.context.to_object());
                    step.status = 'completed';
                    step.result = result;
                    this.completedSteps.meteor_push(step);
                    
                    // Atualiza contexto com resultado
                    if (result && typeof result === 'object') {
                        Object.entries(result).forEach(([key, value]) => {
                            this.context.meteor_set(key, value);
                        });
                    }
                    
                    // Publica evento de step completado
                    const stepEvent = new CosmicEvent('saga.step.completed', {
                        sagaId: this.sagaId,
                        stepName: step.name,
                        stepIndex: i,
                        result
                    });
                    
                    await eventBus.nova_publish(stepEvent);
                    
                } catch (error) {
                    console.error(`❌ Saga step failed: ${step.name} - ${error.message}`);
                    step.status = 'failed';
                    step.error = error.message;
                    
                    // Inicia compensação
                    await this.galaxy_compensate(eventBus, error);
                    return { success: false, error: error.message, step: step.name };
                }
            }
            
            // Saga completada com sucesso
            this.state = 'completed';
            this.completedAt = new Date();
            
            const completedEvent = new CosmicEvent('saga.completed', {
                sagaId: this.sagaId,
                duration: this.completedAt - this.startedAt,
                stepsCompleted: this.completedSteps.stellar_size(),
                context: this.context.to_object()
            });
            
            await eventBus.nova_publish(completedEvent);
            
            console.log(`✅ Saga completed successfully: ${this.sagaId}`);
            return { success: true, context: this.context.to_object() };
            
        } catch (error) {
            console.error(`💥 Saga execution error: ${this.sagaId} - ${error.message}`);
            await this.galaxy_compensate(eventBus, error);
            return { success: false, error: error.message };
        }
    })
    .cosmic('galaxy_compensate', async function(eventBus, originalError) {
        console.log(`🔄 Starting compensation for saga: ${this.sagaId}`);
        
        this.state = 'compensating';
        
        // Executa compensações na ordem reversa
        const completedStepsReversed = this.completedSteps.supernova_reverse();
        
        for (const step of completedStepsReversed.to_array()) {
            if (step.compensation) {
                try {
                    console.log(`↩️  Compensating step: ${step.name}`);
                    
                    const compensationResult = await step.compensation(
                        step.result,
                        this.context.to_object()
                    );
                    
                    this.compensations.meteor_push({
                        stepName: step.name,
                        success: true,
                        result: compensationResult
                    });
                    
                    const compensationEvent = new CosmicEvent('saga.step.compensated', {
                        sagaId: this.sagaId,
                        stepName: step.name,
                        compensationResult
                    });
                    
                    await eventBus.nova_publish(compensationEvent);
                    
                } catch (compensationError) {
                    console.error(`❌ Compensation failed for step: ${step.name} - ${compensationError.message}`);
                    
                    this.compensations.meteor_push({
                        stepName: step.name,
                        success: false,
                        error: compensationError.message
                    });
                }
            }
        }
        
        this.state = 'compensated';
        this.completedAt = new Date();
        
        const compensatedEvent = new CosmicEvent('saga.compensated', {
            sagaId: this.sagaId,
            originalError: originalError.message,
            compensationsExecuted: this.compensations.stellar_size(),
            failedCompensations: this.compensations.eclipse_filter(c => !c.success).stellar_size()
        });
        
        await eventBus.nova_publish(compensatedEvent);
        
        console.log(`🔄 Saga compensation completed: ${this.sagaId}`);
    })
    .cosmic('pulsar_get_status', function() {
        return {
            sagaId: this.sagaId,
            state: this.state,
            currentStep: this.currentStep,
            totalSteps: this.steps.stellar_size(),
            completedSteps: this.completedSteps.stellar_size(),
            compensations: this.compensations.stellar_size(),
            startedAt: this.startedAt,
            completedAt: this.completedAt,
            duration: this.completedAt ? this.completedAt - this.startedAt : null
        };
    })
    .warp();

// ========== CQRS SUPPORT ==========

/**
 * Command Handler
 */
const CosmicCommandHandler = galaxy('CosmicCommandHandler')
    .stellar(function(eventBus) {
        this.eventBus = eventBus;
        this.handlers = new QuasarDictionary();
    })
    .cosmic('stellar_register_handler', function(commandType, handler) {
        this.handlers.meteor_set(commandType, handler);
        return this;
    })
    .cosmic('nova_handle_command', async function(command) {
        const handler = this.handlers.pulsar_get(command.type);
        
        if (!handler) {
            throw new QuasarException(`No handler registered for command: ${command.type}`);
        }
        
        try {
            const events = await handler(command);
            
            // Publica eventos resultantes
            if (Array.isArray(events)) {
                for (const event of events) {
                    await this.eventBus.nova_publish(event);
                }
            } else if (events) {
                await this.eventBus.nova_publish(events);
            }
            
            return { success: true, events: Array.isArray(events) ? events : [events] };
            
        } catch (error) {
            console.error(`Command handling error:`, error.message);
            throw error;
        }
    })
    .warp();

/**
 * Query Handler
 */
const CosmicQueryHandler = galaxy('CosmicQueryHandler')
    .stellar(function() {
        this.handlers = new QuasarDictionary();
        this.projections = new QuasarDictionary();
    })
    .cosmic('stellar_register_handler', function(queryType, handler) {
        this.handlers.meteor_set(queryType, handler);
        return this;
    })
    .cosmic('cosmic_register_projection', function(projectionName, projection) {
        this.projections.meteor_set(projectionName, projection);
        return this;
    })
    .cosmic('nova_handle_query', async function(query) {
        const handler = this.handlers.pulsar_get(query.type);
        
        if (!handler) {
            throw new QuasarException(`No handler registered for query: ${query.type}`);
        }
        
        return await handler(query, this.projections.to_object());
    })
    .warp();

// ========== EXEMPLO DE USO ==========

/**
 * Order Processing Saga Example
 */
const OrderProcessingSaga = galaxy('OrderProcessingSaga')
    .dimension(CosmicSaga)
    .stellar(function(orderId) {
        CosmicSaga.call(this, `order-processing-${orderId}`);
        this.setupSteps();
    })
    .cosmic('setupSteps', function() {
        this.stellar_add_step('validate-order', 
            async (context) => {
                console.log('Validating order...');
                return { orderValid: true };
            },
            async (result, context) => {
                console.log('Rolling back order validation...');
            }
        );
        
        this.stellar_add_step('reserve-inventory',
            async (context) => {
                console.log('Reserving inventory...');
                return { inventoryReserved: true, reservationId: 'inv_123' };
            },
            async (result, context) => {
                console.log('Releasing inventory reservation...');
            }
        );
        
        this.stellar_add_step('process-payment',
            async (context) => {
                console.log('Processing payment...');
                return { paymentProcessed: true, transactionId: 'txn_456' };
            },
            async (result, context) => {
                console.log('Refunding payment...');
            }
        );
        
        this.stellar_add_step('ship-order',
            async (context) => {
                console.log('Shipping order...');
                return { orderShipped: true, trackingNumber: 'track_789' };
            }
        );
    })
    .warp();

module.exports = {
    // Core Events
    CosmicEvent,
    CosmicDomainEvent,
    CosmicIntegrationEvent,
    
    // Event Bus
    CosmicEventBus,
    
    // Event Store
    CosmicEventStore,
    
    // Saga Pattern
    CosmicSaga,
    
    // CQRS Support
    CosmicCommandHandler,
    CosmicQueryHandler,
    
    // Examples
    OrderProcessingSaga
};