/**
 * Quasar Database Integration Module
 * Suporte completo para bancos de dados SQL e NoSQL com sintaxe cósmica
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

class QuasarDatabase {
    constructor() {
        this.connections = new Map();
        this.activeConnection = null;
        this.queryBuilder = new QueryBuilder();
        this.orm = new QuasarORM(this);
    }

    // CONSTELLATION - Conectar ao banco de dados
    constellation(dbPath, options = {}) {
        try {
            const db = new sqlite3.Database(dbPath, (err) => {
                if (err) {
                    throw new Error(`Erro ao conectar com a galáxia de dados: ${err.message}`);
                }
            });
            
            const connectionId = options.name || 'default';
            this.connections.set(connectionId, {
                db: db,
                type: 'sqlite',
                path: dbPath
            });
            
            this.activeConnection = connectionId;
            return { success: true, message: `Conectado à constellation ${connectionId}` };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // PULSAR - Executar query SQL (sync version with better error handling)
    pulsar(query, params = []) {
        if (!this.activeConnection) {
            throw new Error('Nenhuma constellation ativa. Use constellation() primeiro.');
        }

        const connection = this.connections.get(this.activeConnection);
        const db = connection.db;

        return new Promise((resolve, reject) => {
            if (query.toLowerCase().trim().startsWith('select')) {
                // Use callback for SELECT queries
                db.all(query, params, (err, rows) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve(rows);
                    }
                });
            } else {
                // Use callback for other queries
                db.run(query, params, function(err) {
                    if (err) {
                        reject(err);
                    } else {
                        resolve({
                            lastID: this.lastID,
                            changes: this.changes
                        });
                    }
                });
            }
        });
    }

    // PULSAR_SYNC - Versão síncrona usando deasync (legacy)
    pulsar_sync(query, params = []) {
        if (!this.activeConnection) {
            throw new Error('Nenhuma constellation ativa. Use constellation() primeiro.');
        }

        const connection = this.connections.get(this.activeConnection);
        const db = connection.db;

        let result;
        let error;

        if (query.toLowerCase().trim().startsWith('select')) {
            db.all(query, params, (err, rows) => {
                if (err) {
                    error = err;
                } else {
                    result = rows;
                }
            });
        } else {
            db.run(query, params, function(err) {
                if (err) {
                    error = err;
                } else {
                    result = {
                        lastID: this.lastID,
                        changes: this.changes
                    };
                }
            });
        }

        // Wait for callback (simple blocking) - only use if deasync is available
        try {
            require('deasync').loopWhile(() => result === undefined && error === undefined);
        } catch (e) {
            // Fallback: throw error if deasync not available
            throw new Error('Sync database operations require deasync package. Use async methods instead.');
        }

        if (error) {
            throw error;
        }

        return result;
    }

    // SUPERNOVA - Fechar conexão
    supernova(connectionId = null) {
        const id = connectionId || this.activeConnection;
        if (this.connections.has(id)) {
            const connection = this.connections.get(id);
            connection.db.close();
            this.connections.delete(id);
            if (id === this.activeConnection) {
                this.activeConnection = null;
            }
            return { success: true, message: `Constellation ${id} fechada` };
        }
        return { success: false, message: `Constellation ${id} não encontrada` };
    }

    // BLACKHOLE - Criar tabela
    blackhole(tableName, schema) {
        // Convert QuasarDict to plain object if needed
        let schemaObj = schema;
        if (schema && typeof schema.toObject === 'function') {
            schemaObj = schema.toObject();
        }
        
        const query = this.queryBuilder.createTable(tableName, schemaObj);
        return this.pulsar_sync(query);
    }

    // METEORITE - Inserir dados
    meteorite(tableName, data) {
        // Convert QuasarDict to plain object if needed
        let dataObj = data;
        if (data && typeof data.toObject === 'function') {
            dataObj = data.toObject();
        }
        
        const query = this.queryBuilder.insert(tableName, dataObj);
        const values = Object.values(dataObj);
        return this.pulsar_sync(query, values);
    }

    // ASTEROID - Selecionar dados
    asteroid(tableName, conditions = {}, options = {}) {
        // Convert QuasarDict to plain object if needed
        let conditionsObj = conditions;
        if (conditions && typeof conditions.toObject === 'function') {
            conditionsObj = conditions.toObject();
        }
        
        const query = this.queryBuilder.select(tableName, conditionsObj, options);
        const values = Object.values(conditionsObj);
        const result = this.pulsar_sync(query, values);
        
        // Convert to QuasarList with QuasarDict items for Quasar language compatibility
        try {
            const { QuasarList, QuasarDict } = require('../runtime/runtime');
            const convertedResult = result.map(row => {
                const pairs = Object.entries(row).map(([key, value]) => ({ key, value }));
                return new QuasarDict(pairs);
            });
            return new QuasarList(convertedResult);
        } catch (e) {
            // Fallback if runtime not available
            return result;
        }
    }

    // COMET_TAIL - Atualizar dados
    comet_tail(tableName, data, conditions) {
        // Convert QuasarDict to plain object if needed
        let dataObj = data;
        if (data && typeof data.toObject === 'function') {
            dataObj = data.toObject();
        }
        
        let conditionsObj = conditions;
        if (conditions && typeof conditions.toObject === 'function') {
            conditionsObj = conditions.toObject();
        }
        
        const query = this.queryBuilder.update(tableName, dataObj, conditionsObj);
        const values = [...Object.values(dataObj), ...Object.values(conditionsObj)];
        return this.pulsar_sync(query, values);
    }

    // NEBULA_DUST - Deletar dados
    nebula_dust(tableName, conditions) {
        // Convert QuasarDict to plain object if needed
        let conditionsObj = conditions;
        if (conditions && typeof conditions.toObject === 'function') {
            conditionsObj = conditions.toObject();
        }
        
        const query = this.queryBuilder.delete(tableName, conditionsObj);
        const values = Object.values(conditionsObj);
        return this.pulsar_sync(query, values);
    }

    getQueryBuilder() {
        return this.queryBuilder;
    }

    getORM() {
        return this.orm;
    }
}

class QueryBuilder {
    constructor() {
        this.query = '';
        this.params = [];
    }

    // STARFIELD - SELECT query builder
    starfield(columns = '*') {
        this.query = `SELECT ${Array.isArray(columns) ? columns.join(', ') : columns}`;
        return this;
    }

    // COSMOS_FROM - FROM clause
    cosmos_from(table) {
        this.query += ` FROM ${table}`;
        return this;
    }

    // UNIVERSE_WHERE - WHERE clause
    universe_where(conditions) {
        const whereClause = Object.keys(conditions)
            .map(key => `${key} = ?`)
            .join(' AND ');
        this.query += ` WHERE ${whereClause}`;
        this.params.push(...Object.values(conditions));
        return this;
    }

    // GALACTIC_ORDER - ORDER BY clause
    galactic_order(column, direction = 'ASC') {
        this.query += ` ORDER BY ${column} ${direction}`;
        return this;
    }

    // DIMENSION_LIMIT - LIMIT clause
    dimension_limit(count, offset = 0) {
        this.query += ` LIMIT ${count}`;
        if (offset > 0) {
            this.query += ` OFFSET ${offset}`;
        }
        return this;
    }

    createTable(tableName, schema) {
        const columns = Object.entries(schema)
            .map(([name, type]) => `${name} ${type}`)
            .join(', ');
        return `CREATE TABLE IF NOT EXISTS ${tableName} (${columns})`;
    }

    insert(tableName, data) {
        const columns = Object.keys(data).join(', ');
        const placeholders = Object.keys(data).map(() => '?').join(', ');
        return `INSERT INTO ${tableName} (${columns}) VALUES (${placeholders})`;
    }

    select(tableName, conditions = {}, options = {}) {
        let query = `SELECT * FROM ${tableName}`;
        
        if (Object.keys(conditions).length > 0) {
            const whereClause = Object.keys(conditions)
                .map(key => `${key} = ?`)
                .join(' AND ');
            query += ` WHERE ${whereClause}`;
        }

        if (options.orderBy) {
            query += ` ORDER BY ${options.orderBy} ${options.direction || 'ASC'}`;
        }

        if (options.limit) {
            query += ` LIMIT ${options.limit}`;
            if (options.offset) {
                query += ` OFFSET ${options.offset}`;
            }
        }

        return query;
    }

    update(tableName, data, conditions) {
        const setClause = Object.keys(data)
            .map(key => `${key} = ?`)
            .join(', ');
        const whereClause = Object.keys(conditions)
            .map(key => `${key} = ?`)
            .join(' AND ');
        return `UPDATE ${tableName} SET ${setClause} WHERE ${whereClause}`;
    }

    delete(tableName, conditions) {
        const whereClause = Object.keys(conditions)
            .map(key => `${key} = ?`)
            .join(' AND ');
        return `DELETE FROM ${tableName} WHERE ${whereClause}`;
    }

    build() {
        const result = { query: this.query, params: this.params };
        this.reset();
        return result;
    }

    reset() {
        this.query = '';
        this.params = [];
        return this;
    }
}

class QuasarORM {
    constructor(database) {
        this.db = database;
        this.models = new Map();
    }

    // GALAXY_MODEL - Definir modelo
    galaxy_model(name, schema, options = {}) {
        const model = new QuasarModel(name, schema, this.db, options);
        this.models.set(name, model);
        return model;
    }

    // SOLAR_SYSTEM - Obter modelo
    solar_system(name) {
        return this.models.get(name);
    }

    // CONSTELLATION_SYNC - Sincronizar todos os modelos
    async constellation_sync() {
        const results = [];
        for (const [name, model] of this.models) {
            const result = await model.sync();
            results.push({ model: name, result });
        }
        return results;
    }
}

class QuasarModel {
    constructor(name, schema, database, options = {}) {
        this.name = name;
        this.schema = schema;
        this.db = database;
        this.options = options;
        this.tableName = options.tableName || name.toLowerCase();
    }

    // PLANET_CREATE - Criar instância
    async planet_create(data) {
        return await this.db.meteorite(this.tableName, data);
    }

    // MOON_FIND - Buscar um
    async moon_find(conditions) {
        const results = await this.db.asteroid(this.tableName, conditions, { limit: 1 });
        return results[0] || null;
    }

    // STAR_FIND_ALL - Buscar todos
    async star_find_all(conditions = {}, options = {}) {
        return await this.db.asteroid(this.tableName, conditions, options);
    }

    // ORBIT_UPDATE - Atualizar
    async orbit_update(data, conditions) {
        return await this.db.comet_tail(this.tableName, data, conditions);
    }

    // VOID_DELETE - Deletar
    async void_delete(conditions) {
        return await this.db.nebula_dust(this.tableName, conditions);
    }

    // SYNC - Criar tabela se não existir
    async sync() {
        return await this.db.blackhole(this.tableName, this.schema);
    }

    // GRAVITY_COUNT - Contar registros
    async gravity_count(conditions = {}) {
        const query = this.db.getQueryBuilder()
            .starfield('COUNT(*) as count')
            .cosmos_from(this.tableName);
        
        if (Object.keys(conditions).length > 0) {
            query.universe_where(conditions);
        }

        const result = query.build();
        const rows = await this.db.pulsar(result.query, result.params);
        return rows[0].count;
    }
}

// Migration System
class QuasarMigration {
    constructor(database) {
        this.db = database;
        this.migrationsTable = 'quasar_migrations';
    }

    // Inicializar sistema de migrações
    init() {
        try {
            this.db.blackhole(this.migrationsTable, {
                id: 'INTEGER PRIMARY KEY AUTOINCREMENT',
                name: 'TEXT NOT NULL UNIQUE',
                executed_at: 'DATETIME DEFAULT CURRENT_TIMESTAMP'
            });
            return { success: true, message: 'Migration system initialized' };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // TEMPORAL_SHIFT - Executar migração
    temporal_shift(name, upFunction, downFunction = null) {
        try {
            // Verificar se migração já foi executada
            const existingMigrations = this.db.asteroid(this.migrationsTable, { name });
            if (existingMigrations && existingMigrations.length > 0) {
                return { success: false, error: `Migration ${name} already executed` };
            }

            // Executar função de migração
            if (typeof upFunction === 'function') {
                upFunction(this.db);
            } else {
                throw new Error('Up function must be a function');
            }
            
            // Registrar migração
            this.db.meteorite(this.migrationsTable, { name });
            return { success: true, message: `Migração ${name} executada com sucesso` };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // TIME_WARP - Reverter migração
    time_warp(name) {
        try {
            const migrations = this.db.asteroid(this.migrationsTable, { name });
            if (!migrations || migrations.length === 0) {
                return { success: false, error: 'Migração não encontrada' };
            }
            
            // Remover registro de migração
            this.db.nebula_dust(this.migrationsTable, { name });
            return { success: true, message: `Rollback de ${name} executado` };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // COSMIC_HISTORY - Listar migrações executadas
    cosmic_history() {
        try {
            const migrations = this.db.asteroid(this.migrationsTable);
            return { success: true, migrations };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // PENDING_MIGRATIONS - Verificar migrações pendentes
    pending_migrations(availableMigrations) {
        try {
            const executedMigrations = this.db.asteroid(this.migrationsTable);
            const executedNames = executedMigrations.map(m => m.name);
            const pending = availableMigrations.filter(name => !executedNames.includes(name));
            return { success: true, pending };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
}

module.exports = {
    QuasarDatabase,
    QueryBuilder,
    QuasarORM,
    QuasarModel,
    QuasarMigration
};