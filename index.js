#!/usr/bin/env node

/**
 * Quasar Programming Language
 * Main entry point
 */

const fs = require('fs');
const path = require('path');
const Lexer = require('./src/lexer/lexer');
const Parser = require('./src/parser/parser');
const Interpreter = require('./src/interpreter/interpreter');

class Quasar {
    constructor() {
        this.interpreter = new Interpreter();
        this.hadError = false;
        this.hadRuntimeError = false;
    }

    main() {
        const args = process.argv.slice(2);

        if (args.length > 1) {
            console.log("Usage: quasar [script]");
            process.exit(64);
        } else if (args.length === 1) {
            this.runFile(args[0]);
        } else {
            this.runPrompt();
        }
    }

    runFile(path) {
        try {
            const source = fs.readFileSync(path, 'utf8');
            // Set the current script path for module resolution
            this.interpreter.setCurrentScript(path);
            this.run(source);

            if (this.hadError) process.exit(65);
            if (this.hadRuntimeError) process.exit(70);
        } catch (error) {
            console.error(`Error reading file '${path}': ${error.message}`);
            process.exit(66);
        }
    }

    runPrompt() {
        const readline = require('readline');
        
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: '🌌 quasar> '
        });

        console.log('🌌 Quasar Programming Language REPL');
        console.log('Type "exit" to quit, "help" for help');
        console.log('');

        rl.prompt();

        rl.on('line', (line) => {
            const input = line.trim();
            
            if (input === 'exit') {
                console.log('Goodbye! 🌟');
                rl.close();
                return;
            }
            
            if (input === 'help') {
                this.showHelp();
                rl.prompt();
                return;
            }
            
            if (input === '') {
                rl.prompt();
                return;
            }

            try {
                this.run(input);
            } catch (error) {
                console.error(`Error: ${error.message}`);
            }
            
            this.hadError = false;
            rl.prompt();
        });

        rl.on('close', () => {
            process.exit(0);
        });
    }

    showHelp() {
        console.log('');
        console.log('🌌 Quasar Programming Language Help');
        console.log('=====================================');
        console.log('');
        console.log('Basic syntax:');
        console.log('  star x = 42          # Declare variable');
        console.log('  emit x               # Print value');
        console.log('  orbit greet():       # Define function');
        console.log('      emit "Hello!"');
        console.log('');
        console.log('  galaxy Person:       # Define class');
        console.log('      orbit init(name):');
        console.log('          self.name = name');
        console.log('');
        console.log('Data types:');
        console.log('  - Numbers: 42, 3.14');
        console.log('  - Strings: "hello", \'world\'');
        console.log('  - Booleans: energy (true), matter (false)');
        console.log('  - None: space');
        console.log('  - Lists: [1, 2, 3]');
        console.log('  - Dictionaries: {"key": "value"}');
        console.log('');
        console.log('Control flow:');
        console.log('  nebula condition:    # if');
        console.log('  comet:               # else');
        console.log('  void condition:      # while');
        console.log('  spin x in range(10): # for (planned)');
        console.log('');
    }

    run(source) {
        try {
            // Lexical analysis
            const lexer = new Lexer(source);
            const tokens = lexer.scanTokens();

            // Parsing
            const parser = new Parser(tokens);
            const statements = parser.parse();

            // Interpretation
            this.interpreter.interpret(statements.statements);

        } catch (error) {
            this.error(error.message);
        }
    }

    error(message) {
        console.error(`[Error] ${message}`);
        this.hadError = true;
    }

    runtimeError(error) {
        console.error(`[Runtime Error] ${error.message}`);
        this.hadRuntimeError = true;
    }
}

// Run if called directly
if (require.main === module) {
    const quasar = new Quasar();
    quasar.main();
}

module.exports = Quasar;
