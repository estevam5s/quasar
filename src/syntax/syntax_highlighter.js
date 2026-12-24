/**
 * Quasar Syntax Highlighter
 * Sistema de destacamento de sintaxe para linguagem Quasar
 */

const { TokenType } = require('../lexer/tokens');

class QuasarSyntaxHighlighter {
    constructor(options = {}) {
        this.options = {
            theme: 'cosmic', // cosmic, dark, light, neon, galaxy
            outputFormat: 'ansi', // ansi, html, terminal, vscode
            enableColors: true,
            highlightStrings: true,
            highlightComments: true,
            highlightNumbers: true,
            customColors: {},
            ...options
        };
        
        this.themes = this.initializeThemes();
        this.currentTheme = this.themes[this.options.theme] || this.themes.cosmic;
    }

    /**
     * Inicializa temas de cores
     */
    initializeThemes() {
        return {
            cosmic: {
                // Palavras-chave principais (cósmicas)
                keywords: {
                    control: '\x1b[35m',      // Magenta - nebula, comet, void, spin
                    declaration: '\x1b[36m',  // Cyan - star, orbit, galaxy
                    function: '\x1b[33m',     // Yellow - emit, warp
                    exception: '\x1b[31m',    // Red - nova, eclipse, cosmos
                    import: '\x1b[32m',       // Green - quantum, dimension
                    database: '\x1b[34m',     // Blue - constellation, pulsar, etc
                    modifier: '\x1b[37m',     // White - public, private, etc
                },
                literals: {
                    string: '\x1b[92m',       // Light green
                    number: '\x1b[96m',       // Light cyan
                    boolean: '\x1b[95m',      // Light magenta
                    null: '\x1b[90m',         // Gray
                },
                symbols: {
                    operators: '\x1b[93m',    // Light yellow
                    punctuation: '\x1b[37m',  // White
                    brackets: '\x1b[91m',     // Light red
                },
                other: {
                    comments: '\x1b[90m',     // Gray
                    identifiers: '\x1b[97m',  // Bright white
                    reset: '\x1b[0m'          // Reset
                }
            },
            
            dark: {
                keywords: {
                    control: '\x1b[35m',
                    declaration: '\x1b[36m', 
                    function: '\x1b[33m',
                    exception: '\x1b[31m',
                    import: '\x1b[32m',
                    database: '\x1b[34m',
                    modifier: '\x1b[37m',
                },
                literals: {
                    string: '\x1b[32m',
                    number: '\x1b[36m',
                    boolean: '\x1b[35m',
                    null: '\x1b[90m',
                },
                symbols: {
                    operators: '\x1b[33m',
                    punctuation: '\x1b[37m',
                    brackets: '\x1b[31m',
                },
                other: {
                    comments: '\x1b[90m',
                    identifiers: '\x1b[37m',
                    reset: '\x1b[0m'
                }
            },
            
            neon: {
                keywords: {
                    control: '\x1b[95m',      // Bright magenta
                    declaration: '\x1b[96m',  // Bright cyan
                    function: '\x1b[93m',     // Bright yellow
                    exception: '\x1b[91m',    // Bright red
                    import: '\x1b[92m',       // Bright green
                    database: '\x1b[94m',     // Bright blue
                    modifier: '\x1b[97m',     // Bright white
                },
                literals: {
                    string: '\x1b[92m',
                    number: '\x1b[96m',
                    boolean: '\x1b[95m',
                    null: '\x1b[90m',
                },
                symbols: {
                    operators: '\x1b[93m',
                    punctuation: '\x1b[97m',
                    brackets: '\x1b[91m',
                },
                other: {
                    comments: '\x1b[90m',
                    identifiers: '\x1b[97m',
                    reset: '\x1b[0m'
                }
            },
            
            galaxy: {
                keywords: {
                    control: '\x1b[38;5;129m',    // Purple
                    declaration: '\x1b[38;5;51m', // Bright cyan
                    function: '\x1b[38;5;226m',   // Bright yellow
                    exception: '\x1b[38;5;196m',  // Bright red
                    import: '\x1b[38;5;46m',      // Bright green
                    database: '\x1b[38;5;21m',    // Blue
                    modifier: '\x1b[38;5;255m',   // White
                },
                literals: {
                    string: '\x1b[38;5;82m',      // Light green
                    number: '\x1b[38;5;123m',     // Light blue
                    boolean: '\x1b[38;5;213m',    // Pink
                    null: '\x1b[38;5;240m',       // Gray
                },
                symbols: {
                    operators: '\x1b[38;5;220m',  // Gold
                    punctuation: '\x1b[38;5;255m',
                    brackets: '\x1b[38;5;208m',   // Orange
                },
                other: {
                    comments: '\x1b[38;5;240m',
                    identifiers: '\x1b[38;5;255m',
                    reset: '\x1b[0m'
                }
            }
        };
    }

    /**
     * Mapeia tokens para categorias de cores
     */
    getTokenColorCategory(tokenType) {
        const controlKeywords = [
            TokenType.NEBULA, TokenType.COMET, TokenType.VOID, 
            TokenType.SPIN, TokenType.FOREACH, TokenType.MATCH,
            TokenType.CASE, TokenType.DEFAULT, TokenType.BREAK, TokenType.CONTINUE
        ];
        
        const declarationKeywords = [
            TokenType.STAR, TokenType.ORBIT, TokenType.GALAXY, 
            TokenType.INTERFACE, TokenType.ABSTRACT
        ];
        
        const functionKeywords = [
            TokenType.EMIT, TokenType.WARP
        ];
        
        const exceptionKeywords = [
            TokenType.NOVA, TokenType.ECLIPSE, TokenType.COSMOS
        ];
        
        const importKeywords = [
            TokenType.QUANTUM, TokenType.DIMENSION
        ];
        
        const databaseKeywords = [
            TokenType.CONSTELLATION, TokenType.PULSAR, TokenType.SUPERNOVA,
            TokenType.BLACKHOLE, TokenType.METEORITE, TokenType.ASTEROID,
            TokenType.COMET_TAIL, TokenType.NEBULA_DUST, TokenType.STARFIELD,
            TokenType.COSMOS_FROM, TokenType.UNIVERSE_WHERE, TokenType.GALACTIC_ORDER,
            TokenType.DIMENSION_LIMIT, TokenType.GALAXY_MODEL, TokenType.SOLAR_SYSTEM,
            TokenType.PLANET_CREATE, TokenType.MOON_FIND, TokenType.STAR_FIND_ALL,
            TokenType.ORBIT_UPDATE, TokenType.VOID_DELETE, TokenType.GRAVITY_COUNT
        ];
        
        const modifierKeywords = [
            TokenType.PUBLIC, TokenType.PRIVATE, TokenType.PROTECTED,
            TokenType.SELF, TokenType.SUPER
        ];
        
        if (controlKeywords.includes(tokenType)) return 'control';
        if (declarationKeywords.includes(tokenType)) return 'declaration';
        if (functionKeywords.includes(tokenType)) return 'function';
        if (exceptionKeywords.includes(tokenType)) return 'exception';
        if (importKeywords.includes(tokenType)) return 'import';
        if (databaseKeywords.includes(tokenType)) return 'database';
        if (modifierKeywords.includes(tokenType)) return 'modifier';
        
        // Literais
        if (tokenType === TokenType.STRING) return 'string';
        if (tokenType === TokenType.NUMBER) return 'number';
        if ([TokenType.ENERGY, TokenType.MATTER].includes(tokenType)) return 'boolean';
        if (tokenType === TokenType.SPACE) return 'null';
        
        // Símbolos
        const operators = [
            TokenType.PLUS, TokenType.MINUS, TokenType.STAR_OP, TokenType.SLASH,
            TokenType.POWER, TokenType.MODULO, TokenType.EQUAL, TokenType.NOT_EQUAL,
            TokenType.LESS, TokenType.LESS_EQUAL, TokenType.GREATER, TokenType.GREATER_EQUAL,
            TokenType.AND, TokenType.OR, TokenType.NOT, TokenType.ASSIGN,
            TokenType.PLUS_ASSIGN, TokenType.MINUS_ASSIGN
        ];
        
        const brackets = [
            TokenType.LEFT_PAREN, TokenType.RIGHT_PAREN,
            TokenType.LEFT_BRACKET, TokenType.RIGHT_BRACKET,
            TokenType.LEFT_BRACE, TokenType.RIGHT_BRACE
        ];
        
        const punctuation = [
            TokenType.COMMA, TokenType.DOT, TokenType.COLON,
            TokenType.ARROW, TokenType.LAMBDA
        ];
        
        if (operators.includes(tokenType)) return 'operators';
        if (brackets.includes(tokenType)) return 'brackets';
        if (punctuation.includes(tokenType)) return 'punctuation';
        
        return 'identifiers';
    }

    /**
     * Destaca sintaxe de código Quasar
     */
    highlight(code, options = {}) {
        const opts = { ...this.options, ...options };
        
        if (!opts.enableColors) return code;
        
        try {
            const Lexer = require('../lexer/lexer');
            const lexer = new Lexer(code);
            const tokens = lexer.scanTokens();
            
            return this.highlightFromTokens(tokens, code, opts);
            
        } catch (error) {
            console.warn('Tokenização falhou, aplicando highlight básico:', error.message);
            return this.basicHighlight(code, opts);
        }
    }

    /**
     * Highlight baseado em tokens
     */
    highlightFromTokens(tokens, originalCode, options) {
        const lines = originalCode.split('\n');
        const result = [];
        
        // Mapear tokens por linha
        const tokensByLine = this.mapTokensByLine(tokens);
        
        for (let lineNum = 0; lineNum < lines.length; lineNum++) {
            const line = lines[lineNum];
            const lineTokens = tokensByLine[lineNum + 1] || [];
            
            if (lineTokens.length === 0) {
                // Linha sem tokens (vazia ou só comentário)
                result.push(this.highlightLine(line));
            } else {
                result.push(this.highlightLineWithTokens(line, lineTokens));
            }
        }
        
        return result.join('\n');
    }

    /**
     * Mapeia tokens por linha
     */
    mapTokensByLine(tokens) {
        const tokensByLine = {};
        
        tokens.forEach(token => {
            if (!tokensByLine[token.line]) {
                tokensByLine[token.line] = [];
            }
            tokensByLine[token.line].push(token);
        });
        
        return tokensByLine;
    }

    /**
     * Destaca uma linha com tokens
     */
    highlightLineWithTokens(line, tokens) {
        let result = '';
        let currentPos = 0;
        
        // Ordenar tokens por posição (assumindo que lexeme está correto)
        tokens.sort((a, b) => {
            const aPos = line.indexOf(a.lexeme, currentPos);
            const bPos = line.indexOf(b.lexeme, currentPos);
            return aPos - bPos;
        });
        
        tokens.forEach(token => {
            if (token.type === TokenType.EOF) return;
            
            const tokenStart = line.indexOf(token.lexeme, currentPos);
            
            if (tokenStart >= 0) {
                // Adicionar texto antes do token (sem highlight)
                if (tokenStart > currentPos) {
                    result += line.substring(currentPos, tokenStart);
                }
                
                // Adicionar token com highlight
                const category = this.getTokenColorCategory(token.type);
                const color = this.getColorForCategory(category);
                result += color + token.lexeme + this.currentTheme.other.reset;
                
                currentPos = tokenStart + token.lexeme.length;
            }
        });
        
        // Adicionar resto da linha
        if (currentPos < line.length) {
            result += line.substring(currentPos);
        }
        
        return result;
    }

    /**
     * Destaca linha simples (sem tokens)
     */
    highlightLine(line) {
        const trimmed = line.trim();
        
        if (trimmed.startsWith('#')) {
            // Comentário
            return this.currentTheme.other.comments + line + this.currentTheme.other.reset;
        }
        
        return line;
    }

    /**
     * Obtém cor para categoria
     */
    getColorForCategory(category) {
        // Verificar cores customizadas primeiro
        if (this.options.customColors[category]) {
            return this.options.customColors[category];
        }
        
        // Categorias de palavras-chave
        if (this.currentTheme.keywords[category]) {
            return this.currentTheme.keywords[category];
        }
        
        // Literais
        if (this.currentTheme.literals[category]) {
            return this.currentTheme.literals[category];
        }
        
        // Símbolos
        if (this.currentTheme.symbols[category]) {
            return this.currentTheme.symbols[category];
        }
        
        // Outros
        return this.currentTheme.other[category] || this.currentTheme.other.identifiers;
    }

    /**
     * Highlight básico usando regex (fallback)
     */
    basicHighlight(code, options) {
        let highlighted = code;
        
        // Palavras-chave por categoria
        const keywordPatterns = {
            control: /\b(nebula|comet|void|spin|foreach|match|case|default|break|continue)\b/g,
            declaration: /\b(star|orbit|galaxy|interface|abstract)\b/g,
            function: /\b(emit|warp)\b/g,
            exception: /\b(nova|eclipse|cosmos)\b/g,
            import: /\b(quantum|dimension)\b/g,
            database: /\b(constellation|pulsar|supernova|blackhole|meteorite|asteroid|comet_tail|nebula_dust)\b/g,
            modifier: /\b(public|private|protected|self|super)\b/g
        };
        
        // Aplicar cores para palavras-chave
        Object.entries(keywordPatterns).forEach(([category, pattern]) => {
            const color = this.getColorForCategory(category);
            highlighted = highlighted.replace(pattern, 
                color + '$&' + this.currentTheme.other.reset);
        });
        
        // Strings
        if (options.highlightStrings) {
            highlighted = highlighted.replace(/(["'])((?:\\.|(?!\1)[^\\])*?)\1/g, 
                this.currentTheme.literals.string + '$&' + this.currentTheme.other.reset);
        }
        
        // Números
        if (options.highlightNumbers) {
            highlighted = highlighted.replace(/\b\d+(\.\d+)?\b/g, 
                this.currentTheme.literals.number + '$&' + this.currentTheme.other.reset);
        }
        
        // Comentários
        if (options.highlightComments) {
            highlighted = highlighted.replace(/#.*/g, 
                this.currentTheme.other.comments + '$&' + this.currentTheme.other.reset);
        }
        
        return highlighted;
    }

    /**
     * Gera output HTML
     */
    highlightToHTML(code, options = {}) {
        const htmlOptions = { ...this.options, ...options, outputFormat: 'html' };
        
        // Converter cores ANSI para CSS
        const cssTheme = this.convertThemeToCSS();
        
        let html = `<div class="quasar-code">\n<style>\n${cssTheme}\n</style>\n<pre><code>`;
        
        try {
            const Lexer = require('../lexer/lexer');
            const lexer = new Lexer(code);
            const tokens = lexer.scanTokens();
            
            html += this.highlightToHTMLFromTokens(tokens, code);
            
        } catch (error) {
            html += this.escapeHTML(code);
        }
        
        html += `</code></pre>\n</div>`;
        
        return html;
    }

    /**
     * Converte tema para CSS
     */
    convertThemeToCSS() {
        return `
.quasar-code {
    background-color: #1e1e1e;
    color: #d4d4d4;
    font-family: 'Fira Code', 'Monaco', 'Cascadia Code', monospace;
    font-size: 14px;
    line-height: 1.5;
    padding: 16px;
    border-radius: 8px;
    overflow-x: auto;
}

.quasar-keyword-control { color: #c586c0; font-weight: bold; }
.quasar-keyword-declaration { color: #4ec9b0; font-weight: bold; }
.quasar-keyword-function { color: #dcdcaa; font-weight: bold; }
.quasar-keyword-exception { color: #f44747; font-weight: bold; }
.quasar-keyword-import { color: #4fc1ff; font-weight: bold; }
.quasar-keyword-database { color: #569cd6; font-weight: bold; }
.quasar-keyword-modifier { color: #d4d4d4; font-weight: bold; }

.quasar-string { color: #ce9178; }
.quasar-number { color: #b5cea8; }
.quasar-boolean { color: #569cd6; }
.quasar-null { color: #808080; }

.quasar-operator { color: #d4d4d4; }
.quasar-punctuation { color: #d4d4d4; }
.quasar-bracket { color: #ffd700; }

.quasar-comment { color: #6a9955; font-style: italic; }
.quasar-identifier { color: #9cdcfe; }
        `;
    }

    /**
     * Destaca para HTML usando tokens
     */
    highlightToHTMLFromTokens(tokens, code) {
        const lines = code.split('\n');
        const result = [];
        const tokensByLine = this.mapTokensByLine(tokens);
        
        for (let lineNum = 0; lineNum < lines.length; lineNum++) {
            const line = lines[lineNum];
            const lineTokens = tokensByLine[lineNum + 1] || [];
            
            if (lineTokens.length === 0) {
                result.push(this.escapeHTML(line));
            } else {
                result.push(this.highlightLineToHTML(line, lineTokens));
            }
        }
        
        return result.join('\n');
    }

    /**
     * Destaca linha para HTML
     */
    highlightLineToHTML(line, tokens) {
        let result = '';
        let currentPos = 0;
        
        tokens.sort((a, b) => {
            const aPos = line.indexOf(a.lexeme, currentPos);
            const bPos = line.indexOf(b.lexeme, currentPos);
            return aPos - bPos;
        });
        
        tokens.forEach(token => {
            if (token.type === TokenType.EOF) return;
            
            const tokenStart = line.indexOf(token.lexeme, currentPos);
            
            if (tokenStart >= 0) {
                // Texto antes do token
                if (tokenStart > currentPos) {
                    result += this.escapeHTML(line.substring(currentPos, tokenStart));
                }
                
                // Token com classe CSS
                const category = this.getTokenColorCategory(token.type);
                const cssClass = `quasar-${category.replace('_', '-')}`;
                result += `<span class="${cssClass}">${this.escapeHTML(token.lexeme)}</span>`;
                
                currentPos = tokenStart + token.lexeme.length;
            }
        });
        
        // Resto da linha
        if (currentPos < line.length) {
            result += this.escapeHTML(line.substring(currentPos));
        }
        
        return result;
    }

    /**
     * Escapa HTML
     */
    escapeHTML(text) {
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /**
     * Muda tema
     */
    setTheme(themeName) {
        if (this.themes[themeName]) {
            this.options.theme = themeName;
            this.currentTheme = this.themes[themeName];
            return true;
        }
        return false;
    }

    /**
     * Adiciona tema customizado
     */
    addCustomTheme(name, theme) {
        this.themes[name] = theme;
    }

    /**
     * Lista temas disponíveis
     */
    getAvailableThemes() {
        return Object.keys(this.themes);
    }

    /**
     * Gera preview de tema
     */
    generateThemePreview(themeName) {
        const originalTheme = this.options.theme;
        this.setTheme(themeName);
        
        const sampleCode = `# Exemplo de código Quasar
orbit exemplo_cosmico(nome, idade):
    """Função exemplo com tema ${themeName}"""
    
    nebula idade >= 18:
        emit "Olá " + nome + ", você é maior de idade!"
        star status = energy  # true
    comet:
        emit "Olá " + nome + ", você é menor de idade."
        star status = matter  # false
    
    warp status

# Banco de dados
constellation "database.db"
blackhole "usuarios", {"id": "INTEGER", "nome": "TEXT"}
meteorite "usuarios", {"id": 1, "nome": "João"}

galaxy Pessoa:
    orbit __init__(self, nome):
        self.nome = nome
    
    orbit saudar(self):
        emit f"Olá, eu sou {self.nome}"`;
        
        const highlighted = this.highlight(sampleCode);
        
        // Restaurar tema original
        this.setTheme(originalTheme);
        
        return highlighted;
    }
}

module.exports = QuasarSyntaxHighlighter;