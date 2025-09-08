/**
 * Quasar Language Lexer
 * Análise lexical da linguagem Quasar
 */

const { TokenType, Token } = require('./tokens');

class Lexer {
    constructor(source) {
        this.source = source;
        this.tokens = [];
        this.start = 0;
        this.current = 0;
        this.line = 1;
        this.indentStack = [0]; // Stack de indentação
        this.atLineStart = true;

        // Keywords da linguagem Quasar (cósmicas)
        this.keywords = new Map([
            ['star', TokenType.STAR],
            ['orbit', TokenType.ORBIT],
            ['galaxy', TokenType.GALAXY],
            ['interface', TokenType.INTERFACE],
            ['nebula', TokenType.NEBULA],
            ['comet', TokenType.COMET],
            ['void', TokenType.VOID],
            ['spin', TokenType.SPIN],
            ['warp', TokenType.WARP],
            ['return', TokenType.WARP], // Adicionar 'return' como alias para warp
            ['emit', TokenType.EMIT],
            ['nova', TokenType.NOVA],
            ['eclipse', TokenType.ECLIPSE],
            ['cosmos', TokenType.COSMOS],
            ['quantum', TokenType.QUANTUM],
            ['dimension', TokenType.DIMENSION],
            ['energy', TokenType.ENERGY],
            ['matter', TokenType.MATTER],
            ['space', TokenType.SPACE],
            ['self', TokenType.SELF],
            ['super', TokenType.SUPER],
            ['private', TokenType.PRIVATE],
            ['protected', TokenType.PROTECTED],
            ['public', TokenType.PUBLIC],
            ['abstract', TokenType.ABSTRACT],
            ['and', TokenType.AND],
            ['or', TokenType.OR],
            ['not', TokenType.NOT],
            ['in', TokenType.IN],
            ['match', TokenType.MATCH],
            ['case', TokenType.CASE],
            ['default', TokenType.DEFAULT],
            ['foreach', TokenType.FOREACH],
            ['break', TokenType.BREAK],
            ['continue', TokenType.CONTINUE],
            ['import', TokenType.QUANTUM],
            ['from', TokenType.DIMENSION],
            // Database keywords
            ['constellation', TokenType.CONSTELLATION],
            ['pulsar', TokenType.PULSAR],
            ['supernova', TokenType.SUPERNOVA],
            ['blackhole', TokenType.BLACKHOLE],
            ['meteorite', TokenType.METEORITE],
            ['asteroid', TokenType.ASTEROID],
            ['comet_tail', TokenType.COMET_TAIL],
            ['nebula_dust', TokenType.NEBULA_DUST],
            ['starfield', TokenType.STARFIELD],
            ['cosmos_from', TokenType.COSMOS_FROM],
            ['universe_where', TokenType.UNIVERSE_WHERE],
            ['galactic_order', TokenType.GALACTIC_ORDER],
            ['dimension_limit', TokenType.DIMENSION_LIMIT],
            ['galaxy_model', TokenType.GALAXY_MODEL],
            ['solar_system', TokenType.SOLAR_SYSTEM],
            ['planet_create', TokenType.PLANET_CREATE],
            ['moon_find', TokenType.MOON_FIND],
            ['star_find_all', TokenType.STAR_FIND_ALL],
            ['orbit_update', TokenType.ORBIT_UPDATE],
            ['void_delete', TokenType.VOID_DELETE],
            ['gravity_count', TokenType.GRAVITY_COUNT],
            ['temporal_shift', TokenType.TEMPORAL_SHIFT],
            ['time_warp', TokenType.TIME_WARP],
            ['constellation_sync', TokenType.CONSTELLATION_SYNC]
        ]);
    }

    scanTokens() {
        while (!this.isAtEnd()) {
            this.start = this.current;
            this.scanToken();
        }

        // Adicionar DEDENT para todos os níveis restantes
        while (this.indentStack.length > 1) {
            this.indentStack.pop();
            this.tokens.push(new Token(TokenType.DEDENT, '', null, this.line));
        }

        this.tokens.push(new Token(TokenType.EOF, '', null, this.line));
        return this.tokens;
    }

    isAtEnd() {
        return this.current >= this.source.length;
    }

    scanToken() {
        // Tratar indentação no início de linha
        if (this.atLineStart) {
            this.handleIndentation();
            return;
        }

        const c = this.advance();

        switch (c) {
            case ' ':
            case '\r':
            case '\t':
                // Ignorar whitespace (exceto no início da linha)
                break;
            case '\n':
                this.addToken(TokenType.NEWLINE);
                this.line++;
                this.atLineStart = true;
                break;
            case '#':
                // Comentário - pular até o final da linha
                while (this.peek() != '\n' && !this.isAtEnd()) this.advance();
                break;
            case '/':
                if (this.match('/')) {
                    // Comentário de linha única estilo C++/JavaScript (//)
                    this.singleLineComment();
                } else if (this.match('*')) {
                    // Comentário de múltiplas linhas
                    this.multiLineComment();
                } else {
                    this.addToken(TokenType.SLASH);
                }
                break;
            case '(':
                this.addToken(TokenType.LEFT_PAREN);
                break;
            case ')':
                this.addToken(TokenType.RIGHT_PAREN);
                break;
            case '[':
                this.addToken(TokenType.LEFT_BRACKET);
                break;
            case ']':
                this.addToken(TokenType.RIGHT_BRACKET);
                break;
            case '{':
                this.addToken(TokenType.LEFT_BRACE);
                break;
            case '}':
                this.addToken(TokenType.RIGHT_BRACE);
                break;
            case ',':
                this.addToken(TokenType.COMMA);
                break;
            case '.':
                this.addToken(TokenType.DOT);
                break;
            case ':':
                this.addToken(TokenType.COLON);
                break;
            case '+':
                this.addToken(this.match('=') ? TokenType.PLUS_ASSIGN : TokenType.PLUS);
                break;
            case '-':
                if (this.match('=')) {
                    this.addToken(TokenType.MINUS_ASSIGN);
                } else if (this.match('>')) {
                    this.addToken(TokenType.ARROW);
                } else {
                    this.addToken(TokenType.MINUS);
                }
                break;
            case '%':
                this.addToken(TokenType.MODULO);
                break;
            case '*':
                if (this.match('*')) {
                    this.addToken(TokenType.POWER);
                } else {
                    this.addToken(TokenType.STAR_OP);
                }
                break;
            case '!':
                this.addToken(this.match('=') ? TokenType.NOT_EQUAL : TokenType.NOT);
                break;
            case '=':
                if (this.match('=')) {
                    this.addToken(TokenType.EQUAL);
                } else if (this.match('>')) {
                    this.addToken(TokenType.LAMBDA);
                } else {
                    this.addToken(TokenType.ASSIGN);
                }
                break;
            case '<':
                this.addToken(this.match('=') ? TokenType.LESS_EQUAL : TokenType.LESS);
                break;
            case '>':
                this.addToken(this.match('=') ? TokenType.GREATER_EQUAL : TokenType.GREATER);
                break;
            case '"':
            case "'":
                this.string(c);
                break;
            default:
                if (this.isDigit(c)) {
                    this.number();
                } else if (this.isAlpha(c)) {
                    this.identifier();
                } else {
                    // Skip Unicode characters (like emojis) that we don't handle
                    const charCode = c.charCodeAt(0);
                    if (charCode > 127) {
                        // Skip non-ASCII Unicode character
                        break;
                    }
                    throw new Error(`Unexpected character: ${c} at line ${this.line}`);
                }
                break;
        }
    }

    handleIndentation() {
        let indent = 0;
        
        // Contar espaços/tabs no início da linha
        while (!this.isAtEnd() && (this.peek() === ' ' || this.peek() === '\t')) {
            if (this.peek() === ' ') {
                indent++;
            } else {
                indent += 4; // Tab = 4 espaços
            }
            this.advance();
        }

        // Se linha vazia ou comentário, ignorar indentação
        if (this.isAtEnd() || this.peek() === '\n' || this.peek() === '#') {
            this.atLineStart = false;
            return;
        }

        const currentIndent = this.indentStack[this.indentStack.length - 1];

        if (indent > currentIndent) {
            // Maior indentação - INDENT
            this.indentStack.push(indent);
            this.addToken(TokenType.INDENT);
        } else if (indent < currentIndent) {
            // Menor indentação - DEDENT(s)
            while (this.indentStack.length > 1 && this.indentStack[this.indentStack.length - 1] > indent) {
                this.indentStack.pop();
                this.addToken(TokenType.DEDENT);
            }
            
            if (this.indentStack[this.indentStack.length - 1] !== indent) {
                throw new Error(`Indentation error at line ${this.line}`);
            }
        }

        this.atLineStart = false;
    }

    advance() {
        return this.source.charAt(this.current++);
    }

    match(expected) {
        if (this.isAtEnd()) return false;
        if (this.source.charAt(this.current) !== expected) return false;

        this.current++;
        return true;
    }

    peek() {
        if (this.isAtEnd()) return '\0';
        return this.source.charAt(this.current);
    }

    peekNext() {
        if (this.current + 1 >= this.source.length) return '\0';
        return this.source.charAt(this.current + 1);
    }

    string(quote) {
        let value = '';
        
        while (this.peek() !== quote && !this.isAtEnd()) {
            if (this.peek() === '\\') {
                // Handle escape sequences
                this.advance(); // Consume backslash
                
                if (this.isAtEnd()) {
                    throw new Error(`Unterminated string at line ${this.line}: unexpected end after backslash`);
                }
                
                const escaped = this.peek();
                this.advance(); // Consume escaped character
                
                switch (escaped) {
                    case 'n': value += '\n'; break;
                    case 't': value += '\t'; break;
                    case 'r': value += '\r'; break;
                    case '\\': value += '\\'; break;
                    case '\'': value += '\''; break;
                    case '"': value += '"'; break;
                    case 'b': value += '\b'; break;
                    case 'f': value += '\f'; break;
                    case 'v': value += '\v'; break;
                    case '0': value += '\0'; break;
                    case 'a': value += '\x07'; break; // Bell character
                    
                    case 'x': {
                        // Hexadecimal escape: \xNN
                        const hex = this.source.substring(this.current, this.current + 2);
                        if (hex.length !== 2 || !/^[0-9A-Fa-f]{2}$/.test(hex)) {
                            throw new Error(`Invalid hexadecimal escape sequence \\x${hex} at line ${this.line}`);
                        }
                        this.current += 2; // Consume hex digits
                        value += String.fromCharCode(parseInt(hex, 16));
                        break;
                    }
                    
                    case 'u': {
                        // Unicode escape: \uNNNN
                        const unicode = this.source.substring(this.current, this.current + 4);
                        if (unicode.length !== 4 || !/^[0-9A-Fa-f]{4}$/.test(unicode)) {
                            throw new Error(`Invalid unicode escape sequence \\u${unicode} at line ${this.line}`);
                        }
                        this.current += 4; // Consume unicode digits
                        value += String.fromCharCode(parseInt(unicode, 16));
                        break;
                    }
                    
                    case 'U': {
                        // Extended Unicode escape: \U00NNNNNN
                        const extUnicode = this.source.substring(this.current, this.current + 8);
                        if (extUnicode.length !== 8 || !/^[0-9A-Fa-f]{8}$/.test(extUnicode)) {
                            throw new Error(`Invalid extended unicode escape sequence \\U${extUnicode} at line ${this.line}`);
                        }
                        this.current += 8; // Consume unicode digits
                        const codePoint = parseInt(extUnicode, 16);
                        if (codePoint > 0x10FFFF) {
                            throw new Error(`Unicode code point \\U${extUnicode} is too large at line ${this.line}`);
                        }
                        value += String.fromCodePoint(codePoint);
                        break;
                    }
                    
                    default:
                        // Unknown escape sequence, treat literally
                        value += escaped;
                        break;
                }
            } else {
                if (this.peek() === '\n') this.line++;
                value += this.peek();
                this.advance();
            }
        }

        if (this.isAtEnd()) {
            throw new Error(`Unterminated string at line ${this.line}`);
        }

        // Closing quote
        this.advance();

        this.addToken(TokenType.STRING, value);
    }

    number() {
        while (this.isDigit(this.peek())) this.advance();

        // Look for decimal part
        if (this.peek() === '.' && this.isDigit(this.peekNext())) {
            this.advance(); // Consume the '.'
            while (this.isDigit(this.peek())) this.advance();
        }

        // Look for scientific notation (e/E)
        const nextChar = this.peek();
        if (nextChar === 'e' || nextChar === 'E') {
            this.advance(); // Consume 'e' or 'E'
            
            // Check for optional + or - sign
            const sign = this.peek();
            if (sign === '+' || sign === '-') {
                this.advance(); // Consume sign
            }
            
            // Must have digits after e/E
            if (!this.isDigit(this.peek())) {
                throw new Error(`Invalid scientific notation at line ${this.line}: missing exponent digits`);
            }
            
            while (this.isDigit(this.peek())) this.advance();
        }

        const text = this.source.substring(this.start, this.current);
        const value = parseFloat(text);
        
        if (isNaN(value)) {
            throw new Error(`Invalid number format '${text}' at line ${this.line}`);
        }
        
        this.addToken(TokenType.NUMBER, value);
    }

    identifier() {
        while (this.isAlphaNumeric(this.peek())) this.advance();

        const text = this.source.substring(this.start, this.current);
        const type = this.keywords.get(text) || TokenType.IDENTIFIER;
        
        let literal = null;
        if (type === TokenType.ENERGY) literal = true;
        if (type === TokenType.MATTER) literal = false;
        if (type === TokenType.SPACE) literal = null;

        this.addToken(type, literal);
    }

    isDigit(c) {
        return c >= '0' && c <= '9';
    }

    isAlpha(c) {
        return (c >= 'a' && c <= 'z') ||
               (c >= 'A' && c <= 'Z') ||
               c === '_' ||
               /[À-ÿ]/.test(c);  // Support accented characters
    }

    isAlphaNumeric(c) {
        return this.isAlpha(c) || this.isDigit(c);
    }

    addToken(type, literal = null) {
        const text = this.source.substring(this.start, this.current);
        this.tokens.push(new Token(type, text, literal, this.line));
    }

    singleLineComment() {
        // Comentário de linha única (//) - pular até o final da linha
        while (this.peek() != '\n' && !this.isAtEnd()) {
            this.advance();
        }
    }

    multiLineComment() {
        while (!this.isAtEnd()) {
            if (this.peek() === '*' && this.peekNext() === '/') {
                // Fim do comentário
                this.advance(); // Consume '*'
                this.advance(); // Consume '/'
                return;
            }
            
            if (this.peek() === '\n') {
                this.line++;
            }
            
            this.advance();
        }
        
        throw new Error(`Unterminated comment at line ${this.line}`);
    }
}

module.exports = Lexer;
