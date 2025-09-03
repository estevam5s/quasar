# Sistema de Cores e Destaque de Sintaxe - Linguagem Quasar

## Sumário

1. [Introdução](#introdução)
2. [Visão Geral do Sistema](#visão-geral-do-sistema)
3. [Destaque de Sintaxe](#destaque-de-sintaxe)
4. [Sistema de Temas](#sistema-de-temas)
5. [Suporte para IDEs e Editores](#suporte-para-ides-e-editores)
6. [Configuração e Personalização](#configuração-e-personalização)
7. [API e Referência Técnica](#api-e-referência-técnica)
8. [Exemplos Práticos](#exemplos-práticos)
9. [Troubleshooting](#troubleshooting)
10. [Contribuindo](#contribuindo)

---

## Introdução

A linguagem Quasar oferece um sistema avançado de destaque de sintaxe e cores, projetado especificamente para suas palavras-chave cósmicas únicas. Este sistema não apenas melhora a legibilidade do código, mas também ajuda os desenvolvedores a compreender rapidamente a estrutura e semântica dos programas Quasar.

### Por que um Sistema de Cores Especializado?

- **Identidade Visual Única**: As palavras-chave cósmicas da Quasar merecem um sistema de cores que reflita sua natureza espacial
- **Melhor Legibilidade**: Cores bem escolhidas facilitam a leitura e compreensão do código
- **Produtividade**: Destaque visual adequado acelera o desenvolvimento e depuração
- **Acessibilidade**: Múltiplos temas garantem conforto visual em diferentes condições

---

## Visão Geral do Sistema

### Arquitetura do Sistema

```
Sistema de Cores Quasar
├── QuasarSyntaxHighlighter (Núcleo)
├── QuasarColorThemes (Gerenciamento de Temas)
├── QuasarIDESupport (Integração com IDEs)
└── Sistema de Testes
```

### Componentes Principais

#### 1. **QuasarSyntaxHighlighter**
Classe principal responsável pelo destaque de sintaxe:
- Tokenização e análise lexical
- Aplicação de cores baseada em categorias
- Geração de output ANSI e HTML
- Suporte a múltiplos temas

#### 2. **QuasarColorThemes**
Sistema de gerenciamento de temas:
- 10 temas pré-definidos
- Criação de temas customizados
- Exportação/importação de temas
- Conversão de cores

#### 3. **QuasarIDESupport**
Gerador de configurações para IDEs:
- VS Code extensions
- Sublime Text syntax
- Vim configurations
- Emacs modes
- Atom grammars

---

## Destaque de Sintaxe

### Categorias de Elementos

As palavras-chave e elementos da linguagem Quasar são organizados em categorias específicas:

#### 🎛️ **Palavras-chave de Controle**
```quasar
nebula    # if
comet     # else
void      # while
spin      # for
foreach   # foreach
match     # match
case      # case
default   # default
break     # break
continue  # continue
```

#### 🌟 **Declarações**
```quasar
star      # variável
orbit     # função
galaxy    # classe
interface # interface
abstract  # abstrato
```

#### ⚡ **Funções Principais**
```quasar
emit      # print/output
warp      # return
```

#### 🔥 **Tratamento de Exceções**
```quasar
nova      # try
eclipse   # except/catch
cosmos    # finally
```

#### 🚀 **Importações**
```quasar
quantum   # import
dimension # from
```

#### 🌌 **Banco de Dados**
```quasar
constellation  # connect
pulsar        # execute
supernova     # close
blackhole     # create table
meteorite     # insert
asteroid      # select
comet_tail    # update
nebula_dust   # delete
```

### Uso Básico

```javascript
const QuasarSyntaxHighlighter = require('./src/syntax/syntax_highlighter');

const highlighter = new QuasarSyntaxHighlighter({
    theme: 'cosmic',
    enableColors: true,
    outputFormat: 'ansi'
});

const code = `
orbit saudacao(nome):
    nebula nome:
        emit "Olá, " + nome + "!"
    comet:
        emit "Olá, desconhecido!"
`;

const highlighted = highlighter.highlight(code);
console.log(highlighted);
```

### Saída HTML

```javascript
const htmlOutput = highlighter.highlightToHTML(code);
// Gera HTML com classes CSS para styling
```

---

## Sistema de Temas

### Temas Disponíveis

#### 1. **Cosmic** (Padrão)
Tema principal inspirado no cosmos profundo.
```css
/* Cores principais */
background: #0a0e27
foreground: #e4e8ff
control: #c586c0      /* nebula, comet, void */
declaration: #4ec9b0  /* star, orbit, galaxy */
function: #dcdcaa     /* emit, warp */
```

#### 2. **Dark**
Tema escuro clássico para desenvolvimento noturno.
```css
background: #1a1a1a
foreground: #ffffff
control: #ff79c6
declaration: #8be9fd
```

#### 3. **Light**
Tema claro para uso diurno.
```css
background: #ffffff
foreground: #333333
control: #7c3aed
declaration: #0891b2
```

#### 4. **Neon**
Tema cyberpunk com cores vibrantes.
```css
background: #0d1117
foreground: #00ff41
control: #ff0080
declaration: #00ffff
```

#### 5. **Galaxy**
Cores inspiradas em galáxias distantes.
```css
background: #0a0a23
foreground: #e6e6ff
control: #9333ea
declaration: #06b6d4
```

#### 6. **Nebula**
Tema inspirado em nebulosas coloridas.
```css
background: #1a0626
foreground: #ffc2e6
control: #ff6b9d
declaration: #4ecdc4
```

#### 7. **Solar**
Tema baseado no sistema solar.
```css
background: #fdf6e3
foreground: #657b83
control: #d33682
declaration: #268bd2
```

#### 8. **Matrix**
Inspirado no filme Matrix.
```css
background: #000000
foreground: #00ff00
control: #00ff00
declaration: #00cc00
```

#### 9. **Aurora**
Cores da aurora boreal.
```css
background: #0c1445
foreground: #a5ffd6
control: #ff4081
declaration: #40e0d0
```

#### 10. **Midnight**
Tema azul escuro para trabalho noturno.
```css
background: #0f1419
foreground: #bfbab0
control: #ff7733
declaration: #39bae6
```

### Mudança de Tema

```javascript
// Listar temas disponíveis
const themes = highlighter.getAvailableThemes();
console.log(themes); // ['cosmic', 'dark', 'light', 'neon', ...]

// Mudar tema
highlighter.setTheme('neon');

// Preview de tema
const preview = highlighter.generateThemePreview('galaxy');
console.log(preview);
```

### Criação de Tema Customizado

```javascript
const QuasarColorThemes = require('./src/syntax/color_themes');
const themes = new QuasarColorThemes();

// Criar tema a partir de cores base
const meuTema = themes.createCustomTheme('meu-tema', {
    background: '#2d2d2d',
    foreground: '#ffffff',
    primary: '#ff6b6b',
    secondary: '#4ecdc4',
    accent: '#45b7d1'
});

// Adicionar tema customizado completo
themes.addCustomTheme('tema-personalizado', {
    name: 'Tema Personalizado',
    description: 'Meu tema exclusivo',
    css: {
        keywords: {
            control: '#ff6b6b',
            declaration: '#4ecdc4',
            function: '#f9ca24',
            exception: '#f0932b',
            import: '#6c5ce7',
            database: '#a29bfe',
            modifier: '#fdcb6e'
        },
        literals: {
            string: '#00b894',
            number: '#0984e3',
            boolean: '#e17055',
            null: '#636e72'
        },
        symbols: {
            operators: '#fd79a8',
            punctuation: '#ddd',
            brackets: '#fdcb6e'
        },
        other: {
            comments: '#636e72',
            identifiers: '#ddd',
            background: '#2d3436',
            foreground: '#ddd'
        }
    }
});
```

### Exportar/Importar Temas

```javascript
// Exportar tema para JSON
const temaJson = themes.exportTheme('cosmic');
fs.writeFileSync('cosmic-theme.json', temaJson);

// Importar tema de JSON
const temaImportado = fs.readFileSync('meu-tema.json', 'utf8');
themes.importTheme(temaImportado);
```

---

## Suporte para IDEs e Editores

### VS Code

#### Instalação da Extensão

1. **Gerar extensão**:
```javascript
const QuasarIDESupport = require('./src/syntax/ide_support');
const ideSupport = new QuasarIDESupport();

// Gerar todos os arquivos da extensão
ideSupport.saveIDESupport('vscode', './quasar-vscode-extension');
```

2. **Estrutura gerada**:
```
quasar-vscode-extension/
├── package.json
├── language-configuration.json
├── syntaxes/
│   └── quasar.tmLanguage.json
└── themes/
    ├── quasar-cosmic-color-theme.json
    ├── quasar-galaxy-color-theme.json
    └── quasar-neon-color-theme.json
```

3. **Instalação**:
```bash
cd quasar-vscode-extension
npm install
vsce package
code --install-extension quasar-language-support-1.0.0.vsix
```

#### Características da Extensão

- **Syntax Highlighting**: Destaque completo de todas as palavras-chave
- **Auto-indentação**: Regras de indentação automática
- **Temas**: 3 temas de cores pré-configurados
- **Snippets**: Trechos de código comuns
- **Bracket Matching**: Correspondência de parênteses/chaves
- **Comment Toggle**: Alternar comentários com Ctrl+/

### Sublime Text

```javascript
// Gerar suporte para Sublime Text
ideSupport.saveIDESupport('sublime', './quasar-sublime');
```

**Instalação**:
1. Copiar `Quasar.sublime-syntax` para `Packages/User/`
2. Copiar `Quasar Cosmic.sublime-color-scheme` para `Packages/User/`
3. Reiniciar Sublime Text

### Vim/Neovim

```javascript
// Gerar configuração Vim
ideSupport.saveIDESupport('vim', './quasar-vim');
```

**Instalação**:
```bash
# Copiar arquivos para configuração Vim
cp quasar-vim/syntax/quasar.vim ~/.vim/syntax/
cp quasar-vim/ftplugin/quasar.vim ~/.vim/ftplugin/

# Adicionar ao .vimrc
echo "autocmd BufNewFile,BufRead *.qsr,*.quasar set filetype=quasar" >> ~/.vimrc
```

### Emacs

```javascript
// Gerar modo Emacs
ideSupport.saveIDESupport('emacs', './quasar-emacs');
```

**Instalação**:
```elisp
;; Adicionar ao .emacs ou init.el
(add-to-list 'load-path "~/.emacs.d/quasar-mode")
(require 'quasar-mode)
```

### Atom

```javascript
// Gerar gramática Atom
ideSupport.saveIDESupport('atom', './quasar-atom');
```

### Todas as IDEs

```javascript
// Gerar suporte para todas as IDEs
ideSupport.generateAllIDESupport('./ide-support');
```

---

## Configuração e Personalização

### Opções do Highlighter

```javascript
const highlighter = new QuasarSyntaxHighlighter({
    theme: 'cosmic',           // Tema padrão
    outputFormat: 'ansi',      // 'ansi', 'html', 'terminal'
    enableColors: true,        // Habilitar cores
    highlightStrings: true,    // Destacar strings
    highlightComments: true,   // Destacar comentários
    highlightNumbers: true,    // Destacar números
    customColors: {            // Cores customizadas
        'control': '\x1b[31m',
        'string': '\x1b[32m'
    }
});
```

### Configurações Avançadas

#### Indentação Automática
```javascript
const languageConfig = {
    indentationRules: {
        increaseIndentPattern: /^\\s*(orbit|galaxy|nebula|comet|void|spin|foreach|nova|eclipse|cosmos|match|case|default).*:$/,
        decreaseIndentPattern: /^\\s*(comet|eclipse|cosmos|case|default).*:$/
    }
};
```

#### Auto-completar
```javascript
const keywords = [
    'nebula', 'comet', 'void', 'spin', 'foreach',
    'star', 'orbit', 'galaxy', 'interface',
    'emit', 'warp', 'nova', 'eclipse', 'cosmos',
    'quantum', 'dimension', 'energy', 'matter', 'space'
];
```

### Configuração de Terminal

#### Bash/Zsh
```bash
# Adicionar ao .bashrc ou .zshrc
export QUASAR_THEME="cosmic"
export QUASAR_COLORS="true"

# Função para highlighting rápido
function qsr-highlight() {
    node -e "
    const h = require('./src/syntax/syntax_highlighter');
    const highlighter = new h();
    const code = require('fs').readFileSync('$1', 'utf8');
    console.log(highlighter.highlight(code));
    " "$1"
}
```

#### PowerShell
```powershell
# Adicionar ao $PROFILE
$env:QUASAR_THEME = "cosmic"

function Highlight-QuasarCode {
    param([string]$FilePath)
    $code = Get-Content $FilePath -Raw
    node -e "
    const h = require('./src/syntax/syntax_highlighter');
    const highlighter = new h();
    console.log(highlighter.highlight('$code'));
    "
}
```

---

## API e Referência Técnica

### QuasarSyntaxHighlighter

#### Constructor
```javascript
new QuasarSyntaxHighlighter(options)
```

**Parâmetros**:
- `options.theme` (string): Nome do tema ('cosmic', 'dark', etc.)
- `options.outputFormat` (string): Formato de saída ('ansi', 'html')
- `options.enableColors` (boolean): Habilitar cores
- `options.customColors` (object): Cores customizadas

#### Métodos Principais

##### `highlight(code, options?)`
Destaca sintaxe de código Quasar.
```javascript
const highlighted = highlighter.highlight(code, {
    enableColors: true,
    highlightComments: true
});
```

##### `highlightToHTML(code, options?)`
Gera HTML com destaque de sintaxe.
```javascript
const html = highlighter.highlightToHTML(code);
```

##### `setTheme(themeName)`
Muda o tema ativo.
```javascript
const success = highlighter.setTheme('neon');
```

##### `getAvailableThemes()`
Lista temas disponíveis.
```javascript
const themes = highlighter.getAvailableThemes();
```

##### `generateThemePreview(themeName)`
Gera preview de um tema.
```javascript
const preview = highlighter.generateThemePreview('galaxy');
```

### QuasarColorThemes

#### Métodos Principais

##### `getTheme(name)`
Obtém configuração de um tema.
```javascript
const theme = themes.getTheme('cosmic');
```

##### `createCustomTheme(name, baseColors)`
Cria tema customizado.
```javascript
const customTheme = themes.createCustomTheme('meu-tema', {
    background: '#1e1e1e',
    primary: '#ff6b6b'
});
```

##### `exportTheme(themeName)`
Exporta tema para JSON.
```javascript
const json = themes.exportTheme('cosmic');
```

##### `importTheme(jsonString)`
Importa tema de JSON.
```javascript
const success = themes.importTheme(jsonString);
```

##### `generateThemeCSS(themeName)`
Gera CSS completo para tema.
```javascript
const css = themes.generateThemeCSS('cosmic');
```

### QuasarIDESupport

#### Métodos Principais

##### `generateVSCodeExtension()`
Gera extensão completa para VS Code.
```javascript
const extension = ideSupport.generateVSCodeExtension();
```

##### `saveIDESupport(ide, outputDir)`
Salva configuração para IDE específica.
```javascript
ideSupport.saveIDESupport('vscode', './vscode-extension');
```

##### `generateAllIDESupport(baseDir)`
Gera suporte para todas as IDEs.
```javascript
ideSupport.generateAllIDESupport('./ide-configs');
```

---

## Exemplos Práticos

### Exemplo 1: Highlight em Terminal

```javascript
#!/usr/bin/env node
const QuasarSyntaxHighlighter = require('./src/syntax/syntax_highlighter');
const fs = require('fs');

if (process.argv.length < 3) {
    console.log('Uso: node highlight.js <arquivo.qsr>');
    process.exit(1);
}

const filePath = process.argv[2];
const code = fs.readFileSync(filePath, 'utf8');

const highlighter = new QuasarSyntaxHighlighter({
    theme: process.env.QUASAR_THEME || 'cosmic',
    enableColors: process.stdout.isTTY
});

console.log(highlighter.highlight(code));
```

### Exemplo 2: Gerador de HTML

```javascript
const QuasarSyntaxHighlighter = require('./src/syntax/syntax_highlighter');
const fs = require('fs');
const path = require('path');

class QuasarCodeToHTML {
    constructor(theme = 'cosmic') {
        this.highlighter = new QuasarSyntaxHighlighter({ theme });
    }

    convertFile(inputFile, outputFile) {
        const code = fs.readFileSync(inputFile, 'utf8');
        const html = this.generateHTML(code, path.basename(inputFile));
        fs.writeFileSync(outputFile, html);
        console.log(`✅ Convertido: ${inputFile} → ${outputFile}`);
    }

    convertDirectory(inputDir, outputDir) {
        const files = fs.readdirSync(inputDir)
            .filter(file => file.endsWith('.qsr') || file.endsWith('.quasar'));

        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        files.forEach(file => {
            const inputPath = path.join(inputDir, file);
            const outputPath = path.join(outputDir, file.replace(/\.(qsr|quasar)$/, '.html'));
            this.convertFile(inputPath, outputPath);
        });
    }

    generateHTML(code, filename) {
        const highlighted = this.highlighter.highlightToHTML(code);
        
        return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${filename} - Quasar Code</title>
    <style>
        body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        .header { background: #1e1e1e; color: white; padding: 1rem; }
        .container { max-width: 1200px; margin: 0 auto; }
        .filename { font-size: 1.2em; font-weight: bold; }
        .timestamp { color: #aaa; font-size: 0.9em; }
    </style>
</head>
<body>
    <div class="header">
        <div class="container">
            <div class="filename">📄 ${filename}</div>
            <div class="timestamp">Gerado em: ${new Date().toLocaleString()}</div>
        </div>
    </div>
    <div class="container">
        ${highlighted}
    </div>
</body>
</html>`;
    }
}

// Uso
const converter = new QuasarCodeToHTML('galaxy');
converter.convertDirectory('./src', './docs/highlighted-code');
```

### Exemplo 3: Plugin para Build System

```javascript
// webpack-quasar-highlight-plugin.js
class QuasarHighlightPlugin {
    constructor(options = {}) {
        this.options = {
            theme: 'cosmic',
            outputPath: 'highlighted',
            ...options
        };
    }

    apply(compiler) {
        compiler.hooks.emit.tapAsync('QuasarHighlightPlugin', (compilation, callback) => {
            const QuasarSyntaxHighlighter = require('./src/syntax/syntax_highlighter');
            const highlighter = new QuasarSyntaxHighlighter({ theme: this.options.theme });

            // Encontrar arquivos .qsr na compilação
            Object.keys(compilation.assets).forEach(filename => {
                if (filename.endsWith('.qsr') || filename.endsWith('.quasar')) {
                    const source = compilation.assets[filename].source();
                    const highlighted = highlighter.highlightToHTML(source);
                    
                    // Adicionar arquivo HTML destacado
                    const htmlFilename = `${this.options.outputPath}/${filename}.html`;
                    compilation.assets[htmlFilename] = {
                        source: () => highlighted,
                        size: () => highlighted.length
                    };
                }
            });

            callback();
        });
    }
}

module.exports = QuasarHighlightPlugin;
```

### Exemplo 4: Server HTTP com Destaque

```javascript
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const QuasarSyntaxHighlighter = require('./src/syntax/syntax_highlighter');

class QuasarCodeServer {
    constructor(port = 3000) {
        this.port = port;
        this.highlighter = new QuasarSyntaxHighlighter();
    }

    start() {
        const server = http.createServer((req, res) => {
            const parsedUrl = url.parse(req.url, true);
            const pathname = parsedUrl.pathname;

            if (pathname === '/') {
                this.serveIndex(res);
            } else if (pathname === '/highlight') {
                this.handleHighlight(req, res, parsedUrl.query);
            } else if (pathname === '/themes') {
                this.serveThemes(res);
            } else {
                this.serve404(res);
            }
        });

        server.listen(this.port, () => {
            console.log(`🚀 Quasar Code Server rodando em http://localhost:${this.port}`);
        });
    }

    serveIndex(res) {
        const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Quasar Code Highlighter</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 1200px; margin: 0 auto; padding: 20px; }
        textarea { width: 100%; height: 300px; font-family: 'Courier New', monospace; }
        select, button { padding: 10px; margin: 5px; }
        .output { border: 1px solid #ddd; padding: 20px; margin-top: 20px; }
    </style>
</head>
<body>
    <h1>🌌 Quasar Code Highlighter</h1>
    
    <form id="highlightForm">
        <div>
            <label>Tema:</label>
            <select id="theme">
                <option value="cosmic">Cosmic</option>
                <option value="dark">Dark</option>
                <option value="neon">Neon</option>
                <option value="galaxy">Galaxy</option>
            </select>
            <button type="submit">Destacar Sintaxe</button>
        </div>
        <div>
            <label>Código Quasar:</label>
            <textarea id="code" placeholder="Digite seu código Quasar aqui...">
orbit exemplo():
    star mensagem = "Olá, Cosmos!"
    nebula energy:
        emit mensagem
    warp energy
            </textarea>
        </div>
    </form>

    <div id="output" class="output"></div>

    <script>
        document.getElementById('highlightForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const code = document.getElementById('code').value;
            const theme = document.getElementById('theme').value;
            
            const response = await fetch('/highlight', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code, theme })
            });
            
            const html = await response.text();
            document.getElementById('output').innerHTML = html;
        });
    </script>
</body>
</html>
        `;
        
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    }

    async handleHighlight(req, res, query) {
        if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => body += chunk);
            req.on('end', () => {
                const { code, theme } = JSON.parse(body);
                this.highlighter.setTheme(theme || 'cosmic');
                const highlighted = this.highlighter.highlightToHTML(code);
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(highlighted);
            });
        } else {
            this.serve404(res);
        }
    }

    serveThemes(res) {
        const themes = this.highlighter.getAvailableThemes();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(themes));
    }

    serve404(res) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 - Not Found');
    }
}

// Iniciar servidor
const server = new QuasarCodeServer(3000);
server.start();
```

---

## Troubleshooting

### Problemas Comuns

#### 1. **Cores não aparecem no terminal**

**Problema**: O terminal não mostra as cores ANSI.

**Soluções**:
```javascript
// Verificar se terminal suporta cores
const highlighter = new QuasarSyntaxHighlighter({
    enableColors: process.stdout.isTTY
});

// Forçar cores
const highlighter = new QuasarSyntaxHighlighter({
    enableColors: true
});

// Usar variável de ambiente
process.env.FORCE_COLOR = '1';
```

#### 2. **Tema não carrega**

**Problema**: Tema personalizado ou específico não é aplicado.

**Soluções**:
```javascript
// Verificar se tema existe
const themes = highlighter.getAvailableThemes();
console.log('Temas disponíveis:', themes);

// Usar tema padrão como fallback
if (!highlighter.setTheme('meu-tema')) {
    highlighter.setTheme('cosmic');
}
```

#### 3. **Performance lenta com arquivos grandes**

**Problema**: Destaque de sintaxe lento em arquivos grandes.

**Soluções**:
```javascript
// Desabilitar features desnecessárias
const highlighter = new QuasarSyntaxHighlighter({
    highlightComments: false,
    enableColors: process.stdout.isTTY,
    outputFormat: 'ansi' // Mais rápido que HTML
});

// Processar em chunks
function highlightLargeFile(code) {
    const lines = code.split('\n');
    const chunkSize = 100;
    let result = [];
    
    for (let i = 0; i < lines.length; i += chunkSize) {
        const chunk = lines.slice(i, i + chunkSize).join('\n');
        result.push(highlighter.highlight(chunk));
    }
    
    return result.join('\n');
}
```

#### 4. **HTML inválido gerado**

**Problema**: Output HTML contém caracteres não escapados.

**Solução**:
```javascript
// Verificar se HTML está sendo escapado
const html = highlighter.highlightToHTML(code);
if (html.includes('<script>') && !html.includes('&lt;script&gt;')) {
    console.warn('HTML não foi escapado corretamente');
}

// Usar biblioteca de escape adicional se necessário
const escapeHtml = require('escape-html');
```

#### 5. **Extensão VS Code não funciona**

**Problema**: Extensão gerada não é reconhecida pelo VS Code.

**Soluções**:
```bash
# Verificar estrutura de arquivos
ls -la quasar-vscode-extension/

# Validar package.json
cat quasar-vscode-extension/package.json | jq '.'

# Reinstalar extensão
code --uninstall-extension quasar-language-support
vsce package
code --install-extension quasar-language-support-1.0.0.vsix
```

### Logs e Debug

#### Habilitar Debug
```javascript
const highlighter = new QuasarSyntaxHighlighter({
    debug: true,
    verbose: true
});

// Debug personalizado
highlighter.on('token', (token) => {
    console.log('Token:', token.type, token.lexeme);
});

highlighter.on('error', (error) => {
    console.error('Erro no highlighting:', error);
});
```

#### Validação de Configuração
```javascript
function validateConfiguration(config) {
    const errors = [];
    
    if (!config.theme) {
        errors.push('Tema não especificado');
    }
    
    if (config.customColors && typeof config.customColors !== 'object') {
        errors.push('customColors deve ser um objeto');
    }
    
    if (errors.length > 0) {
        throw new Error('Configuração inválida: ' + errors.join(', '));
    }
    
    return true;
}
```

---

## Contribuindo

### Adicionando Novos Temas

1. **Criar tema no arquivo de temas**:
```javascript
// src/syntax/color_themes.js
createMeuTema() {
    return {
        name: 'Meu Tema',
        description: 'Descrição do tema',
        background: '#000000',
        foreground: '#ffffff',
        css: {
            keywords: {
                control: '#ff0000',
                declaration: '#00ff00',
                // ... outras categorias
            }
        }
    };
}
```

2. **Registrar tema**:
```javascript
// No constructor
this.themes = {
    ...this.themes,
    'meu-tema': this.createMeuTema()
};
```

3. **Adicionar testes**:
```javascript
// src/testing/test_syntax_highlighting.js
this.runTest(
    'Meu tema personalizado',
    sampleCode,
    null,
    () => {
        highlighter.setTheme('meu-tema');
        const result = highlighter.highlight(sampleCode);
        return result.includes('cores específicas');
    }
);
```

### Suporte para Nova IDE

1. **Adicionar método no QuasarIDESupport**:
```javascript
generateMinhaIDESupport() {
    return {
        syntaxFile: {
            // Configuração de sintaxe
        },
        themeFile: {
            // Configuração de tema
        }
    };
}
```

2. **Atualizar método saveIDESupport**:
```javascript
case 'minha-ide':
    const minhaide = this.generateMinhaIDESupport();
    // Salvar arquivos específicos
    break;
```

3. **Documentar uso**:
```markdown
### Minha IDE

Instruções de instalação e uso...
```

### Melhorando Performance

1. **Profiling**:
```javascript
console.time('highlight');
const result = highlighter.highlight(code);
console.timeEnd('highlight');
```

2. **Otimizações**:
- Cache de tokens frequentes
- Lazy loading de temas
- Processamento paralelo
- Reutilização de regex

3. **Benchmark**:
```javascript
function benchmark(code, iterations = 100) {
    const start = process.hrtime.bigint();
    
    for (let i = 0; i < iterations; i++) {
        highlighter.highlight(code);
    }
    
    const end = process.hrtime.bigint();
    const avgTime = Number(end - start) / iterations / 1000000; // ms
    
    console.log(`Tempo médio: ${avgTime.toFixed(2)}ms`);
}
```

### Diretrizes de Código

- **Nomenclatura**: Use nomes descritivos e em inglês
- **Comentários**: Documente funções públicas
- **Testes**: Adicione testes para novas funcionalidades
- **Performance**: Considere impacto em arquivos grandes
- **Compatibilidade**: Mantenha compatibilidade com temas existentes

---

## Conclusão

O sistema de cores e destaque de sintaxe da linguagem Quasar oferece uma experiência visual rica e personalizável para desenvolvedores. Com suporte para múltiplas IDEs, temas personalizáveis e uma API extensível, o sistema cresce junto com as necessidades da comunidade.

**Próximos Passos**:
1. Experimente diferentes temas com seu código
2. Configure sua IDE favorita
3. Crie temas personalizados
4. Contribua com melhorias
5. Compartilhe sua experiência com a comunidade

**Recursos Adicionais**:
- [Exemplos de Código](./examples/)
- [API Reference](./api-reference.md)
- [Community Themes](./community-themes/)
- [Issue Tracker](https://github.com/quasar-lang/issues)

---

*Documentação do Sistema de Cores - Linguagem Quasar*  
*Versão 1.0 - Atualizado em: 2025*