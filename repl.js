#!/usr/bin/env node

/**
 * Quasar REPL - Interactive Shell
 * Python-like interactive environment for Quasar language
 */

const readline = require('readline');
const Lexer = require('./src/lexer/lexer');
const Parser = require('./src/parser/parser');
const Interpreter = require('./src/interpreter/interpreter');

class QuasarREPL {
    constructor() {
        this.interpreter = new Interpreter();
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: '🌟 quasar> '
        });
        
        this.setupSignals();
        this.showWelcome();
    }

    setupSignals() {
        // Handle Ctrl+C gracefully
        this.rl.on('SIGINT', () => {
            console.log('\n👋 Saindo do Quasar REPL. Até logo!');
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
            
            // Handle special commands
            if (line === 'exit' || line === 'quit') {
                console.log('👋 Até logo!');
                process.exit(0);
            }
            
            if (line === 'help') {
                this.showHelp();
                this.rl.prompt();
                return;
            }
            
            if (line === 'clear') {
                console.clear();
                this.showWelcome();
                this.rl.prompt();
                return;
            }
            
            if (line === 'vars') {
                this.showVariables();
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
                console.log(`❌ Erro: ${error.message}`);
            }
            
            this.rl.prompt();
        });
    }

    execute(source) {
        try {
            const lexer = new Lexer(source);
            const tokens = lexer.scanTokens();
            const parser = new Parser(tokens);
            
            // Try to parse as expression first (for immediate evaluation)
            try {
                const expr = parser.expression();
                const result = this.interpreter.evaluate(expr);
                
                if (result !== null && result !== undefined) {
                    console.log(`➡️  ${this.interpreter.stringify(result)}`);
                }
            } catch (e1) {
                // If expression parsing fails, try as statement
                try {
                    const lexer2 = new Lexer(source);
                    const tokens2 = lexer2.scanTokens();
                    const parser2 = new Parser(tokens2);
                    const program = parser2.parse();
                    
                    this.interpreter.interpret(program);
                } catch (e2) {
                    throw e1; // Throw the original expression parsing error
                }
            }
            
        } catch (error) {
            throw error;
        }
    }

    showHelp() {
        console.log(`
📖 Comandos do REPL:
  help      - Mostra esta ajuda
  clear     - Limpa a tela
  vars      - Mostra variáveis definidas
  exit      - Sair do REPL
  quit      - Sair do REPL

🚀 Exemplos de uso:
  star x = 10          # Declarar variável
  x * 2                # Expressão (retorna resultado)
  emit("Hello!")       # Statement (executa)
  
  orbit soma(a, b):    # Definir função
      warp a + b
  
  soma(3, 4)           # Chamar função
  
  [1, 2, 3] + [4, 5]   # Concatenação de listas
  length("Quasar")     # Função built-in
  
✨ Dica: O REPL avalia expressões automaticamente!
`);
    }

    showVariables() {
        console.log('📊 Variáveis definidas:');
        
        let hasVars = false;
        for (const [name, value] of this.interpreter.globals.values.entries()) {
            if (typeof value === 'function' && value.toString().includes('native')) {
                continue; // Skip built-in functions
            }
            hasVars = true;
            const displayValue = this.interpreter.stringify(value);
            console.log(`  ${name} = ${displayValue}`);
        }
        
        if (!hasVars) {
            console.log('  (Nenhuma variável definida)');
        }
    }
}

// Start REPL if run directly
if (require.main === module) {
    const repl = new QuasarREPL();
    repl.run();
}

module.exports = QuasarREPL;