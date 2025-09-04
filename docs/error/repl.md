node quasar.js repl
🌌 Quasar Programming Language REPL
Quasar 2.0.0-stable "Stellar"
Type "exit" to quit, "help" for help, "version" for version info

🌌 quasar> 2 + 3 * 4
🌌 quasar> 

ele nao mostra certinho, mas quando utilizo:

node scripts/repl.js
🚀 Iniciando Quasar REPL...


╭─────────────────────────────────────────╮
│         🌟 Quasar Language REPL         │
│      Interactive Programming Shell      │
├─────────────────────────────────────────┤
│  Digite expressões e veja os resultados │
│  Digite 'help' para ajuda               │
│  Digite 'exit' ou Ctrl+C para sair      │
╰─────────────────────────────────────────╯

🌟 quasar> 2 + 3 * 4
➡️  14
🌟 quasar> 

ele imprime, mesma coisa com:

# Método 3: REPL standalone
node src/cli/repl_standalone.js