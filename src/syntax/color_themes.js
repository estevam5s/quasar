/**
 * Quasar Color Themes
 * Sistema avançado de temas de cores para linguagem Quasar
 */

class QuasarColorThemes {
    constructor() {
        this.themes = this.initializeThemes();
        this.activeTheme = 'cosmic';
    }

    /**
     * Inicializa todos os temas disponíveis
     */
    initializeThemes() {
        return {
            cosmic: this.createCosmicTheme(),
            dark: this.createDarkTheme(),
            light: this.createLightTheme(),
            neon: this.createNeonTheme(),
            galaxy: this.createGalaxyTheme(),
            nebula: this.createNebulaTheme(),
            solar: this.createSolarTheme(),
            matrix: this.createMatrixTheme(),
            aurora: this.createAuroraTheme(),
            midnight: this.createMidnightTheme()
        };
    }

    /**
     * Tema Cósmico (padrão)
     */
    createCosmicTheme() {
        return {
            name: 'Cosmic',
            description: 'Tema padrão inspirado no cosmos',
            background: '#0a0e27',
            foreground: '#e4e8ff',
            
            // Cores ANSI
            ansi: {
                keywords: {
                    control: '\x1b[35m',      // Magenta - nebula, comet, void, spin
                    declaration: '\x1b[36m',  // Cyan - star, orbit, galaxy
                    function: '\x1b[33m',     // Yellow - emit, warp
                    exception: '\x1b[31m',    // Red - nova, eclipse, cosmos
                    import: '\x1b[32m',       // Green - quantum, dimension
                    database: '\x1b[34m',     // Blue - constellation, pulsar
                    modifier: '\x1b[37m',     // White - public, private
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
                    reset: '\x1b[0m'
                }
            },
            
            // Cores CSS/HTML
            css: {
                keywords: {
                    control: '#c586c0',       // Roxo claro
                    declaration: '#4ec9b0',   // Turquesa
                    function: '#dcdcaa',      // Amarelo claro
                    exception: '#f44747',     // Vermelho
                    import: '#4fc1ff',        // Azul claro
                    database: '#569cd6',      // Azul
                    modifier: '#d4d4d4',      // Cinza claro
                },
                literals: {
                    string: '#ce9178',        // Laranja claro
                    number: '#b5cea8',        // Verde claro
                    boolean: '#569cd6',       // Azul
                    null: '#808080',          // Cinza
                },
                symbols: {
                    operators: '#d4d4d4',     // Cinza claro
                    punctuation: '#d4d4d4',   // Cinza claro
                    brackets: '#ffd700',      // Dourado
                },
                other: {
                    comments: '#6a9955',      // Verde
                    identifiers: '#9cdcfe',   // Azul claro
                    background: '#1e1e1e',    // Fundo escuro
                    foreground: '#d4d4d4'     // Texto claro
                }
            },
            
            // Cores RGB
            rgb: {
                keywords: {
                    control: [197, 134, 192],
                    declaration: [78, 201, 176],
                    function: [220, 220, 170],
                    exception: [244, 71, 71],
                    import: [79, 193, 255],
                    database: [86, 156, 214],
                    modifier: [212, 212, 212],
                },
                literals: {
                    string: [206, 145, 120],
                    number: [181, 206, 168],
                    boolean: [86, 156, 214],
                    null: [128, 128, 128],
                }
            }
        };
    }

    /**
     * Tema Escuro
     */
    createDarkTheme() {
        return {
            name: 'Dark',
            description: 'Tema escuro clássico',
            background: '#1a1a1a',
            foreground: '#ffffff',
            
            ansi: {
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
            
            css: {
                keywords: {
                    control: '#ff79c6',
                    declaration: '#8be9fd',
                    function: '#f1fa8c',
                    exception: '#ff5555',
                    import: '#50fa7b',
                    database: '#bd93f9',
                    modifier: '#f8f8f2',
                },
                literals: {
                    string: '#f1fa8c',
                    number: '#bd93f9',
                    boolean: '#ff79c6',
                    null: '#6272a4',
                },
                symbols: {
                    operators: '#ff79c6',
                    punctuation: '#f8f8f2',
                    brackets: '#ff5555',
                },
                other: {
                    comments: '#6272a4',
                    identifiers: '#f8f8f2',
                    background: '#282a36',
                    foreground: '#f8f8f2'
                }
            }
        };
    }

    /**
     * Tema Claro
     */
    createLightTheme() {
        return {
            name: 'Light',
            description: 'Tema claro para uso diurno',
            background: '#ffffff',
            foreground: '#333333',
            
            ansi: {
                keywords: {
                    control: '\x1b[35m',
                    declaration: '\x1b[36m',
                    function: '\x1b[33m',
                    exception: '\x1b[31m',
                    import: '\x1b[32m',
                    database: '\x1b[34m',
                    modifier: '\x1b[30m',
                },
                literals: {
                    string: '\x1b[32m',
                    number: '\x1b[34m',
                    boolean: '\x1b[35m',
                    null: '\x1b[90m',
                },
                symbols: {
                    operators: '\x1b[31m',
                    punctuation: '\x1b[30m',
                    brackets: '\x1b[31m',
                },
                other: {
                    comments: '\x1b[90m',
                    identifiers: '\x1b[30m',
                    reset: '\x1b[0m'
                }
            },
            
            css: {
                keywords: {
                    control: '#7c3aed',
                    declaration: '#0891b2',
                    function: '#ca8a04',
                    exception: '#dc2626',
                    import: '#16a34a',
                    database: '#2563eb',
                    modifier: '#374151',
                },
                literals: {
                    string: '#16a34a',
                    number: '#2563eb',
                    boolean: '#7c3aed',
                    null: '#6b7280',
                },
                symbols: {
                    operators: '#dc2626',
                    punctuation: '#374151',
                    brackets: '#dc2626',
                },
                other: {
                    comments: '#6b7280',
                    identifiers: '#111827',
                    background: '#ffffff',
                    foreground: '#111827'
                }
            }
        };
    }

    /**
     * Tema Neon
     */
    createNeonTheme() {
        return {
            name: 'Neon',
            description: 'Tema neon cyberpunk',
            background: '#0d1117',
            foreground: '#00ff41',
            
            ansi: {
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
            
            css: {
                keywords: {
                    control: '#ff0080',
                    declaration: '#00ffff',
                    function: '#ffff00',
                    exception: '#ff4040',
                    import: '#00ff80',
                    database: '#4080ff',
                    modifier: '#ffffff',
                },
                literals: {
                    string: '#00ff41',
                    number: '#00bfff',
                    boolean: '#ff0080',
                    null: '#808080',
                },
                symbols: {
                    operators: '#ffff00',
                    punctuation: '#ffffff',
                    brackets: '#ff4040',
                },
                other: {
                    comments: '#008080',
                    identifiers: '#00ff41',
                    background: '#0d1117',
                    foreground: '#00ff41'
                }
            }
        };
    }

    /**
     * Tema Galáxia
     */
    createGalaxyTheme() {
        return {
            name: 'Galaxy',
            description: 'Tema inspirado em galáxias distantes',
            background: '#0a0a23',
            foreground: '#e6e6ff',
            
            ansi: {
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
            },
            
            css: {
                keywords: {
                    control: '#9333ea',
                    declaration: '#06b6d4',
                    function: '#fbbf24',
                    exception: '#ef4444',
                    import: '#10b981',
                    database: '#3b82f6',
                    modifier: '#f3f4f6',
                },
                literals: {
                    string: '#34d399',
                    number: '#60a5fa',
                    boolean: '#f472b6',
                    null: '#9ca3af',
                },
                symbols: {
                    operators: '#fcd34d',
                    punctuation: '#f3f4f6',
                    brackets: '#fb923c',
                },
                other: {
                    comments: '#6b7280',
                    identifiers: '#e5e7eb',
                    background: '#0f0f23',
                    foreground: '#e5e7eb'
                }
            }
        };
    }

    /**
     * Tema Nebulosa
     */
    createNebulaTheme() {
        return {
            name: 'Nebula',
            description: 'Tema inspirado em nebulosas coloridas',
            background: '#1a0626',
            foreground: '#ffc2e6',
            
            css: {
                keywords: {
                    control: '#ff6b9d',
                    declaration: '#4ecdc4',
                    function: '#ffe66d',
                    exception: '#ff5757',
                    import: '#7ed321',
                    database: '#5ac8fa',
                    modifier: '#f5a623',
                },
                literals: {
                    string: '#bd10e0',
                    number: '#50e3c2',
                    boolean: '#ff6b9d',
                    null: '#8e8e93',
                },
                symbols: {
                    operators: '#f5a623',
                    punctuation: '#ffc2e6',
                    brackets: '#ff9500',
                },
                other: {
                    comments: '#8e8e93',
                    identifiers: '#ffc2e6',
                    background: '#1a0626',
                    foreground: '#ffc2e6'
                }
            }
        };
    }

    /**
     * Tema Solar
     */
    createSolarTheme() {
        return {
            name: 'Solar',
            description: 'Tema inspirado no sistema solar',
            background: '#fdf6e3',
            foreground: '#657b83',
            
            css: {
                keywords: {
                    control: '#d33682',
                    declaration: '#268bd2',
                    function: '#b58900',
                    exception: '#dc322f',
                    import: '#859900',
                    database: '#6c71c4',
                    modifier: '#586e75',
                },
                literals: {
                    string: '#2aa198',
                    number: '#6c71c4',
                    boolean: '#d33682',
                    null: '#93a1a1',
                },
                symbols: {
                    operators: '#cb4b16',
                    punctuation: '#586e75',
                    brackets: '#dc322f',
                },
                other: {
                    comments: '#93a1a1',
                    identifiers: '#586e75',
                    background: '#fdf6e3',
                    foreground: '#657b83'
                }
            }
        };
    }

    /**
     * Tema Matrix
     */
    createMatrixTheme() {
        return {
            name: 'Matrix',
            description: 'Tema inspirado no filme Matrix',
            background: '#000000',
            foreground: '#00ff00',
            
            css: {
                keywords: {
                    control: '#00ff00',
                    declaration: '#00cc00',
                    function: '#00ff41',
                    exception: '#ff0000',
                    import: '#00ff80',
                    database: '#00cc80',
                    modifier: '#80ff80',
                },
                literals: {
                    string: '#00ff41',
                    number: '#00cc00',
                    boolean: '#00ff00',
                    null: '#008000',
                },
                symbols: {
                    operators: '#00ff80',
                    punctuation: '#00cc00',
                    brackets: '#00ff00',
                },
                other: {
                    comments: '#008000',
                    identifiers: '#00ff00',
                    background: '#000000',
                    foreground: '#00ff00'
                }
            }
        };
    }

    /**
     * Tema Aurora
     */
    createAuroraTheme() {
        return {
            name: 'Aurora',
            description: 'Tema inspirado na aurora boreal',
            background: '#0c1445',
            foreground: '#a5ffd6',
            
            css: {
                keywords: {
                    control: '#ff4081',
                    declaration: '#40e0d0',
                    function: '#ffd700',
                    exception: '#ff6b6b',
                    import: '#4ecdc4',
                    database: '#7b68ee',
                    modifier: '#f0f8ff',
                },
                literals: {
                    string: '#98fb98',
                    number: '#87ceeb',
                    boolean: '#dda0dd',
                    null: '#708090',
                },
                symbols: {
                    operators: '#ffa500',
                    punctuation: '#f0f8ff',
                    brackets: '#ff69b4',
                },
                other: {
                    comments: '#696969',
                    identifiers: '#a5ffd6',
                    background: '#0c1445',
                    foreground: '#a5ffd6'
                }
            }
        };
    }

    /**
     * Tema Meia-noite
     */
    createMidnightTheme() {
        return {
            name: 'Midnight',
            description: 'Tema azul escuro para trabalho noturno',
            background: '#0f1419',
            foreground: '#bfbab0',
            
            css: {
                keywords: {
                    control: '#ff7733',
                    declaration: '#39bae6',
                    function: '#ffb454',
                    exception: '#f07178',
                    import: '#7fd962',
                    database: '#59c2ff',
                    modifier: '#c2d94c',
                },
                literals: {
                    string: '#aad94c',
                    number: '#d2a6ff',
                    boolean: '#ff7733',
                    null: '#4d5566',
                },
                symbols: {
                    operators: '#f29668',
                    punctuation: '#bfbab0',
                    brackets: '#ff7733',
                },
                other: {
                    comments: '#4d5566',
                    identifiers: '#bfbab0',
                    background: '#0f1419',
                    foreground: '#bfbab0'
                }
            }
        };
    }

    /**
     * Obtém tema por nome
     */
    getTheme(name) {
        return this.themes[name] || this.themes.cosmic;
    }

    /**
     * Lista todos os temas disponíveis
     */
    getAllThemes() {
        return Object.keys(this.themes).map(name => ({
            name,
            displayName: this.themes[name].name,
            description: this.themes[name].description
        }));
    }

    /**
     * Define tema ativo
     */
    setActiveTheme(themeName) {
        if (this.themes[themeName]) {
            this.activeTheme = themeName;
            return true;
        }
        return false;
    }

    /**
     * Obtém tema ativo
     */
    getActiveTheme() {
        return this.getTheme(this.activeTheme);
    }

    /**
     * Adiciona tema customizado
     */
    addCustomTheme(name, theme) {
        this.themes[name] = {
            name: theme.name || name,
            description: theme.description || 'Tema customizado',
            background: theme.background || '#000000',
            foreground: theme.foreground || '#ffffff',
            ...theme
        };
    }

    /**
     * Remove tema customizado
     */
    removeTheme(name) {
        if (name === 'cosmic') {
            return false; // Não pode remover tema padrão
        }
        
        if (this.themes[name]) {
            delete this.themes[name];
            
            // Se era o tema ativo, voltar para cosmic
            if (this.activeTheme === name) {
                this.activeTheme = 'cosmic';
            }
            
            return true;
        }
        
        return false;
    }

    /**
     * Converte cor RGB para hex
     */
    rgbToHex(r, g, b) {
        return '#' + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    }

    /**
     * Converte cor hex para RGB
     */
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? [
            parseInt(result[1], 16),
            parseInt(result[2], 16),
            parseInt(result[3], 16)
        ] : null;
    }

    /**
     * Cria tema customizado a partir de cores base
     */
    createCustomTheme(name, baseColors) {
        const theme = {
            name: name,
            description: 'Tema customizado',
            background: baseColors.background || '#1e1e1e',
            foreground: baseColors.foreground || '#ffffff',
            
            css: {
                keywords: {
                    control: baseColors.primary || '#c586c0',
                    declaration: baseColors.secondary || '#4ec9b0',
                    function: baseColors.accent || '#dcdcaa',
                    exception: baseColors.error || '#f44747',
                    import: baseColors.success || '#4fc1ff',
                    database: baseColors.info || '#569cd6',
                    modifier: baseColors.muted || '#d4d4d4',
                },
                literals: {
                    string: baseColors.string || '#ce9178',
                    number: baseColors.number || '#b5cea8',
                    boolean: baseColors.boolean || '#569cd6',
                    null: baseColors.null || '#808080',
                },
                symbols: {
                    operators: baseColors.operator || '#d4d4d4',
                    punctuation: baseColors.punctuation || '#d4d4d4',
                    brackets: baseColors.bracket || '#ffd700',
                },
                other: {
                    comments: baseColors.comment || '#6a9955',
                    identifiers: baseColors.identifier || '#9cdcfe',
                    background: baseColors.background || '#1e1e1e',
                    foreground: baseColors.foreground || '#d4d4d4'
                }
            }
        };
        
        this.addCustomTheme(name, theme);
        return theme;
    }

    /**
     * Gera CSS completo para um tema
     */
    generateThemeCSS(themeName) {
        const theme = this.getTheme(themeName);
        
        if (!theme.css) {
            return '';
        }
        
        const css = theme.css;
        
        return `
/* Quasar Theme: ${theme.name} */
.quasar-code-${themeName} {
    background-color: ${css.other.background};
    color: ${css.other.foreground};
    font-family: 'Fira Code', 'Monaco', 'Cascadia Code', 'Consolas', monospace;
    font-size: 14px;
    line-height: 1.6;
    padding: 20px;
    border-radius: 8px;
    overflow-x: auto;
    border: 1px solid ${this.darkenColor(css.other.background, 20)};
}

/* Keywords */
.quasar-code-${themeName} .quasar-keyword-control { color: ${css.keywords.control}; font-weight: bold; }
.quasar-code-${themeName} .quasar-keyword-declaration { color: ${css.keywords.declaration}; font-weight: bold; }
.quasar-code-${themeName} .quasar-keyword-function { color: ${css.keywords.function}; font-weight: bold; }
.quasar-code-${themeName} .quasar-keyword-exception { color: ${css.keywords.exception}; font-weight: bold; }
.quasar-code-${themeName} .quasar-keyword-import { color: ${css.keywords.import}; font-weight: bold; }
.quasar-code-${themeName} .quasar-keyword-database { color: ${css.keywords.database}; font-weight: bold; }
.quasar-code-${themeName} .quasar-keyword-modifier { color: ${css.keywords.modifier}; font-weight: bold; }

/* Literals */
.quasar-code-${themeName} .quasar-string { color: ${css.literals.string}; }
.quasar-code-${themeName} .quasar-number { color: ${css.literals.number}; }
.quasar-code-${themeName} .quasar-boolean { color: ${css.literals.boolean}; }
.quasar-code-${themeName} .quasar-null { color: ${css.literals.null}; font-style: italic; }

/* Symbols */
.quasar-code-${themeName} .quasar-operators { color: ${css.symbols.operators}; }
.quasar-code-${themeName} .quasar-punctuation { color: ${css.symbols.punctuation}; }
.quasar-code-${themeName} .quasar-brackets { color: ${css.symbols.brackets}; font-weight: bold; }

/* Other */
.quasar-code-${themeName} .quasar-comment { color: ${css.other.comments}; font-style: italic; }
.quasar-code-${themeName} .quasar-identifiers { color: ${css.other.identifiers}; }

/* Line numbers */
.quasar-code-${themeName} .line-numbers {
    color: ${this.fadeColor(css.other.foreground, 50)};
    user-select: none;
    margin-right: 1em;
}

/* Selection */
.quasar-code-${themeName}::selection {
    background-color: ${this.fadeColor(css.keywords.control, 30)};
}
        `;
    }

    /**
     * Escurece uma cor
     */
    darkenColor(color, percent) {
        const rgb = this.hexToRgb(color);
        if (!rgb) return color;
        
        const factor = (100 - percent) / 100;
        return this.rgbToHex(
            Math.round(rgb[0] * factor),
            Math.round(rgb[1] * factor),
            Math.round(rgb[2] * factor)
        );
    }

    /**
     * Desvanece uma cor (adiciona transparência)
     */
    fadeColor(color, percent) {
        const rgb = this.hexToRgb(color);
        if (!rgb) return color;
        
        const alpha = (100 - percent) / 100;
        return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
    }

    /**
     * Exporta tema para arquivo JSON
     */
    exportTheme(themeName) {
        const theme = this.getTheme(themeName);
        return JSON.stringify(theme, null, 2);
    }

    /**
     * Importa tema de JSON
     */
    importTheme(jsonString) {
        try {
            const theme = JSON.parse(jsonString);
            if (theme.name) {
                this.addCustomTheme(theme.name.toLowerCase(), theme);
                return true;
            }
        } catch (error) {
            console.error('Erro ao importar tema:', error.message);
        }
        return false;
    }
}

module.exports = QuasarColorThemes;