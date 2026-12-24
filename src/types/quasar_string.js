/**
 * Quasar String Type
 * Sistema completo de strings para linguagem Quasar com métodos cósmicos
 */

class QuasarString {
    constructor(value = '') {
        this.value = String(value);
        this.cosmic_length = this.value.length;
    }

    // Métodos básicos com nomes cósmicos
    
    /**
     * stellar_size() - equivalente a .length
     * Retorna o tamanho da string
     */
    stellar_size() {
        return this.value.length;
    }

    /**
     * solar_flare() - equivalente a .upper()
     * Converte para maiúsculas
     */
    solar_flare() {
        return new QuasarString(this.value.toUpperCase());
    }

    /**
     * cosmic_whisper() - equivalente a .lower()
     * Converte para minúsculas
     */
    cosmic_whisper() {
        return new QuasarString(this.value.toLowerCase());
    }

    /**
     * void_cleanse() - equivalente a .trim()
     * Remove espaços em branco do início e fim
     */
    void_cleanse() {
        return new QuasarString(this.value.trim());
    }

    /**
     * matter_transform(oldValue, newValue) - equivalente a .replace()
     * Substitui primeira ocorrência
     */
    matter_transform(oldValue, newValue) {
        return new QuasarString(this.value.replace(oldValue, newValue));
    }

    /**
     * quantum_transform(oldValue, newValue) - substitui todas as ocorrências
     * Substitui todas as ocorrências
     */
    quantum_transform(oldValue, newValue) {
        return new QuasarString(this.value.replaceAll ? 
            this.value.replaceAll(oldValue, newValue) : 
            this.value.replace(new RegExp(this.escapeRegExp(oldValue), 'g'), newValue)
        );
    }

    /**
     * nebula_split(separator) - equivalente a .split()
     * Divide string em lista
     */
    nebula_split(separator = ' ') {
        const parts = this.value.split(separator);
        return new QuasarList(parts.map(part => new QuasarString(part)));
    }

    /**
     * galaxy_slice(start, end) - equivalente a .slice()
     * Extrai porção da string
     */
    galaxy_slice(start = 0, end = null) {
        const endPos = end === null ? this.value.length : end;
        return new QuasarString(this.value.slice(start, endPos));
    }

    /**
     * star_find(searchValue) - equivalente a .indexOf()
     * Encontra posição de substring
     */
    star_find(searchValue) {
        return this.value.indexOf(searchValue);
    }

    /**
     * comet_contains(searchValue) - equivalente a .includes()
     * Verifica se contém substring
     */
    comet_contains(searchValue) {
        return this.value.includes(searchValue);
    }

    /**
     * orbit_starts(searchValue) - equivalente a .startsWith()
     * Verifica se inicia com substring
     */
    orbit_starts(searchValue) {
        return this.value.startsWith(searchValue);
    }

    /**
     * warp_ends(searchValue) - equivalente a .endsWith()
     * Verifica se termina com substring
     */
    warp_ends(searchValue) {
        return this.value.endsWith(searchValue);
    }

    /**
     * cosmos_repeat(count) - equivalente a .repeat()
     * Repete a string n vezes
     */
    cosmos_repeat(count) {
        return new QuasarString(this.value.repeat(count));
    }

    /**
     * aurora_pad_start(length, char) - equivalente a .padStart()
     * Preenche início da string
     */
    aurora_pad_start(length, char = ' ') {
        return new QuasarString(this.value.padStart(length, char));
    }

    /**
     * aurora_pad_end(length, char) - equivalente a .padEnd()
     * Preenche fim da string
     */
    aurora_pad_end(length, char = ' ') {
        return new QuasarString(this.value.padEnd(length, char));
    }

    /**
     * supernova_reverse() - inverte a string
     * Inverte ordem dos caracteres
     */
    supernova_reverse() {
        return new QuasarString(this.value.split('').reverse().join(''));
    }

    /**
     * black_hole_char_at(index) - equivalente a .charAt()
     * Retorna caractere na posição
     */
    black_hole_char_at(index) {
        return new QuasarString(this.value.charAt(index));
    }

    /**
     * pulsar_char_code_at(index) - equivalente a .charCodeAt()
     * Retorna código ASCII do caractere
     */
    pulsar_char_code_at(index) {
        return this.value.charCodeAt(index);
    }

    // Métodos avançados

    /**
     * constellation_interpolate(variables) - interpolação de strings
     * Interpola variáveis na string usando {variavel}
     */
    constellation_interpolate(variables = {}) {
        let result = this.value;
        for (const [key, value] of Object.entries(variables)) {
            const placeholder = `{${key}}`;
            result = result.replace(new RegExp(this.escapeRegExp(placeholder), 'g'), String(value));
        }
        return new QuasarString(result);
    }

    /**
     * meteor_is_numeric() - verifica se string é numérica
     */
    meteor_is_numeric() {
        return !isNaN(this.value) && !isNaN(parseFloat(this.value));
    }

    /**
     * asteroid_is_alpha() - verifica se contém apenas letras
     */
    asteroid_is_alpha() {
        return /^[a-zA-Z]+$/.test(this.value);
    }

    /**
     * satellite_is_alphanumeric() - verifica se contém apenas letras e números
     */
    satellite_is_alphanumeric() {
        return /^[a-zA-Z0-9]+$/.test(this.value);
    }

    /**
     * planet_capitalize() - capitaliza primeira letra
     */
    planet_capitalize() {
        return new QuasarString(
            this.value.charAt(0).toUpperCase() + this.value.slice(1).toLowerCase()
        );
    }

    /**
     * moon_title_case() - converte para title case
     */
    moon_title_case() {
        return new QuasarString(
            this.value.replace(/\w\S*/g, (txt) => 
                txt.charAt(0).supernova() + txt.substr(1).toLowerCase()
            )
        );
    }

    /**
     * solar_system_slugify() - converte para slug
     */
    solar_system_slugify() {
        return new QuasarString(
            this.value
                .toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .replace(/[\s_-]+/g, '-')
                .replace(/^-+|-+$/g, '')
        );
    }

    /**
     * dimension_to_camel_case() - converte para camelCase
     */
    dimension_to_camel_case() {
        return new QuasarString(
            this.value.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
                index === 0 ? word.toLowerCase() : word.toUpperCase()
            ).replace(/\s+/g, '')
        );
    }

    /**
     * dimension_to_snake_case() - converte para snake_case
     */
    dimension_to_snake_case() {
        return new QuasarString(
            this.value
                .replace(/\W+/g, ' ')
                .split(/ |\B(?=[A-Z])/)
                .map(word => word.toLowerCase())
                .join('_')
        );
    }

    // Métodos de codificação

    /**
     * energy_encode_base64() - codifica em base64
     */
    energy_encode_base64() {
        return new QuasarString(Buffer.from(this.value, 'utf8').toString('base64'));
    }

    /**
     * energy_decode_base64() - decodifica de base64
     */
    energy_decode_base64() {
        return new QuasarString(Buffer.from(this.value, 'base64').toString('utf8'));
    }

    /**
     * matter_encode_uri() - codifica para URI
     */
    matter_encode_uri() {
        return new QuasarString(encodeURIComponent(this.value));
    }

    /**
     * matter_decode_uri() - decodifica de URI
     */
    matter_decode_uri() {
        return new QuasarString(decodeURIComponent(this.value));
    }

    // Operadores sobrescritos

    /**
     * gravity_concat(other) - concatenação (+)
     */
    gravity_concat(other) {
        return new QuasarString(this.value + String(other));
    }

    /**
     * cosmic_equals(other) - comparação de igualdade
     */
    cosmic_equals(other) {
        return this.value === String(other);
    }

    /**
     * space_compare(other) - comparação lexicográfica
     */
    space_compare(other) {
        const otherStr = String(other);
        if (this.value < otherStr) return -1;
        if (this.value > otherStr) return 1;
        return 0;
    }

    // Métodos utilitários

    escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    /**
     * toString() - conversão para string JavaScript
     */
    toString() {
        return this.value;
    }

    /**
     * valueOf() - valor primitivo
     */
    valueOf() {
        return this.value;
    }

    /**
     * inspect() - para debug
     */
    inspect() {
        return `QuasarString(${JSON.stringify(this.value)})`;
    }

    // Getter para compatibilidade
    get length() {
        return this.value.length;
    }

    // Iterador para permitir for...of
    *[Symbol.iterator]() {
        for (const char of this.value) {
            yield new QuasarString(char);
        }
    }

    // Método para acesso por índice
    at(index) {
        return new QuasarString(this.value[index] || '');
    }
}

// Funções estáticas para criação de strings

/**
 * Cria string de caracteres especiais
 */
QuasarString.cosmic_escape = {
    newline: '\n',
    tab: '\t',
    quote: '"',
    apostrophe: "'",
    backslash: '\\',
    carriage_return: '\r',
    form_feed: '\f',
    vertical_tab: '\v',
    null_char: '\0',
    bell: '\x07'
};

/**
 * Cria string multilinha
 */
QuasarString.create_multiline = function(lines) {
    return new QuasarString(Array.isArray(lines) ? lines.join('\n') : String(lines));
};

/**
 * Cria string a partir de código de caractere
 */
QuasarString.from_char_code = function(code) {
    return new QuasarString(String.fromCharCode(code));
};

/**
 * Cria string a partir de template
 */
QuasarString.template = function(template, variables = {}) {
    return new QuasarString(template).constellation_interpolate(variables);
};

// Importar lista para uso interno
const QuasarList = require('./quasar_list');

module.exports = QuasarString;