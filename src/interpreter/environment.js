/**
 * Quasar Language Environment
 * Manages variable scoping and binding
 */

class Environment {
    constructor(enclosing = null) {
        this.enclosing = enclosing;
        this.values = new Map();
    }

    define(name, value) {
        const varName = typeof name === 'string' ? name : name.lexeme;
        this.values.set(varName, value);
    }

    get(name) {
        const varName = typeof name === 'string' ? name : name.lexeme;
        
        if (this.values.has(varName)) {
            return this.values.get(varName);
        }

        if (this.enclosing !== null) {
            return this.enclosing.get(varName);
        }

        throw new Error(`Undefined variable '${varName}'.`);
    }

    assign(name, value) {
        const varName = typeof name === 'string' ? name : name.lexeme;
        
        if (this.values.has(varName)) {
            this.values.set(varName, value);
            return;
        }

        if (this.enclosing !== null) {
            this.enclosing.assign(varName, value);
            return;
        }

        throw new Error(`Undefined variable '${varName}'.`);
    }

    ancestor(distance) {
        let environment = this;
        for (let i = 0; i < distance; i++) {
            environment = environment.enclosing;
        }
        return environment;
    }

    getAt(distance, name) {
        const varName = typeof name === 'string' ? name : name.lexeme;
        return this.ancestor(distance).values.get(varName);
    }

    assignAt(distance, name, value) {
        const varName = typeof name === 'string' ? name : name.lexeme;
        this.ancestor(distance).values.set(varName, value);
    }
}

module.exports = Environment;
