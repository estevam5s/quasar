#!/usr/bin/env node

/**
 * Quasar REPL - Interactive Shell (Standalone)
 * REPL independente que funciona corretamente com a estrutura da linguagem
 */

const readline = require('readline');
const path = require('path');

// Importar módulos com caminhos absolutos para evitar problemas
const Lexer = require(path.join(__dirname, '../lexer/lexer'));
const Parser = require(path.join(__dirname, '../parser/parser'));
const Interpreter = require(path.join(__dirname, '../interpreter/interpreter'));

class QuasarREPL {
    constructor() {
        this.interpreter = new Interpreter();
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: '🌟 quasar> ',
            completer: this.completer.bind(this)
        });
        
        this.history = [];
        this.setupSignals();
        this.showWelcome();
    }

    setupSignals() {
        // Handle Ctrl+C gracefully
        this.rl.on('SIGINT', () => {
            console.log('\n👋 Saindo do Quasar REPL. Até logo!');
            this.rl.close();
            process.exit(0);
        });

        // Handle close
        this.rl.on('close', () => {
            console.log('\n👋 Até logo!');
            process.exit(0);
        });
    }

    showWelcome() {
        console.log(`
╭─────────────────────────────────────────╮
│         🌟 Quasar Language REPL         │
│      Interactive Programming Shell      │
├─────────────────────────────────────────┤
│  Digite expressões e veja os resultados │
│  Digite 'help' para ajuda               │
│  Digite 'exit' ou Ctrl+C para sair      │
╰─────────────────────────────────────────╯
`);
    }

    run() {
        this.rl.prompt();
        
        this.rl.on('line', (input) => {
            const line = input.trim();
            
            // Adicionar ao histórico
            if (line && line !== '') {
                this.history.push(line);
            }
            
            // Handle special commands
            if (this.handleSpecialCommands(line)) {
                this.rl.prompt();
                return;
            }
            
            if (line === '') {
                this.rl.prompt();
                return;
            }
            
            // Execute Quasar code
            try {
                this.execute(line);
            } catch (error) {
                console.log(`❌ ${error.message}`);
                if (process.env.DEBUG) {
                    console.log(`🔍 Debug: ${error.stack}`);
                }
            }
            
            this.rl.prompt();
        });
    }

    handleSpecialCommands(line) {
        switch (line) {
            case 'exit':
            case 'quit':
                console.log('👋 Até logo!');
                this.rl.close();
                return true;
            
            case 'help':
                this.showHelp();
                return true;
            
            case 'clear':
                console.clear();
                this.showWelcome();
                return true;
            
            case 'vars':
                this.showVariables();
                return true;
            
            case 'history':
                this.showHistory();
                return true;
            
            case 'reset':
                this.interpreter = new Interpreter();
                console.log('🔄 Interpretador resetado');
                return true;
            
            case 'version':
                this.showVersion();
                return true;
            
            default:
                return false;
        }
    }

    execute(source) {
        try {
            // Primeiro, tenta tokenizar
            const lexer = new Lexer(source);
            const tokens = lexer.scanTokens();
            
            if (tokens.length === 0 || (tokens.length === 1 && tokens[0].type === 'EOF')) {
                return;
            }
            
            // Detectar se é uma expressão ou statement
            const isExpression = this.looksLikeExpression(source);
            
            if (isExpression) {
                try {
                    // Tentar como expressão primeiro
                    const parser = new Parser(tokens);
                    const expr = parser.expression();
                    
                    if (parser.current < tokens.length - 1) { // Há mais tokens (não é só EOF)
                        throw new Error('Não é uma expressão simples');
                    }
                    
                    const result = this.interpreter.evaluate(expr);
                    
                    if (result !== null && result !== undefined) {
                        const output = this.formatOutput(result);
                        console.log(`➡️  ${output}`);
                    }
                    return;
                } catch (expressionError) {
                    // Se falhar como expressão, tenta como statement
                    // Continuar para o código de statement abaixo
                }
            }
            
            // Executar como programa/statement
            const parser = new Parser(tokens);
            const program = parser.parse();
            
            // Capturar output do emit
            const originalEmit = console.log;
            let capturedOutput = '';
            
            console.log = (...args) => {
                capturedOutput += args.join(' ') + '\n';
                originalEmit(...args);
            };
            
            this.interpreter.interpret(program);
            
            // Restaurar console.log
            console.log = originalEmit;
            
        } catch (error) {
            // Formatear erro de forma mais amigável
            let errorMessage = error.message;
            
            if (error.message.includes('Unexpected token')) {
                errorMessage = 'Erro de sintaxe: token inesperado';
            } else if (error.message.includes('Undefined variable')) {
                errorMessage = `Variável não definida: ${error.message.split(':')[1]?.trim() || ''}`;
            } else if (error.message.includes('Unexpected character')) {
                errorMessage = 'Erro de sintaxe: caractere inesperado';
            }
            
            throw new Error(errorMessage);
        }
    }

    looksLikeExpression(source) {
        // Heurísticas simples para detectar se parece uma expressão
        const trimmed = source.trim();
        
        // Se começa com palavras-chave de statement, não é expressão
        const statementKeywords = ['star', 'orbit', 'nebula', 'void', 'nova', 'eclipse', 'cosmos', 'emit', 'warp', 'quantum'];
        for (const keyword of statementKeywords) {
            if (trimmed.startsWith(keyword + ' ')) {
                return false;
            }
        }
        
        // Se contém declarações, não é expressão simples
        if (trimmed.includes(' = ') || trimmed.includes(':')) {
            return false;
        }
        
        return true;
    }

    formatOutput(value) {
        if (this.interpreter.stringify) {
            return this.interpreter.stringify(value);
        }
        
        // Fallback formatting
        if (value === null) return 'matter';
        if (value === true) return 'energy';
        if (value === false) return 'matter';
        if (typeof value === 'string') return `"${value}"`;
        if (Array.isArray(value)) {
            const items = value.map(v => this.formatOutput(v)).join(', ');
            return `[${items}]`;
        }
        if (typeof value === 'object') {
            const entries = Object.entries(value)
                .map(([k, v]) => `"${k}": ${this.formatOutput(v)}`)
                .join(', ');
            return `{${entries}}`;
        }
        return String(value);
    }

    showHelp() {
        console.log(`
📖 Comandos do REPL:
  help      - Mostra esta ajuda
  clear     - Limpa a tela
  vars      - Mostra variáveis definidas
  history   - Mostra histórico de comandos
  reset     - Reseta o interpretador
  version   - Mostra versão do Quasar
  exit      - Sair do REPL
  quit      - Sair do REPL

🚀 Exemplos de uso:
  42 + 8               # Expressão matemática
  "Hello " + "World"   # Concatenação de strings
  [1, 2, 3]            # Lista
  length([1, 2, 3])    # Função built-in
  
  star x = 10          # Declarar variável
  x * 2                # Usar variável
  
  orbit soma(a, b):    # Definir função
      warp a + b
  
  soma(3, 4)           # Chamar função
  
  emit("Hello!")       # Comando de output
  
✨ Dica: O REPL avalia expressões automaticamente!
`);
    }

    showVariables() {
        console.log('📊 Variáveis definidas:');
        
        let hasVars = false;
        
        try {
            if (this.interpreter.globals && this.interpreter.globals.values) {
                for (const [name, value] of this.interpreter.globals.values.entries()) {
                    // Pular funções built-in
                    if (typeof value === 'function' && 
                        (value.toString().includes('[native code]') || 
                         value.toString().includes('native') ||
                         name.startsWith('__'))) {
                        continue;
                    }
                    hasVars = true;
                    const displayValue = this.formatOutput(value);
                    console.log(`  ${name} = ${displayValue}`);
                }
            }
        } catch (error) {
            console.log('  (Erro ao acessar variáveis)');
        }
        
        if (!hasVars) {
            console.log('  (Nenhuma variável definida)');
        }
    }

    showHistory() {
        console.log('📜 Histórico de comandos:');
        if (this.history.length === 0) {
            console.log('  (Histórico vazio)');
            return;
        }
        
        this.history.slice(-10).forEach((cmd, index) => {
            const num = this.history.length - 10 + index + 1;
            console.log(`  ${num}: ${cmd}`);
        });
    }

    showVersion() {
        console.log(`
🌟 Quasar Language REPL
📅 Versão: 2.0.0 Advanced
🚀 Status: Production Ready
`);
    }

    completer(line) {
        const completions = [
            // Comandos especiais
            'help', 'clear', 'vars', 'history', 'reset', 'version', 'exit', 'quit',
            // Palavras-chave da linguagem
            'star', 'orbit', 'warp', 'emit', 'nebula', 'comet', 'void', 'nova', 'eclipse', 'cosmos',
            'energy', 'matter', 'quantum',
            // Funções built-in comuns
            'length', 'str', 'int', 'float', 'type', 'push', 'pop', 'sort', 'reverse',
            'upper', 'lower', 'split', 'join', 'abs', 'max', 'min', 'random'
        ];
        
        const hits = completions.filter((c) => c.startsWith(line));
        return [hits.length ? hits : completions, line];
    }
}

// Função para iniciar o REPL
function startREPL() {
    console.log('🚀 Iniciando Quasar REPL...\n');
    
    try {
        const repl = new QuasarREPL();
        repl.run();
    } catch (error) {
        console.error('❌ Erro ao iniciar REPL:', error.message);
        console.error('🔍 Verifique se todos os módulos estão instalados corretamente');
        process.exit(1);
    }
}

// Start REPL if run directly
if (require.main === module) {
    startREPL();
}

module.exports = { QuasarREPL, startREPL };