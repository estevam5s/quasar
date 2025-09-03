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
const { VERSION, Formatters } = require('./src/version');

class Quasar {
    constructor() {
        this.interpreter = new Interpreter();
        this.hadError = false;
        this.hadRuntimeError = false;
    }

    main() {
        const args = process.argv.slice(2);

        // Handle command line arguments
        if (args.length > 1) {
            this.showUsage();
            process.exit(64);
        } else if (args.length === 1) {
            const arg = args[0];
            
            // Version commands
            if (arg === '--version' || arg === '-v') {
                console.log(Formatters.formatVersionBanner());
                process.exit(0);
            } else if (arg === '--version-detailed' || arg === '-vd') {
                console.log(Formatters.formatDetailedVersion());
                process.exit(0);
            } else if (arg === '--version-compact' || arg === '-vc') {
                console.log(Formatters.formatCompactVersion());
                process.exit(0);
            }
            // Help commands
            else if (arg === '--help' || arg === '-h') {
                this.showDetailedHelp();
                process.exit(0);
            }
            // Run file
            else {
                this.runFile(arg);
            }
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
        console.log(`${VERSION.getFullVersionString()}`);
        console.log('Type "exit" to quit, "help" for help, "version" for version info');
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
            
            if (input === 'version' || input === 'ver') {
                console.log('');
                console.log(Formatters.formatVersionBanner());
                rl.prompt();
                return;
            }
            
            if (input === 'version-detailed' || input === 'verd') {
                console.log('');
                console.log(Formatters.formatDetailedVersion());
                rl.prompt();
                return;
            }
            
            if (input === '') {
                rl.prompt();
                return;
            }

            // Check if input is a system command
            if (this.isSystemCommand(input)) {
                this.executeSystemCommand(input);
                rl.prompt();
                return;
            }

            try {
                this.run(input);
            } catch (error) {
                this.displayQuasarError(error);
            }
            
            this.hadError = false;
            rl.prompt();
        });

        rl.on('close', () => {
            process.exit(0);
        });
    }

    showUsage() {
        console.log('');
        console.log('🌌 QUASAR PROGRAMMING LANGUAGE');
        console.log('===============================');
        console.log('');
        console.log('USAGE:');
        console.log('  quasar [options] [file]');
        console.log('');
        console.log('OPTIONS:');
        console.log('  -h, --help              Show detailed help information');
        console.log('  -v, --version           Show version banner');
        console.log('  -vc, --version-compact  Show compact version info');
        console.log('  -vd, --version-detailed Show detailed version info');
        console.log('');
        console.log('EXAMPLES:');
        console.log('  quasar                  Start interactive REPL');
        console.log('  quasar script.qsr       Run a Quasar script');
        console.log('  quasar --version        Show version information');
        console.log('');
    }

    showHelp() {
        console.log('');
        console.log('🌌 QUASAR PROGRAMMING LANGUAGE - REPL HELP');
        console.log('===========================================');
        console.log('');
        console.log('📋 REPL COMMANDS:');
        console.log('  help                    Show this help message');
        console.log('  version, ver            Show version banner');
        console.log('  version-detailed, verd  Show detailed version info');
        console.log('  exit                    Exit the REPL');
        console.log('');
        console.log('🚀 BASIC SYNTAX:');
        console.log('  star x = 42             # Declare variable');
        console.log('  emit x                  # Print value');
        console.log('  orbit greet(name):      # Define function');
        console.log('      emit "Hello " + name');
        console.log('  galaxy Person:          # Define class');
        console.log('      orbit init(name):');
        console.log('          self.name = name');
        console.log('');
        console.log('📊 DATA TYPES:');
        console.log('  Numbers:     42, 3.14, -5');
        console.log('  Strings:     "hello", \'world\', "cosmic"');
        console.log('  Booleans:    energy (true), matter (false)');
        console.log('  None:        space');
        console.log('  Lists:       [1, 2, 3], ["a", "b", "c"]');
        console.log('  Dictionaries: {"name": "Quasar", "type": "language"}');
        console.log('  Sets:        Set(1, 2, 3)');
        console.log('  Dates:       Date(), Date(2024, 12, 25)');
        console.log('');
        console.log('🌟 CONTROL FLOW:');
        console.log('  nebula condition:       # if statement');
        console.log('      # code block');
        console.log('  comet:                  # else statement');
        console.log('      # code block');
        console.log('  void condition:         # while loop');
        console.log('      # code block');
        console.log('');
        console.log('🔥 LAMBDA FUNCTIONS:');
        console.log('  star double = (x) => x * 2');
        console.log('  star add = (a, b) => a + b');
        console.log('  star greet = (name) => "Hello " + name');
        console.log('');
        console.log('🛠️ BUILT-IN FUNCTIONS:');
        console.log('  String Functions:   upper(), lower(), split(), replace(), trim()');
        console.log('  Math Functions:     abs(), max(), min(), sqrt()');
        console.log('  List Functions:     append(), length(), sort(), reverse()');
        console.log('  Date Functions:     now(), formatDate(), addDays(), getYear()');
        console.log('  Character Functions: isAlpha(), isDigit(), charCode(), isUpper()');
        console.log('  Set Functions:      set_add(), set_union(), set_intersection()');
        console.log('  File I/O Functions: read_file(), write_file(), file_exists(), list_dir()');
        console.log('');
        console.log('💻 SYSTEM COMMANDS:');
        console.log('  echo "code" > file.qsr    # Create file with content');
        console.log('  cat file.qsr             # Display file content');
        console.log('  ls                       # List files');
        console.log('  git status               # Git commands work directly');
        console.log('  npm run test             # Execute system commands');
        console.log('');
        console.log('💡 EXAMPLES:');
        console.log('  star name = "Quasar"');
        console.log('  emit "Hello " + name');
        console.log('  star numbers = [1, 2, 3, 4, 5]');
        console.log('  star doubled = map_with_lambda(numbers, (x) => x * 2)');
        console.log('  star today = Date()');
        console.log('  emit formatDate(today, "DD/MM/YYYY")');
        console.log('');
        console.log('🌌 Start coding in the cosmic language!');
        console.log('');
    }
    
    showDetailedHelp() {
        console.log('');
        console.log('🌌 QUASAR PROGRAMMING LANGUAGE - COMPREHENSIVE HELP');
        console.log('===================================================');
        console.log('');
        console.log(`Version: ${VERSION.getFullVersionString()}`);
        console.log(`Release: ${VERSION.releaseDate}`);
        console.log('');
        console.log('📋 COMMAND LINE USAGE:');
        console.log('  quasar [options] [file]');
        console.log('');
        console.log('🔧 OPTIONS:');
        console.log('  -h, --help              Show this comprehensive help');
        console.log('  -v, --version           Show version banner');
        console.log('  -vc, --version-compact  Show compact version info');
        console.log('  -vd, --version-detailed Show detailed system info');
        console.log('');
        console.log('🌟 LANGUAGE FEATURES:');
        VERSION.features.forEach(feature => {
            console.log(`  • ${feature}`);
        });
        console.log('');
        console.log('📚 LEARNING RESOURCES:');
        console.log('  • Start with the REPL: just type "quasar"');
        console.log('  • Use "help" in REPL for interactive guidance');
        console.log('  • Try example files in tests/ directory');
        console.log('  • Explore built-in functions with tab completion');
        console.log('');
        console.log('🚀 GETTING STARTED:');
        console.log('  1. Run "quasar" to start interactive mode');
        console.log('  2. Type "help" for syntax and examples');
        console.log('  3. Create your first script: hello.qsr');
        console.log('  4. Run it with: quasar hello.qsr');
        console.log('');
        console.log('💫 EXAMPLES:');
        console.log('  quasar                        # Start REPL');
        console.log('  quasar myscript.qsr          # Run script');
        console.log('  quasar --version             # Show version');
        console.log('  quasar --version-detailed    # System info');
        console.log('');
        console.log('🌌 Welcome to cosmic programming with Quasar!');
        console.log('');
    }

    isSystemCommand(input) {
        // Check for common system commands and shell operators
        const systemCommands = [
            'echo', 'cat', 'ls', 'pwd', 'cd', 'mkdir', 'touch', 'cp', 'mv', 'rm', 'rmdir',
            'grep', 'find', 'head', 'tail', 'sort', 'uniq', 'wc', 'chmod', 'chown',
            'ps', 'kill', 'killall', 'top', 'df', 'du', 'free', 'uptime', 'whoami',
            'date', 'cal', 'curl', 'wget', 'git', 'npm', 'node', 'python', 'python3',
            'java', 'javac', 'gcc', 'g++', 'make', 'cmake', 'docker', 'pip', 'pip3'
        ];
        
        // Check for redirection operators
        if (input.includes(' > ') || input.includes(' >> ') || input.includes(' < ') || 
            input.includes(' | ') || input.includes(' && ') || input.includes(' || ')) {
            return true;
        }
        
        // Check if first word is a system command
        const firstWord = input.split(/\s+/)[0];
        return systemCommands.includes(firstWord);
    }

    executeSystemCommand(input) {
        const { exec } = require('child_process');
        
        // Execute the system command
        exec(input, { maxBuffer: 1024 * 1024 }, (error, stdout, stderr) => {
            if (error) {
                // Provide more helpful error messages
                if (error.code === 'ENOENT') {
                    console.error(`❌ Command not found: '${input.split(' ')[0]}'`);
                } else if (error.code === 'EACCES') {
                    console.error(`❌ Permission denied for command: '${input}'`);
                } else {
                    console.error(`❌ Command failed: ${error.message.split('\n')[0]}`);
                }
                return;
            }
            
            if (stderr && !stdout) {
                console.error(`⚠️  ${stderr.trim()}`);
                return;
            }
            
            if (stdout) {
                console.log(stdout.trim());
            }
            
            if (stderr && stdout) {
                console.log(`⚠️  ${stderr.trim()}`);
            }
        });
    }

    displayQuasarError(error) {
        const message = error.message;
        
        // Categorize common errors and provide helpful suggestions
        if (message.includes('Undefined variable')) {
            const varName = message.match(/'([^']+)'/)?.[1];
            console.error(`❌ Undefined variable: '${varName}'`);
            console.error(`💡 Did you forget to declare it with 'star'? e.g., 'star ${varName} = value'`);
        } else if (message.includes('Unexpected token')) {
            console.error(`❌ Syntax error: ${message}`);
            console.error(`💡 Check for missing semicolons, parentheses, or quotes`);
        } else if (message.includes('Cannot call')) {
            console.error(`❌ Function call error: ${message}`);
            console.error(`💡 Check function name and arguments. Use 'help' to see available functions`);
        } else if (message.includes('requires a')) {
            console.error(`❌ Type error: ${message}`);
            console.error(`💡 Check the types of your arguments. Use 'type()' function to verify`);
        } else if (message.includes('file') || message.includes('File')) {
            console.error(`❌ File error: ${message}`);
            console.error(`💡 Check file path and permissions. Use 'file_exists()' to verify`);
        } else {
            console.error(`❌ Error: ${message}`);
            console.error(`💡 Use 'help' for syntax reference or check your code for typos`);
        }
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
