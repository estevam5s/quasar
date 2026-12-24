/**
 * Quasar XML Module
 * Biblioteca completa de parser e serializer XML para a linguagem Quasar
 */

const { QuasarCallable } = require('../../runtime/runtime');

// === PARSER XML SIMPLES ===
class SimpleXMLParser {
    constructor() {
        this.pos = 0;
        this.text = '';
    }

    parse(xmlString) {
        this.text = xmlString.trim();
        this.pos = 0;
        
        // Skip XML declaration
        if (this.text.startsWith('<?xml')) {
            const end = this.text.indexOf('?>');
            if (end !== -1) {
                this.pos = end + 2;
            }
        }
        
        return this.parseElement();
    }

    parseElement() {
        this.skipWhitespace();
        
        if (this.current() !== '<') {
            throw new Error('Expected <');
        }
        
        this.advance(); // skip <
        
        // Parse tag name
        const tagName = this.parseTagName();
        
        // Parse attributes
        const attributes = this.parseAttributes();
        
        this.skipWhitespace();
        
        // Check for self-closing tag
        if (this.current() === '/' && this.peek() === '>') {
            this.advance(); // skip /
            this.advance(); // skip >
            
            return {
                tag: tagName,
                attributes: attributes,
                children: [],
                text: null
            };
        }
        
        if (this.current() !== '>') {
            throw new Error('Expected >');
        }
        
        this.advance(); // skip >
        
        // Parse content
        const children = [];
        let text = '';
        
        while (this.pos < this.text.length) {
            this.skipWhitespace();
            
            if (this.current() === '<') {
                if (this.peek() === '/') {
                    // End tag
                    break;
                } else {
                    // Child element
                    children.push(this.parseElement());
                }
            } else {
                // Text content
                text += this.parseText();
            }
        }
        
        // Parse end tag
        if (this.current() === '<' && this.peek() === '/') {
            this.advance(); // skip <
            this.advance(); // skip /
            
            const endTagName = this.parseTagName();
            if (endTagName !== tagName) {
                throw new Error(`Mismatched tags: ${tagName} vs ${endTagName}`);
            }
            
            this.skipWhitespace();
            if (this.current() !== '>') {
                throw new Error('Expected >');
            }
            this.advance(); // skip >
        }
        
        return {
            tag: tagName,
            attributes: attributes,
            children: children,
            text: text.trim() || null
        };
    }

    parseTagName() {
        let name = '';
        while (this.pos < this.text.length && /[a-zA-Z0-9_-:]/.test(this.current())) {
            name += this.current();
            this.advance();
        }
        return name;
    }

    parseAttributes() {
        const attributes = {};
        
        while (this.pos < this.text.length) {
            this.skipWhitespace();
            
            if (this.current() === '>' || this.current() === '/' || this.pos >= this.text.length) {
                break;
            }
            
            const name = this.parseTagName();
            this.skipWhitespace();
            
            if (this.current() !== '=') {
                attributes[name] = true;
                continue;
            }
            
            this.advance(); // skip =
            this.skipWhitespace();
            
            const quote = this.current();
            if (quote !== '"' && quote !== "'") {
                throw new Error('Expected quote');
            }
            
            this.advance(); // skip opening quote
            
            let value = '';
            while (this.pos < this.text.length && this.current() !== quote) {
                value += this.current();
                this.advance();
            }
            
            if (this.current() !== quote) {
                throw new Error('Unterminated attribute value');
            }
            
            this.advance(); // skip closing quote
            attributes[name] = value;
        }
        
        return attributes;
    }

    parseText() {
        let text = '';
        while (this.pos < this.text.length && this.current() !== '<') {
            text += this.current();
            this.advance();
        }
        return text;
    }

    current() {
        return this.pos < this.text.length ? this.text[this.pos] : '';
    }

    peek() {
        return this.pos + 1 < this.text.length ? this.text[this.pos + 1] : '';
    }

    advance() {
        this.pos++;
    }

    skipWhitespace() {
        while (this.pos < this.text.length && /\s/.test(this.current())) {
            this.advance();
        }
    }
}

// === SERIALIZER XML ===
class SimpleXMLSerializer {
    serialize(obj, rootTag = 'root') {
        if (typeof obj === 'object' && obj !== null && obj.tag) {
            return this.serializeElement(obj);
        } else {
            return this.serializeElement({
                tag: rootTag,
                attributes: {},
                children: [],
                text: typeof obj === 'string' ? obj : JSON.stringify(obj)
            });
        }
    }

    serializeElement(element, indent = 0) {
        const spaces = '  '.repeat(indent);
        let xml = `${spaces}<${element.tag}`;
        
        // Add attributes
        for (const [key, value] of Object.entries(element.attributes || {})) {
            xml += ` ${key}="${this.escapeXml(String(value))}"`;
        }
        
        if (!element.children || element.children.length === 0) {
            if (element.text) {
                xml += `>${this.escapeXml(element.text)}</${element.tag}>`;
            } else {
                xml += '/>';
            }
        } else {
            xml += '>\n';
            
            // Add children
            for (const child of element.children) {
                if (typeof child === 'string') {
                    xml += `${'  '.repeat(indent + 1)}${this.escapeXml(child)}\n`;
                } else {
                    xml += this.serializeElement(child, indent + 1) + '\n';
                }
            }
            
            xml += `${spaces}</${element.tag}>`;
        }
        
        return xml;
    }

    escapeXml(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;');
    }
}

// === FUNÇÕES XML PARA QUASAR ===

class XmlParseFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const xmlString = args[0];
        if (typeof xmlString !== 'string') {
            throw new Error("xmlParse() requires a string");
        }
        
        try {
            const parser = new SimpleXMLParser();
            return parser.parse(xmlString);
        } catch (error) {
            throw new Error(`XML parse error: ${error.message}`);
        }
    }
    toString() { return "<native fn xmlParse>"; }
}

class XmlStringifyFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const obj = args[0];
        const rootTag = args[1] || 'root';
        
        try {
            const serializer = new SimpleXMLSerializer();
            return serializer.serialize(obj, rootTag);
        } catch (error) {
            throw new Error(`XML stringify error: ${error.message}`);
        }
    }
    toString() { return "<native fn xmlStringify>"; }
}

class XmlValidateFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const xmlString = args[0];
        if (typeof xmlString !== 'string') return false;
        
        try {
            const parser = new SimpleXMLParser();
            parser.parse(xmlString);
            return true;
        } catch (error) {
            return false;
        }
    }
    toString() { return "<native fn xmlValidate>"; }
}

class XmlQueryFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const element = args[0];
        const selector = args[1];
        
        if (typeof selector !== 'string') {
            throw new Error("xmlQuery() requires selector as string");
        }
        
        return this.querySelector(element, selector);
    }
    
    querySelector(element, selector) {
        if (!element || typeof element !== 'object') return null;
        
        // Simple selector: tag name
        if (element.tag === selector) {
            return element;
        }
        
        // Search in children
        if (element.children) {
            for (const child of element.children) {
                if (typeof child === 'object') {
                    const result = this.querySelector(child, selector);
                    if (result) return result;
                }
            }
        }
        
        return null;
    }
    
    toString() { return "<native fn xmlQuery>"; }
}

module.exports = {
    name: 'xml',
    version: '1.0.0',
    description: 'XML parser and serializer library for Quasar',
    
    functions: {
        'xmlParse': XmlParseFunction,
        'xmlStringify': XmlStringifyFunction,
        'xmlValidate': XmlValidateFunction,
        'xmlQuery': XmlQueryFunction
    }
};