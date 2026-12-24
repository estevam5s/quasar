/**
 * Quasar Dictionary Type
 * Sistema completo de dicionários/objetos para linguagem Quasar com métodos cósmicos
 */

class QuasarDictionary {
    constructor(data = {}) {
        this.data = {};
        if (data instanceof QuasarDictionary) {
            this.data = { ...data.data };
        } else if (typeof data === 'object' && data !== null) {
            this.data = { ...data };
        }
        this.cosmic_size = Object.keys(this.data).length;
    }

    // Métodos básicos com nomes cósmicos

    /**
     * stellar_keys() - equivalente a Object.keys()
     * Retorna lista de todas as chaves
     */
    stellar_keys() {
        const QuasarList = require('./quasar_list');
        const QuasarString = require('./quasar_string');
        return new QuasarList(Object.keys(this.data).map(key => new QuasarString(key)));
    }

    /**
     * cosmic_values() - equivalente a Object.values()
     * Retorna lista de todos os valores
     */
    cosmic_values() {
        const QuasarList = require('./quasar_list');
        return new QuasarList(Object.values(this.data));
    }

    /**
     * galaxy_items() - equivalente a Object.entries()
     * Retorna lista de pares [chave, valor]
     */
    galaxy_items() {
        const QuasarList = require('./quasar_list');
        const QuasarString = require('./quasar_string');
        return new QuasarList(
            Object.entries(this.data).map(([key, value]) => 
                new QuasarList([new QuasarString(key), value])
            )
        );
    }

    /**
     * stellar_size() - equivalente a Object.keys().length
     * Retorna número de chaves no dicionário
     */
    stellar_size() {
        return Object.keys(this.data).length;
    }

    /**
     * meteor_set(key, value) - define valor para chave
     * Define ou atualiza valor para uma chave
     */
    meteor_set(key, value) {
        const keyStr = String(key);
        this.data[keyStr] = value;
        this.cosmic_size = Object.keys(this.data).length;
        return this;
    }

    /**
     * pulsar_get(key, defaultValue) - obtém valor por chave
     * Obtém valor para uma chave com valor padrão opcional
     */
    pulsar_get(key, defaultValue = undefined) {
        const keyStr = String(key);
        return this.data.hasOwnProperty(keyStr) ? this.data[keyStr] : defaultValue;
    }

    /**
     * void_remove(key) - remove chave e seu valor
     * Remove chave do dicionário se existir
     */
    void_remove(key) {
        const keyStr = String(key);
        if (this.data.hasOwnProperty(keyStr)) {
            const value = this.data[keyStr];
            delete this.data[keyStr];
            this.cosmic_size = Object.keys(this.data).length;
            return value;
        }
        return undefined;
    }

    /**
     * black_hole_has(key) - verifica se chave existe
     * Verifica se uma chave existe no dicionário
     */
    black_hole_has(key) {
        const keyStr = String(key);
        return this.data.hasOwnProperty(keyStr);
    }

    /**
     * void_clear() - limpa todo o dicionário
     * Remove todas as chaves e valores
     */
    void_clear() {
        this.data = {};
        this.cosmic_size = 0;
        return this;
    }

    /**
     * dimension_copy() - cria cópia do dicionário
     * Retorna novo dicionário com os mesmos dados
     */
    dimension_copy() {
        return new QuasarDictionary(this.data);
    }

    /**
     * quantum_update(other) - atualiza com outro dicionário
     * Mescla dados de outro dicionário
     */
    quantum_update(other) {
        const otherData = other instanceof QuasarDictionary ? other.data : other;
        Object.assign(this.data, otherData);
        this.cosmic_size = Object.keys(this.data).length;
        return this;
    }

    /**
     * nebula_merge(...others) - mescla múltiplos dicionários
     * Retorna novo dicionário com dados mesclados
     */
    nebula_merge(...others) {
        const merged = { ...this.data };
        others.forEach(other => {
            const otherData = other instanceof QuasarDictionary ? other.data : other;
            Object.assign(merged, otherData);
        });
        return new QuasarDictionary(merged);
    }

    /**
     * solar_filter(predicate) - filtra por condição
     * Retorna novo dicionário com entradas que satisfazem condição
     */
    solar_filter(predicate) {
        const filtered = {};
        Object.entries(this.data).forEach(([key, value]) => {
            if (predicate(key, value)) {
                filtered[key] = value;
            }
        });
        return new QuasarDictionary(filtered);
    }

    /**
     * nova_map(transformer) - transforma valores
     * Retorna novo dicionário com valores transformados
     */
    nova_map(transformer) {
        const mapped = {};
        Object.entries(this.data).forEach(([key, value]) => {
            mapped[key] = transformer(key, value);
        });
        return new QuasarDictionary(mapped);
    }

    /**
     * constellation_find(predicate) - encontra primeira entrada que satisfaz condição
     * Retorna [chave, valor] ou undefined
     */
    constellation_find(predicate) {
        const QuasarList = require('./quasar_list');
        const QuasarString = require('./quasar_string');
        for (const [key, value] of Object.entries(this.data)) {
            if (predicate(key, value)) {
                return new QuasarList([new QuasarString(key), value]);
            }
        }
        return undefined;
    }

    /**
     * space_every(predicate) - verifica se todas as entradas satisfazem condição
     * Retorna true se todas as entradas passam no teste
     */
    space_every(predicate) {
        return Object.entries(this.data).every(([key, value]) => predicate(key, value));
    }

    /**
     * energy_some(predicate) - verifica se alguma entrada satisfaz condição
     * Retorna true se pelo menos uma entrada passa no teste
     */
    energy_some(predicate) {
        return Object.entries(this.data).some(([key, value]) => predicate(key, value));
    }

    /**
     * plasma_for_each(callback) - executa função para cada entrada
     * Executa callback para cada par chave-valor
     */
    plasma_for_each(callback) {
        Object.entries(this.data).forEach(([key, value]) => callback(key, value));
        return this;
    }

    // Métodos avançados

    /**
     * aurora_invert() - inverte chaves e valores
     * Retorna novo dicionário com chaves e valores trocados
     */
    aurora_invert() {
        const inverted = {};
        Object.entries(this.data).forEach(([key, value]) => {
            inverted[String(value)] = key;
        });
        return new QuasarDictionary(inverted);
    }

    /**
     * gravity_group_by(keySelector) - agrupa valores por nova chave
     * Agrupa valores usando função de seleção de chave
     */
    gravity_group_by(keySelector) {
        const groups = {};
        Object.entries(this.data).forEach(([key, value]) => {
            const groupKey = String(keySelector(key, value));
            if (!groups[groupKey]) {
                groups[groupKey] = {};
            }
            groups[groupKey][key] = value;
        });
        
        const result = {};
        Object.entries(groups).forEach(([groupKey, groupData]) => {
            result[groupKey] = new QuasarDictionary(groupData);
        });
        
        return new QuasarDictionary(result);
    }

    /**
     * comet_pick(keys) - seleciona apenas certas chaves
     * Retorna novo dicionário apenas com as chaves especificadas
     */
    comet_pick(keys) {
        const picked = {};
        const keyList = Array.isArray(keys) ? keys : [keys];
        keyList.forEach(key => {
            const keyStr = String(key);
            if (this.data.hasOwnProperty(keyStr)) {
                picked[keyStr] = this.data[keyStr];
            }
        });
        return new QuasarDictionary(picked);
    }

    /**
     * asteroid_omit(keys) - exclui certas chaves
     * Retorna novo dicionário sem as chaves especificadas
     */
    asteroid_omit(keys) {
        const keyList = Array.isArray(keys) ? keys : [keys];
        const omitted = { ...this.data };
        keyList.forEach(key => {
            const keyStr = String(key);
            delete omitted[keyStr];
        });
        return new QuasarDictionary(omitted);
    }

    /**
     * supernova_flatten(separator) - achata dicionário aninhado
     * Converte dicionário aninhado em plano usando separador
     */
    supernova_flatten(separator = '.') {
        const flatten = (obj, prefix = '') => {
            const flattened = {};
            Object.entries(obj).forEach(([key, value]) => {
                const newKey = prefix ? `${prefix}${separator}${key}` : key;
                if (value instanceof QuasarDictionary) {
                    Object.assign(flattened, flatten(value.data, newKey));
                } else if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                    Object.assign(flattened, flatten(value, newKey));
                } else {
                    flattened[newKey] = value;
                }
            });
            return flattened;
        };
        
        return new QuasarDictionary(flatten(this.data));
    }

    /**
     * wormhole_unflatten(separator) - desfaz achatamento
     * Converte dicionário plano em aninhado
     */
    wormhole_unflatten(separator = '.') {
        const unflattened = {};
        Object.entries(this.data).forEach(([key, value]) => {
            const keys = key.split(separator);
            let current = unflattened;
            
            for (let i = 0; i < keys.length - 1; i++) {
                if (!(keys[i] in current)) {
                    current[keys[i]] = {};
                }
                current = current[keys[i]];
            }
            
            current[keys[keys.length - 1]] = value;
        });
        
        const convertToQuasarDict = (obj) => {
            const result = {};
            Object.entries(obj).forEach(([key, value]) => {
                if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                    result[key] = new QuasarDictionary(convertToQuasarDict(value));
                } else {
                    result[key] = value;
                }
            });
            return result;
        };
        
        return new QuasarDictionary(convertToQuasarDict(unflattened));
    }

    /**
     * galaxy_sort_by_keys() - ordena por chaves
     * Retorna novo dicionário com chaves ordenadas
     */
    galaxy_sort_by_keys(compareFn) {
        const sortedKeys = Object.keys(this.data).sort(compareFn);
        const sorted = {};
        sortedKeys.forEach(key => {
            sorted[key] = this.data[key];
        });
        return new QuasarDictionary(sorted);
    }

    /**
     * galaxy_sort_by_values() - ordena por valores
     * Retorna novo dicionário ordenado por valores
     */
    galaxy_sort_by_values(compareFn) {
        const entries = Object.entries(this.data);
        entries.sort((a, b) => {
            return compareFn ? compareFn(a[1], b[1]) : (a[1] > b[1] ? 1 : a[1] < b[1] ? -1 : 0);
        });
        
        const sorted = {};
        entries.forEach(([key, value]) => {
            sorted[key] = value;
        });
        return new QuasarDictionary(sorted);
    }

    // Métodos de validação e tipo

    /**
     * cosmos_is_empty() - verifica se está vazio
     * Retorna true se não tem chaves
     */
    cosmos_is_empty() {
        return Object.keys(this.data).length === 0;
    }

    /**
     * planet_deep_equals(other) - comparação profunda
     * Compara recursivamente com outro dicionário
     */
    planet_deep_equals(other) {
        if (!(other instanceof QuasarDictionary)) return false;
        
        const keys1 = Object.keys(this.data).sort();
        const keys2 = Object.keys(other.data).sort();
        
        if (keys1.length !== keys2.length) return false;
        if (keys1.some((key, i) => key !== keys2[i])) return false;
        
        return keys1.every(key => {
            const val1 = this.data[key];
            const val2 = other.data[key];
            
            if (val1 instanceof QuasarDictionary && val2 instanceof QuasarDictionary) {
                return val1.planet_deep_equals(val2);
            }
            
            return val1 === val2;
        });
    }

    /**
     * moon_validate_schema(schema) - valida estrutura
     * Valida se dicionário corresponde ao esquema fornecido
     */
    moon_validate_schema(schema) {
        const validateValue = (value, schemaRule) => {
            if (typeof schemaRule === 'string') {
                return typeof value === schemaRule;
            }
            if (typeof schemaRule === 'function') {
                return schemaRule(value);
            }
            if (schemaRule instanceof QuasarDictionary || typeof schemaRule === 'object') {
                if (!(value instanceof QuasarDictionary) && typeof value !== 'object') {
                    return false;
                }
                const valueData = value instanceof QuasarDictionary ? value.data : value;
                const schemaData = schemaRule instanceof QuasarDictionary ? schemaRule.data : schemaRule;
                
                return Object.entries(schemaData).every(([key, rule]) => {
                    return valueData.hasOwnProperty(key) && validateValue(valueData[key], rule);
                });
            }
            return false;
        };
        
        const schemaData = schema instanceof QuasarDictionary ? schema.data : schema;
        return Object.entries(schemaData).every(([key, rule]) => {
            return this.data.hasOwnProperty(key) && validateValue(this.data[key], rule);
        });
    }

    // Operações matemáticas (para valores numéricos)

    /**
     * quasar_sum_values() - soma todos os valores numéricos
     */
    quasar_sum_values() {
        return Object.values(this.data).reduce((sum, value) => {
            const num = Number(value);
            return isNaN(num) ? sum : sum + num;
        }, 0);
    }

    /**
     * quasar_count_by_type() - conta valores por tipo
     */
    quasar_count_by_type() {
        const counts = {};
        Object.values(this.data).forEach(value => {
            const type = Array.isArray(value) ? 'array' : typeof value;
            counts[type] = (counts[type] || 0) + 1;
        });
        return new QuasarDictionary(counts);
    }

    // Conversões e serialização

    /**
     * to_object() - converte para objeto JavaScript
     */
    to_object() {
        const convert = (data) => {
            const result = {};
            Object.entries(data).forEach(([key, value]) => {
                if (value instanceof QuasarDictionary) {
                    result[key] = convert(value.data);
                } else {
                    result[key] = value;
                }
            });
            return result;
        };
        return convert(this.data);
    }

    /**
     * to_json() - converte para JSON
     */
    to_json() {
        return JSON.stringify(this.to_object());
    }

    /**
     * toString() - conversão para string
     */
    toString() {
        const entries = Object.entries(this.data).map(([key, value]) => {
            const valueStr = typeof value === 'string' ? `"${value}"` : String(value);
            return `"${key}": ${valueStr}`;
        });
        return `{${entries.join(', ')}}`;
    }

    /**
     * inspect() - para debug
     */
    inspect() {
        return `QuasarDictionary(${this.toString()})`;
    }

    // Getter para compatibilidade
    get length() {
        return Object.keys(this.data).length;
    }

    // Iterador para permitir for...of
    *[Symbol.iterator]() {
        const QuasarList = require('./quasar_list');
        const QuasarString = require('./quasar_string');
        for (const [key, value] of Object.entries(this.data)) {
            yield new QuasarList([new QuasarString(key), value]);
        }
    }

    // Acesso por chave (como array associativo)
    get(key) {
        return this.pulsar_get(key);
    }

    set(key, value) {
        return this.meteor_set(key, value);
    }
}

// Métodos estáticos

/**
 * Cria dicionário a partir de listas de chaves e valores
 */
QuasarDictionary.stellar_zip = function(keys, values) {
    const dict = new QuasarDictionary();
    const keyArray = Array.isArray(keys) ? keys : keys.to_array ? keys.to_array() : [keys];
    const valueArray = Array.isArray(values) ? values : values.to_array ? values.to_array() : [values];
    
    const minLength = Math.min(keyArray.length, valueArray.length);
    for (let i = 0; i < minLength; i++) {
        dict.meteor_set(keyArray[i], valueArray[i]);
    }
    
    return dict;
};

/**
 * Cria dicionário a partir de JSON
 */
QuasarDictionary.from_json = function(jsonString) {
    try {
        const parsed = JSON.parse(jsonString);
        return new QuasarDictionary(parsed);
    } catch (error) {
        throw new Error(`Invalid JSON: ${error.message}`);
    }
};

/**
 * Mescla múltiplos dicionários em um novo
 */
QuasarDictionary.cosmic_merge = function(...dictionaries) {
    const merged = {};
    dictionaries.forEach(dict => {
        const data = dict instanceof QuasarDictionary ? dict.data : dict;
        Object.assign(merged, data);
    });
    return new QuasarDictionary(merged);
};

module.exports = QuasarDictionary;