/**
 * IDE Support for Quasar Language
 * Gerador de arquivos de configuração para IDEs e editores
 */

const fs = require('fs');
const path = require('path');

class QuasarIDESupport {
    constructor() {
        this.keywords = this.getQuasarKeywords();
        this.extensions = ['.qsr', '.quasar'];
    }

    /**
     * Obtém palavras-chave da linguagem Quasar
     */
    getQuasarKeywords() {
        return {
            control: ['nebula', 'comet', 'void', 'spin', 'foreach', 'match', 'case', 'default', 'break', 'continue'],
            declaration: ['star', 'orbit', 'galaxy', 'interface', 'abstract'],
            function: ['emit', 'warp'],
            exception: ['nova', 'eclipse', 'cosmos'],
            import: ['quantum', 'dimension', 'import', 'from'],
            database: [
                'constellation', 'pulsar', 'supernova', 'blackhole', 'meteorite', 'asteroid',
                'comet_tail', 'nebula_dust', 'starfield', 'cosmos_from', 'universe_where',
                'galactic_order', 'dimension_limit', 'galaxy_model', 'solar_system',
                'planet_create', 'moon_find', 'star_find_all', 'orbit_update', 'void_delete', 'gravity_count'
            ],
            modifier: ['public', 'private', 'protected', 'self', 'super'],
            literals: ['energy', 'matter', 'space'],
            operators: ['and', 'or', 'not', 'in']
        };
    }

    /**
     * Gera configuração para VS Code
     */
    generateVSCodeExtension() {
        const packageJson = {
            "name": "quasar-language-support",
            "displayName": "Quasar Language Support",
            "description": "Syntax highlighting and language support for Quasar programming language",
            "version": "1.0.0",
            "engines": {
                "vscode": "^1.60.0"
            },
            "categories": ["Programming Languages"],
            "contributes": {
                "languages": [{
                    "id": "quasar",
                    "aliases": ["Quasar", "quasar"],
                    "extensions": this.extensions,
                    "configuration": "./language-configuration.json"
                }],
                "grammars": [{
                    "language": "quasar",
                    "scopeName": "source.quasar",
                    "path": "./syntaxes/quasar.tmLanguage.json"
                }],
                "themes": [
                    {
                        "label": "Quasar Cosmic",
                        "uiTheme": "vs-dark",
                        "path": "./themes/quasar-cosmic-color-theme.json"
                    },
                    {
                        "label": "Quasar Galaxy",
                        "uiTheme": "vs-dark", 
                        "path": "./themes/quasar-galaxy-color-theme.json"
                    },
                    {
                        "label": "Quasar Neon",
                        "uiTheme": "vs-dark",
                        "path": "./themes/quasar-neon-color-theme.json"
                    }
                ]
            },
            "scripts": {
                "vscode:prepublish": "npm run compile",
                "compile": "tsc -p ./",
                "watch": "tsc -watch -p ./"
            },
            "devDependencies": {
                "@types/node": "^16.x",
                "@types/vscode": "^1.60.0",
                "typescript": "^4.4.4"
            }
        };

        const languageConfiguration = {
            "comments": {
                "lineComment": "#"
            },
            "brackets": [
                ["{", "}"],
                ["[", "]"],
                ["(", ")"]
            ],
            "autoClosingPairs": [
                ["{", "}"],
                ["[", "]"],
                ["(", ")"],
                ["\"", "\""],
                ["'", "'"]
            ],
            "surroundingPairs": [
                ["{", "}"],
                ["[", "]"],
                ["(", ")"],
                ["\"", "\""],
                ["'", "'"]
            ],
            "indentationRules": {
                "increaseIndentPattern": "^\\s*(orbit|galaxy|nebula|comet|void|spin|foreach|nova|eclipse|cosmos|match|case|default).*:$",
                "decreaseIndentPattern": "^\\s*(comet|eclipse|cosmos|case|default).*:$"
            }
        };

        const tmGrammar = {
            "$schema": "https://raw.githubusercontent.com/martinring/tmlanguage/master/tmlanguage.json",
            "name": "Quasar",
            "patterns": [
                {"include": "#comments"},
                {"include": "#strings"},
                {"include": "#numbers"},
                {"include": "#keywords"},
                {"include": "#operators"},
                {"include": "#punctuation"}
            ],
            "repository": {
                "comments": {
                    "patterns": [{
                        "name": "comment.line.number-sign.quasar",
                        "match": "#.*$"
                    }]
                },
                "strings": {
                    "patterns": [
                        {
                            "name": "string.quoted.double.quasar",
                            "begin": "\"",
                            "end": "\"",
                            "patterns": [
                                {
                                    "name": "constant.character.escape.quasar",
                                    "match": "\\\\."
                                }
                            ]
                        },
                        {
                            "name": "string.quoted.single.quasar", 
                            "begin": "'",
                            "end": "'",
                            "patterns": [
                                {
                                    "name": "constant.character.escape.quasar",
                                    "match": "\\\\."
                                }
                            ]
                        }
                    ]
                },
                "numbers": {
                    "patterns": [{
                        "name": "constant.numeric.quasar",
                        "match": "\\b\\d+(\\.\\d+)?([eE][+-]?\\d+)?\\b"
                    }]
                },
                "keywords": {
                    "patterns": [
                        {
                            "name": "keyword.control.quasar",
                            "match": "\\b(nebula|comet|void|spin|foreach|match|case|default|break|continue)\\b"
                        },
                        {
                            "name": "keyword.declaration.quasar",
                            "match": "\\b(star|orbit|galaxy|interface|abstract)\\b"
                        },
                        {
                            "name": "keyword.function.quasar",
                            "match": "\\b(emit|warp)\\b"
                        },
                        {
                            "name": "keyword.exception.quasar",
                            "match": "\\b(nova|eclipse|cosmos)\\b"
                        },
                        {
                            "name": "keyword.import.quasar",
                            "match": "\\b(quantum|dimension|import|from)\\b"
                        },
                        {
                            "name": "keyword.database.quasar",
                            "match": "\\b(constellation|pulsar|supernova|blackhole|meteorite|asteroid|comet_tail|nebula_dust|starfield|cosmos_from|universe_where|galactic_order|dimension_limit|galaxy_model|solar_system|planet_create|moon_find|star_find_all|orbit_update|void_delete|gravity_count)\\b"
                        },
                        {
                            "name": "keyword.modifier.quasar",
                            "match": "\\b(public|private|protected|self|super)\\b"
                        },
                        {
                            "name": "constant.language.quasar",
                            "match": "\\b(energy|matter|space)\\b"
                        },
                        {
                            "name": "keyword.operator.logical.quasar",
                            "match": "\\b(and|or|not|in)\\b"
                        }
                    ]
                },
                "operators": {
                    "patterns": [{
                        "name": "keyword.operator.quasar",
                        "match": "\\+|\\-|\\*|\\/|\\%|\\*\\*|==|!=|<|<=|>|>=|=|\\+=|\\-=|\\->|=>"
                    }]
                },
                "punctuation": {
                    "patterns": [
                        {
                            "name": "punctuation.separator.comma.quasar",
                            "match": ","
                        },
                        {
                            "name": "punctuation.accessor.dot.quasar",
                            "match": "\\."
                        },
                        {
                            "name": "punctuation.separator.colon.quasar",
                            "match": ":"
                        },
                        {
                            "name": "punctuation.section.brackets.quasar",
                            "match": "[\\[\\]\\(\\)\\{\\}]"
                        }
                    ]
                }
            }
        };

        return {
            packageJson,
            languageConfiguration,
            tmGrammar,
            themes: this.generateVSCodeThemes()
        };
    }

    /**
     * Gera temas para VS Code
     */
    generateVSCodeThemes() {
        const QuasarColorThemes = require('./color_themes');
        const themes = new QuasarColorThemes();
        
        const cosmicTheme = {
            "name": "Quasar Cosmic",
            "type": "dark",
            "colors": {
                "editor.background": "#0a0e27",
                "editor.foreground": "#e4e8ff",
                "editor.lineHighlightBackground": "#1a1e37",
                "editor.selectionBackground": "#2a2e47",
                "sideBar.background": "#070b20",
                "activityBar.background": "#050816"
            },
            "tokenColors": [
                {
                    "scope": ["keyword.control.quasar"],
                    "settings": {
                        "foreground": "#c586c0",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["keyword.declaration.quasar"],
                    "settings": {
                        "foreground": "#4ec9b0",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["keyword.function.quasar"],
                    "settings": {
                        "foreground": "#dcdcaa",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["keyword.exception.quasar"],
                    "settings": {
                        "foreground": "#f44747",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["keyword.import.quasar"],
                    "settings": {
                        "foreground": "#4fc1ff",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["keyword.database.quasar"],
                    "settings": {
                        "foreground": "#569cd6",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["string.quoted.double.quasar", "string.quoted.single.quasar"],
                    "settings": {
                        "foreground": "#ce9178"
                    }
                },
                {
                    "scope": ["constant.numeric.quasar"],
                    "settings": {
                        "foreground": "#b5cea8"
                    }
                },
                {
                    "scope": ["constant.language.quasar"],
                    "settings": {
                        "foreground": "#569cd6"
                    }
                },
                {
                    "scope": ["comment.line.number-sign.quasar"],
                    "settings": {
                        "foreground": "#6a9955",
                        "fontStyle": "italic"
                    }
                },
                {
                    "scope": ["keyword.operator.quasar"],
                    "settings": {
                        "foreground": "#d4d4d4"
                    }
                }
            ]
        };

        const galaxyTheme = {
            "name": "Quasar Galaxy",
            "type": "dark",
            "colors": {
                "editor.background": "#0f0f23",
                "editor.foreground": "#e5e7eb",
                "editor.lineHighlightBackground": "#1f1f33",
                "editor.selectionBackground": "#2f2f43",
                "sideBar.background": "#0a0a1a",
                "activityBar.background": "#050510"
            },
            "tokenColors": [
                {
                    "scope": ["keyword.control.quasar"],
                    "settings": {
                        "foreground": "#9333ea",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["keyword.declaration.quasar"],
                    "settings": {
                        "foreground": "#06b6d4",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["keyword.function.quasar"],
                    "settings": {
                        "foreground": "#fbbf24",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["string.quoted.double.quasar", "string.quoted.single.quasar"],
                    "settings": {
                        "foreground": "#34d399"
                    }
                },
                {
                    "scope": ["constant.numeric.quasar"],
                    "settings": {
                        "foreground": "#60a5fa"
                    }
                }
            ]
        };

        const neonTheme = {
            "name": "Quasar Neon",
            "type": "dark",
            "colors": {
                "editor.background": "#0d1117",
                "editor.foreground": "#00ff41",
                "editor.lineHighlightBackground": "#1d2127",
                "editor.selectionBackground": "#2d3137",
                "sideBar.background": "#050a0f",
                "activityBar.background": "#020507"
            },
            "tokenColors": [
                {
                    "scope": ["keyword.control.quasar"],
                    "settings": {
                        "foreground": "#ff0080",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["keyword.declaration.quasar"],
                    "settings": {
                        "foreground": "#00ffff",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["keyword.function.quasar"],
                    "settings": {
                        "foreground": "#ffff00",
                        "fontStyle": "bold"
                    }
                },
                {
                    "scope": ["string.quoted.double.quasar", "string.quoted.single.quasar"],
                    "settings": {
                        "foreground": "#00ff41"
                    }
                },
                {
                    "scope": ["constant.numeric.quasar"],
                    "settings": {
                        "foreground": "#00bfff"
                    }
                }
            ]
        };

        return {
            cosmic: cosmicTheme,
            galaxy: galaxyTheme,
            neon: neonTheme
        };
    }

    /**
     * Gera configuração para Sublime Text
     */
    generateSublimeTextSupport() {
        const syntaxDefinition = {
            "name": "Quasar",
            "file_extensions": ["qsr", "quasar"],
            "scope": "source.quasar",
            "contexts": {
                "main": [
                    {"include": "comments"},
                    {"include": "strings"},
                    {"include": "numbers"},
                    {"include": "keywords"},
                    {"include": "operators"}
                ],
                "comments": [
                    {
                        "match": "#.*$",
                        "scope": "comment.line.quasar"
                    }
                ],
                "strings": [
                    {
                        "begin": "\"",
                        "end": "\"",
                        "scope": "string.quoted.double.quasar",
                        "patterns": [
                            {
                                "match": "\\\\.",
                                "scope": "constant.character.escape.quasar"
                            }
                        ]
                    },
                    {
                        "begin": "'",
                        "end": "'",
                        "scope": "string.quoted.single.quasar",
                        "patterns": [
                            {
                                "match": "\\\\.",
                                "scope": "constant.character.escape.quasar"
                            }
                        ]
                    }
                ],
                "numbers": [
                    {
                        "match": "\\b\\d+(\\.\\d+)?([eE][+-]?\\d+)?\\b",
                        "scope": "constant.numeric.quasar"
                    }
                ],
                "keywords": [
                    {
                        "match": "\\b(nebula|comet|void|spin|foreach|match|case|default|break|continue)\\b",
                        "scope": "keyword.control.quasar"
                    },
                    {
                        "match": "\\b(star|orbit|galaxy|interface|abstract)\\b",
                        "scope": "keyword.declaration.quasar"
                    },
                    {
                        "match": "\\b(emit|warp)\\b",
                        "scope": "keyword.function.quasar"
                    },
                    {
                        "match": "\\b(nova|eclipse|cosmos)\\b",
                        "scope": "keyword.exception.quasar"
                    },
                    {
                        "match": "\\b(quantum|dimension|import|from)\\b",
                        "scope": "keyword.import.quasar"
                    },
                    {
                        "match": "\\b(energy|matter|space)\\b",
                        "scope": "constant.language.quasar"
                    }
                ],
                "operators": [
                    {
                        "match": "\\+|\\-|\\*|\\/|\\%|\\*\\*|==|!=|<|<=|>|>=|=|\\+=|\\-=|\\->|=>",
                        "scope": "keyword.operator.quasar"
                    }
                ]
            }
        };

        const colorScheme = {
            "name": "Quasar Cosmic",
            "globals": {
                "background": "#0a0e27",
                "foreground": "#e4e8ff",
                "caret": "#ffffff",
                "selection": "#2a2e47",
                "line_highlight": "#1a1e37"
            },
            "rules": [
                {
                    "scope": "keyword.control.quasar",
                    "foreground": "#c586c0",
                    "font_style": "bold"
                },
                {
                    "scope": "keyword.declaration.quasar",
                    "foreground": "#4ec9b0",
                    "font_style": "bold"
                },
                {
                    "scope": "keyword.function.quasar",
                    "foreground": "#dcdcaa",
                    "font_style": "bold"
                },
                {
                    "scope": "string.quoted.double.quasar, string.quoted.single.quasar",
                    "foreground": "#ce9178"
                },
                {
                    "scope": "constant.numeric.quasar",
                    "foreground": "#b5cea8"
                },
                {
                    "scope": "comment.line.quasar",
                    "foreground": "#6a9955",
                    "font_style": "italic"
                }
            ]
        };

        return {
            syntaxDefinition,
            colorScheme
        };
    }

    /**
     * Gera configuração para Vim
     */
    generateVimSupport() {
        const vimSyntax = `" Vim syntax file
" Language: Quasar
" Maintainer: Quasar Development Team
" Latest Revision: ${new Date().toISOString().split('T')[0]}

if exists("b:current_syntax")
  finish
endif

" Keywords
syn keyword quasarControl nebula comet void spin foreach match case default break continue
syn keyword quasarDeclaration star orbit galaxy interface abstract
syn keyword quasarFunction emit warp
syn keyword quasarException nova eclipse cosmos
syn keyword quasarImport quantum dimension import from
syn keyword quasarDatabase constellation pulsar supernova blackhole meteorite asteroid comet_tail nebula_dust
syn keyword quasarModifier public private protected self super
syn keyword quasarConstant energy matter space
syn keyword quasarOperator and or not in

" Literals
syn match quasarNumber "\\v<\\d+(\\.\\d+)?([eE][+-]?\\d+)?>"
syn region quasarString start='"' end='"' contains=quasarEscape
syn region quasarString start="'" end="'" contains=quasarEscape
syn match quasarEscape "\\\\." contained

" Comments
syn match quasarComment "#.*$"

" Operators
syn match quasarOperators "\\v[+\\-*/%]|\\*\\*|[<>=!]=?|\\-\\>|\\=\\>"

" Delimiters
syn match quasarDelimiters "[{}\\[\\](),.:;]"

" Highlighting
hi def link quasarControl Statement
hi def link quasarDeclaration Keyword
hi def link quasarFunction Function
hi def link quasarException Exception
hi def link quasarImport Include
hi def link quasarDatabase Special
hi def link quasarModifier StorageClass
hi def link quasarConstant Constant
hi def link quasarOperator Operator
hi def link quasarNumber Number
hi def link quasarString String
hi def link quasarEscape SpecialChar
hi def link quasarComment Comment
hi def link quasarOperators Operator
hi def link quasarDelimiters Delimiter

let b:current_syntax = "quasar"
`;

        const vimFileType = `" Vim filetype plugin
" Language: Quasar
" Maintainer: Quasar Development Team

if exists("b:did_ftplugin")
  finish
endif
let b:did_ftplugin = 1

" Comment string
setlocal commentstring=#\\ %s

" Indentation
setlocal expandtab
setlocal tabstop=4
setlocal softtabstop=4
setlocal shiftwidth=4
setlocal autoindent
setlocal smartindent

" Folding
setlocal foldmethod=indent

" Keywords for completion
setlocal iskeyword+=_

" Undo ftplugin
let b:undo_ftplugin = "setlocal commentstring< expandtab< tabstop< softtabstop< shiftwidth< autoindent< smartindent< foldmethod< iskeyword<"
`;

        return {
            syntax: vimSyntax,
            filetype: vimFileType
        };
    }

    /**
     * Gera configuração para Emacs
     */
    generateEmacsSupport() {
        const emacsMode = `;;; quasar-mode.el --- Major mode for Quasar programming language

;;; Commentary:
;; This package provides syntax highlighting and basic editing support for Quasar.

;;; Code:

(defvar quasar-keywords
  '("nebula" "comet" "void" "spin" "foreach" "match" "case" "default" "break" "continue"
    "star" "orbit" "galaxy" "interface" "abstract"
    "emit" "warp"
    "nova" "eclipse" "cosmos"
    "quantum" "dimension" "import" "from"
    "constellation" "pulsar" "supernova" "blackhole" "meteorite" "asteroid"
    "public" "private" "protected" "self" "super"
    "energy" "matter" "space"
    "and" "or" "not" "in"))

(defvar quasar-font-lock-keywords
  \`((,(regexp-opt quasar-keywords 'words) . font-lock-keyword-face)
    ("\\\\b[0-9]+\\\\(\\\\.[0-9]+\\\\)?\\\\([eE][+-]?[0-9]+\\\\)?\\\\b" . font-lock-constant-face)
    ("\\\".*?\\\"" . font-lock-string-face)
    ("'.*?'" . font-lock-string-face)
    ("#.*$" . font-lock-comment-face)))

(defvar quasar-mode-syntax-table
  (let ((table (make-syntax-table)))
    (modify-syntax-entry ?# "<" table)
    (modify-syntax-entry ?\\n ">" table)
    (modify-syntax-entry ?\\" "\\\\" table)
    (modify-syntax-entry ?_ "w" table)
    table))

(define-derived-mode quasar-mode prog-mode "Quasar"
  "Major mode for editing Quasar files."
  :syntax-table quasar-mode-syntax-table
  (setq-local comment-start "#")
  (setq-local comment-end "")
  (setq-local font-lock-defaults '(quasar-font-lock-keywords))
  (setq-local indent-line-function 'quasar-indent-line)
  (setq-local tab-width 4)
  (setq-local indent-tabs-mode nil))

(defun quasar-indent-line ()
  "Indent current line for Quasar mode."
  (interactive)
  (beginning-of-line)
  (if (bobp)
      (indent-line-to 0)
    (let ((not-indented t) cur-indent)
      (if (looking-at "^[ \\t]*(comet|eclipse|cosmos|case|default):")
          (progn
            (save-excursion
              (forward-line -1)
              (setq cur-indent (- (current-indentation) tab-width)))
            (if (< cur-indent 0)
                (setq cur-indent 0)))
        (save-excursion
          (while not-indented
            (forward-line -1)
            (if (looking-at "^[ \\t]*:")
                (progn
                  (setq cur-indent (+ (current-indentation) tab-width))
                  (setq not-indented nil))
              (if (looking-at "^[ \\t]*(orbit|galaxy|nebula|void|spin|foreach|nova|match).*:")
                  (progn
                    (setq cur-indent (+ (current-indentation) tab-width))
                    (setq not-indented nil))
                (if (bobp)
                    (setq not-indented nil)))))))
      (if cur-indent
          (indent-line-to cur-indent)
        (indent-line-to 0)))))

;;;###autoload
(add-to-list 'auto-mode-alist '("\\\\.qsr\\\\'" . quasar-mode))
(add-to-list 'auto-mode-alist '("\\\\.quasar\\\\'" . quasar-mode))

(provide 'quasar-mode)
;;; quasar-mode.el ends here
`;

        return emacsMode;
    }

    /**
     * Gera configuração para Atom
     */
    generateAtomSupport() {
        const grammarFile = {
            "scopeName": "source.quasar",
            "name": "Quasar",
            "fileTypes": ["qsr", "quasar"],
            "patterns": [
                {"include": "#comments"},
                {"include": "#strings"},
                {"include": "#numbers"},
                {"include": "#keywords"}
            ],
            "repository": {
                "comments": {
                    "patterns": [{
                        "name": "comment.line.number-sign.quasar",
                        "match": "#.*$"
                    }]
                },
                "strings": {
                    "patterns": [
                        {
                            "name": "string.quoted.double.quasar",
                            "begin": "\"",
                            "end": "\""
                        },
                        {
                            "name": "string.quoted.single.quasar",
                            "begin": "'",
                            "end": "'"
                        }
                    ]
                },
                "numbers": {
                    "patterns": [{
                        "name": "constant.numeric.quasar",
                        "match": "\\\\b\\\\d+(\\\\.\\\\d+)?([eE][+-]?\\\\d+)?\\\\b"
                    }]
                },
                "keywords": {
                    "patterns": [
                        {
                            "name": "keyword.control.quasar",
                            "match": "\\\\b(nebula|comet|void|spin|foreach|match|case|default|break|continue)\\\\b"
                        },
                        {
                            "name": "keyword.declaration.quasar",
                            "match": "\\\\b(star|orbit|galaxy|interface|abstract)\\\\b"
                        }
                    ]
                }
            }
        };

        return { grammarFile };
    }

    /**
     * Salva arquivos de configuração para IDE específica
     */
    saveIDESupport(ide, outputDir) {
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        switch (ide.toLowerCase()) {
            case 'vscode':
                const vscode = this.generateVSCodeExtension();
                
                fs.writeFileSync(
                    path.join(outputDir, 'package.json'),
                    JSON.stringify(vscode.packageJson, null, 2)
                );
                
                fs.writeFileSync(
                    path.join(outputDir, 'language-configuration.json'),
                    JSON.stringify(vscode.languageConfiguration, null, 2)
                );
                
                const syntaxDir = path.join(outputDir, 'syntaxes');
                if (!fs.existsSync(syntaxDir)) fs.mkdirSync(syntaxDir);
                
                fs.writeFileSync(
                    path.join(syntaxDir, 'quasar.tmLanguage.json'),
                    JSON.stringify(vscode.tmGrammar, null, 2)
                );
                
                const themesDir = path.join(outputDir, 'themes');
                if (!fs.existsSync(themesDir)) fs.mkdirSync(themesDir);
                
                Object.entries(vscode.themes).forEach(([name, theme]) => {
                    fs.writeFileSync(
                        path.join(themesDir, `quasar-${name}-color-theme.json`),
                        JSON.stringify(theme, null, 2)
                    );
                });
                
                console.log(`✅ VS Code extension gerada em: ${outputDir}`);
                break;

            case 'sublime':
                const sublime = this.generateSublimeTextSupport();
                
                fs.writeFileSync(
                    path.join(outputDir, 'Quasar.sublime-syntax'),
                    JSON.stringify(sublime.syntaxDefinition, null, 2)
                );
                
                fs.writeFileSync(
                    path.join(outputDir, 'Quasar Cosmic.sublime-color-scheme'),
                    JSON.stringify(sublime.colorScheme, null, 2)
                );
                
                console.log(`✅ Sublime Text support gerado em: ${outputDir}`);
                break;

            case 'vim':
                const vim = this.generateVimSupport();
                
                const vimSyntaxDir = path.join(outputDir, 'syntax');
                const vimFtpluginDir = path.join(outputDir, 'ftplugin');
                
                if (!fs.existsSync(vimSyntaxDir)) fs.mkdirSync(vimSyntaxDir, { recursive: true });
                if (!fs.existsSync(vimFtpluginDir)) fs.mkdirSync(vimFtpluginDir, { recursive: true });
                
                fs.writeFileSync(path.join(vimSyntaxDir, 'quasar.vim'), vim.syntax);
                fs.writeFileSync(path.join(vimFtpluginDir, 'quasar.vim'), vim.filetype);
                
                console.log(`✅ Vim support gerado em: ${outputDir}`);
                break;

            case 'emacs':
                const emacs = this.generateEmacsSupport();
                
                fs.writeFileSync(path.join(outputDir, 'quasar-mode.el'), emacs);
                
                console.log(`✅ Emacs support gerado em: ${outputDir}`);
                break;

            case 'atom':
                const atom = this.generateAtomSupport();
                
                const grammarDir = path.join(outputDir, 'grammars');
                if (!fs.existsSync(grammarDir)) fs.mkdirSync(grammarDir, { recursive: true });
                
                fs.writeFileSync(
                    path.join(grammarDir, 'quasar.cson'),
                    JSON.stringify(atom.grammarFile, null, 2)
                );
                
                console.log(`✅ Atom support gerado em: ${outputDir}`);
                break;

            default:
                console.error(`IDE não suportada: ${ide}`);
                return false;
        }

        return true;
    }

    /**
     * Gera suporte para todas as IDEs
     */
    generateAllIDESupport(baseOutputDir) {
        const ides = ['vscode', 'sublime', 'vim', 'emacs', 'atom'];
        
        ides.forEach(ide => {
            const outputDir = path.join(baseOutputDir, ide);
            this.saveIDESupport(ide, outputDir);
        });
        
        console.log(`🎉 Suporte para todas as IDEs gerado em: ${baseOutputDir}`);
    }
}

module.exports = QuasarIDESupport;