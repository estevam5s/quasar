/**
 * Quasar List Type
 * Sistema completo de listas/arrays para linguagem Quasar com métodos cósmicos
 */

class QuasarList {
    constructor(items = []) {
        this.items = Array.isArray(items) ? [...items] : [items];
        this.cosmic_length = this.items.length;
    }

    // Métodos básicos com nomes cósmicos

    /**
     * stellar_size() - equivalente a .length
     * Retorna tamanho da lista
     */
    stellar_size() {
        return this.items.length;
    }

    /**
     * meteor_push(item) - equivalente a .push()
     * Adiciona item ao final da lista
     */
    meteor_push(...items) {
        this.items.push(...items);
        this.cosmic_length = this.items.length;
        return this.items.length;
    }

    /**
     * comet_pop() - equivalente a .pop()
     * Remove e retorna último item
     */
    comet_pop() {
        const item = this.items.pop();
        this.cosmic_length = this.items.length;
        return item;
    }

    /**
     * asteroid_insert(index, item) - equivalente a .splice() para inserir
     * Insere item na posição específica
     */
    asteroid_insert(index, ...items) {
        this.items.splice(index, 0, ...items);
        this.cosmic_length = this.items.length;
        return this;
    }

    /**
     * void_remove(item) - remove primeira ocorrência do item
     * Remove primeira ocorrência do valor
     */
    void_remove(item) {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
            this.cosmic_length = this.items.length;
            return true;
        }
        return false;
    }

    /**
     * void_remove_at(index) - remove item na posição
     * Remove item em índice específico
     */
    void_remove_at(index) {
        if (index >= 0 && index < this.items.length) {
            const removed = this.items.splice(index, 1);
            this.cosmic_length = this.items.length;
            return removed[0];
        }
        return undefined;
    }

    /**
     * galaxy_sort(compareFn) - equivalente a .sort()
     * Ordena lista
     */
    galaxy_sort(compareFn) {
        if (compareFn) {
            this.items.sort(compareFn);
        } else {
            this.items.sort();
        }
        return this;
    }

    /**
     * supernova_reverse() - equivalente a .reverse()
     * Inverte ordem dos elementos
     */
    supernova_reverse() {
        this.items.reverse();
        return this;
    }

    /**
     * orbit_unshift(item) - equivalente a .unshift()
     * Adiciona item no início
     */
    orbit_unshift(...items) {
        this.items.unshift(...items);
        this.cosmic_length = this.items.length;
        return this.items.length;
    }

    /**
     * warp_shift() - equivalente a .shift()
     * Remove e retorna primeiro item
     */
    warp_shift() {
        const item = this.items.shift();
        this.cosmic_length = this.items.length;
        return item;
    }

    /**
     * nebula_slice(start, end) - equivalente a .slice()
     * Retorna nova lista com porção dos elementos
     */
    nebula_slice(start = 0, end = null) {
        const endPos = end === null ? this.items.length : end;
        return new QuasarList(this.items.slice(start, endPos));
    }

    /**
     * cosmos_splice(start, deleteCount, ...items) - equivalente a .splice()
     * Remove elementos e/ou insere novos
     */
    cosmos_splice(start, deleteCount = 0, ...items) {
        const removed = this.items.splice(start, deleteCount, ...items);
        this.cosmic_length = this.items.length;
        return new QuasarList(removed);
    }

    /**
     * dimension_concat(...lists) - equivalente a .concat()
     * Concatena listas
     */
    dimension_concat(...lists) {
        const newItems = [...this.items];
        for (const list of lists) {
            if (list instanceof QuasarList) {
                newItems.push(...list.items);
            } else if (Array.isArray(list)) {
                newItems.push(...list);
            } else {
                newItems.push(list);
            }
        }
        return new QuasarList(newItems);
    }

    /**
     * star_join(separator) - equivalente a .join()
     * Junta elementos em string
     */
    star_join(separator = ',') {
        return this.items.join(separator);
    }

    // Métodos de busca e verificação

    /**
     * pulsar_find(predicate) - equivalente a .find()
     * Encontra primeiro elemento que satisfaz condição
     */
    pulsar_find(predicate) {
        return this.items.find(predicate);
    }

    /**
     * pulsar_find_index(predicate) - equivalente a .findIndex()
     * Encontra índice do primeiro elemento que satisfaz condição
     */
    pulsar_find_index(predicate) {
        return this.items.findIndex(predicate);
    }

    /**
     * constellation_includes(item) - equivalente a .includes()
     * Verifica se lista contém item
     */
    constellation_includes(item) {
        return this.items.includes(item);
    }

    /**
     * black_hole_index_of(item) - equivalente a .indexOf()
     * Encontra primeira posição do item
     */
    black_hole_index_of(item, fromIndex = 0) {
        return this.items.indexOf(item, fromIndex);
    }

    /**
     * aurora_last_index_of(item) - equivalente a .lastIndexOf()
     * Encontra última posição do item
     */
    aurora_last_index_of(item, fromIndex = this.items.length - 1) {
        return this.items.lastIndexOf(item, fromIndex);
    }

    /**
     * space_every(predicate) - equivalente a .every()
     * Verifica se todos os elementos satisfazem condição
     */
    space_every(predicate) {
        return this.items.every(predicate);
    }

    /**
     * energy_some(predicate) - equivalente a .some()
     * Verifica se algum elemento satisfaz condição
     */
    energy_some(predicate) {
        return this.items.some(predicate);
    }

    // Métodos funcionais

    /**
     * nova_map(callback) - equivalente a .map()
     * Mapeia elementos para nova lista
     */
    nova_map(callback) {
        return new QuasarList(this.items.map(callback));
    }

    /**
     * eclipse_filter(predicate) - equivalente a .filter()
     * Filtra elementos que satisfazem condição
     */
    eclipse_filter(predicate) {
        return new QuasarList(this.items.filter(predicate));
    }

    /**
     * quantum_reduce(callback, initialValue) - equivalente a .reduce()
     * Reduz lista a um único valor
     */
    quantum_reduce(callback, initialValue) {
        if (initialValue !== undefined) {
            return this.items.reduce(callback, initialValue);
        }
        return this.items.reduce(callback);
    }

    /**
     * plasma_for_each(callback) - equivalente a .forEach()
     * Executa função para cada elemento
     */
    plasma_for_each(callback) {
        this.items.forEach(callback);
        return this;
    }

    // Métodos avançados

    /**
     * gravity_flat(depth) - equivalente a .flat()
     * Achata arrays aninhados
     */
    gravity_flat(depth = 1) {
        return new QuasarList(this.items.flat(depth));
    }

    /**
     * gravity_flat_map(callback) - equivalente a .flatMap()
     * Mapeia e achata resultado
     */
    gravity_flat_map(callback) {
        return new QuasarList(this.items.flatMap(callback));
    }

    /**
     * solar_wind_unique() - remove elementos duplicados
     */
    solar_wind_unique() {
        return new QuasarList([...new Set(this.items)]);
    }

    /**
     * meteor_shower_shuffle() - embaralha elementos aleatoriamente
     */
    meteor_shower_shuffle() {
        const shuffled = [...this.items];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return new QuasarList(shuffled);
    }

    /**
     * cosmic_chunk(size) - divide lista em chunks
     */
    cosmic_chunk(size) {
        const chunks = [];
        for (let i = 0; i < this.items.length; i += size) {
            chunks.push(new QuasarList(this.items.slice(i, i + size)));
        }
        return new QuasarList(chunks);
    }

    /**
     * stellar_zip(...lists) - combina listas elemento por elemento
     */
    stellar_zip(...lists) {
        const maxLength = Math.max(this.items.length, ...lists.map(l => 
            l instanceof QuasarList ? l.items.length : l.length
        ));
        
        const zipped = [];
        for (let i = 0; i < maxLength; i++) {
            const tuple = [this.items[i]];
            for (const list of lists) {
                const items = list instanceof QuasarList ? list.items : list;
                tuple.push(items[i]);
            }
            zipped.push(new QuasarList(tuple));
        }
        return new QuasarList(zipped);
    }

    /**
     * planet_partition(predicate) - divide lista em duas baseado em condição
     */
    planet_partition(predicate) {
        const passed = [];
        const failed = [];
        
        this.items.forEach(item => {
            if (predicate(item)) {
                passed.push(item);
            } else {
                failed.push(item);
            }
        });
        
        return new QuasarList([new QuasarList(passed), new QuasarList(failed)]);
    }

    /**
     * moon_group_by(keySelector) - agrupa elementos por chave
     */
    moon_group_by(keySelector) {
        const groups = {};
        this.items.forEach(item => {
            const key = keySelector(item);
            if (!groups[key]) {
                groups[key] = [];
            }
            groups[key].push(item);
        });
        
        const result = {};
        Object.keys(groups).forEach(key => {
            result[key] = new QuasarList(groups[key]);
        });
        
        return result;
    }

    // Métodos matemáticos

    /**
     * quasar_sum() - soma elementos numéricos
     */
    quasar_sum() {
        return this.items.reduce((sum, item) => {
            const num = Number(item);
            return isNaN(num) ? sum : sum + num;
        }, 0);
    }

    /**
     * quasar_average() - média dos elementos numéricos
     */
    quasar_average() {
        const numbers = this.items.filter(item => !isNaN(Number(item)));
        if (numbers.length === 0) return 0;
        return this.quasar_sum() / numbers.length;
    }

    /**
     * quasar_min() - menor elemento
     */
    quasar_min() {
        return Math.min(...this.items.filter(item => !isNaN(Number(item))));
    }

    /**
     * quasar_max() - maior elemento
     */
    quasar_max() {
        return Math.max(...this.items.filter(item => !isNaN(Number(item))));
    }

    // List comprehension (método especial)

    /**
     * cosmic_comprehension(expression, condition) - list comprehension
     * Exemplo: list.cosmic_comprehension(x => x * 2, x => x > 5)
     */
    cosmic_comprehension(expression, condition = null) {
        let filtered = this.items;
        if (condition) {
            filtered = this.items.filter(condition);
        }
        return new QuasarList(filtered.map(expression));
    }

    // Acesso por índice

    /**
     * get(index) - acesso seguro por índice
     */
    get(index) {
        if (index < 0) {
            index = this.items.length + index;
        }
        return this.items[index];
    }

    /**
     * set(index, value) - define valor em índice
     */
    set(index, value) {
        if (index < 0) {
            index = this.items.length + index;
        }
        if (index >= 0 && index < this.items.length) {
            this.items[index] = value;
        }
        return this;
    }

    // Conversões

    /**
     * to_array() - converte para array JavaScript
     */
    to_array() {
        return [...this.items];
    }

    /**
     * to_string() - converte para string
     */
    toString() {
        return `[${this.items.map(item => 
            typeof item === 'string' ? `"${item}"` : String(item)
        ).join(', ')}]`;
    }

    /**
     * inspect() - para debug
     */
    inspect() {
        return `QuasarList(${this.toString()})`;
    }

    // Getter para compatibilidade
    get length() {
        return this.items.length;
    }

    // Iterador para permitir for...of
    *[Symbol.iterator]() {
        for (const item of this.items) {
            yield item;
        }
    }

    // Métodos para listas multidimensionais

    /**
     * matrix_transpose() - transpõe matriz 2D
     */
    matrix_transpose() {
        if (!this.is_matrix()) {
            throw new Error('Lista não é uma matriz 2D');
        }
        
        const rows = this.items.length;
        const cols = this.items[0] instanceof QuasarList ? 
            this.items[0].length : this.items[0].length;
        
        const transposed = [];
        for (let j = 0; j < cols; j++) {
            const row = [];
            for (let i = 0; i < rows; i++) {
                const currentRow = this.items[i];
                row.push(currentRow instanceof QuasarList ? 
                    currentRow.get(j) : currentRow[j]);
            }
            transposed.push(new QuasarList(row));
        }
        
        return new QuasarList(transposed);
    }

    /**
     * is_matrix() - verifica se é matriz retangular
     */
    is_matrix() {
        if (this.items.length === 0) return false;
        
        const firstRowLength = this.items[0] instanceof QuasarList ? 
            this.items[0].length : 
            (Array.isArray(this.items[0]) ? this.items[0].length : 0);
            
        return this.items.every(row => {
            const rowLength = row instanceof QuasarList ? 
                row.length : 
                (Array.isArray(row) ? row.length : 0);
            return rowLength === firstRowLength;
        });
    }
}

// Métodos estáticos

/**
 * Cria lista a partir de range
 */
QuasarList.cosmic_range = function(start, end, step = 1) {
    const items = [];
    if (step > 0) {
        for (let i = start; i < end; i += step) {
            items.push(i);
        }
    } else {
        for (let i = start; i > end; i += step) {
            items.push(i);
        }
    }
    return new QuasarList(items);
};

/**
 * Cria lista preenchida com valor
 */
QuasarList.stellar_fill = function(value, count) {
    return new QuasarList(Array(count).fill(value));
};

/**
 * Cria lista de números aleatórios
 */
QuasarList.random_stars = function(count, min = 0, max = 100) {
    const items = [];
    for (let i = 0; i < count; i++) {
        items.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return new QuasarList(items);
};

module.exports = QuasarList;