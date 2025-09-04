# 🌟 Guia do REPL Quasar

## 📖 Visão Geral

O REPL (Read-Eval-Print Loop) do Quasar é um shell interativo que permite executar código Quasar de forma imediata, ideal para:

- 🧪 Testar expressões e comandos rapidamente
- 📚 Aprender a linguagem Quasar
- 🔧 Debug e desenvolvimento
- 🎓 Experimentação interativa

---

## 🚀 Como Usar

### **Iniciando o REPL:**

```bash
# Método 1: Via CLI principal
node quasar.js repl

# Método 2: Via script direto
node scripts/repl.js

# Método 3: REPL standalone
node src/cli/repl_standalone.js
```

### **Interface do REPL:**

```
╭─────────────────────────────────────────╮
│         🌟 Quasar Language REPL         │
│      Interactive Programming Shell      │
├─────────────────────────────────────────┤
│  Digite expressões e veja os resultados │
│  Digite 'help' para ajuda               │
│  Digite 'exit' ou Ctrl+C para sair      │
╰─────────────────────────────────────────╯

🌟 quasar> 
```

---

## 📋 Comandos Especiais

| Comando | Descrição |
|---------|-----------|
| `help` | Mostra ajuda completa |
| `clear` | Limpa a tela |
| `vars` | Lista variáveis definidas |
| `history` | Mostra histórico de comandos |
| `reset` | Reseta o interpretador |
| `version` | Mostra versão do Quasar |
| `exit` / `quit` | Sair do REPL |

---

## 💡 Exemplos de Uso

### **1. Expressões Matemáticas:**

```quasar
🌟 quasar> 2 + 3 * 4
➡️  14

🌟 quasar> (10 + 5) / 3
➡️  5

🌟 quasar> 42 % 7
➡️  0
```

### **2. Strings e Concatenação:**

```quasar
🌟 quasar> "Hello" + " " + "World"
➡️  "Hello World"

🌟 quasar> length("Quasar")
➡️  6

🌟 quasar> upper("quasar language")
➡️  "QUASAR LANGUAGE"
```

### **3. Listas e Arrays:**

```quasar
🌟 quasar> [1, 2, 3, 4, 5]
➡️  [1, 2, 3, 4, 5]

🌟 quasar> [1, 2] + [3, 4]
➡️  [1, 2, 3, 4]

🌟 quasar> length([10, 20, 30])
➡️  3
```

### **4. Variáveis:**

```quasar
🌟 quasar> star nome = "Alice"

🌟 quasar> star idade = 25

🌟 quasar> nome + " tem " + str(idade) + " anos"
➡️  "Alice tem 25 anos"

🌟 quasar> vars
📊 Variáveis definidas:
  nome = "Alice"
  idade = 25
```

### **5. Funções:**

```quasar
🌟 quasar> orbit quadrado(x):
......>     warp x * x

🌟 quasar> quadrado(8)
➡️  64

🌟 quasar> orbit saudacao(nome):
......>     warp "Olá, " + nome + "!"

🌟 quasar> saudacao("Mundo")
➡️  "Olá, Mundo!"
```

### **6. Condicionais:**

```quasar
🌟 quasar> star x = 15

🌟 quasar> nebula x > 10:
......>     emit("Número grande!")
......> comet:
......>     emit("Número pequeno!")
Número grande!
```

### **7. Loops:**

```quasar
🌟 quasar> star i = 0
🌟 quasar> void i < 3:
......>     emit("Contagem: " + str(i))
......>     i = i + 1
Contagem: 0
Contagem: 1
Contagem: 2
```

### **8. Funções Built-in:**

```quasar
🌟 quasar> abs(-42)
➡️  42

🌟 quasar> max(10, 25, 15)
➡️  25

🌟 quasar> random()
➡️  0.7234567891234567

🌟 quasar> type([1, 2, 3])
➡️  "array"
```

---

## 🎯 Funcionalidades Avançadas

### **Auto-completar:**

O REPL possui auto-completar inteligente. Pressione `Tab` para completar:
- Comandos especiais (`help`, `vars`, etc.)
- Palavras-chave da linguagem (`star`, `orbit`, etc.)
- Funções built-in (`length`, `str`, etc.)

### **Histórico de Comandos:**

- Use `↑` e `↓` para navegar no histórico
- Use `history` para ver os últimos 10 comandos

### **Detecção Inteligente:**

O REPL detecta automaticamente se você está digitando:
- **Expressão**: Avalia e mostra resultado imediatamente
- **Statement**: Executa o comando (declarações, loops, etc.)

### **Tratamento de Erros:**

```quasar
🌟 quasar> star x = 10 / 0
❌ Division by zero

🌟 quasar> variavel_inexistente
❌ Variável não definida: variavel_inexistente

🌟 quasar> [1, 2, 3
❌ Erro de sintaxe: token inesperado
```

---

## 🔧 Debug e Desenvolvimento

### **Modo Debug:**

```bash
# Ativar debug detalhado
DEBUG=1 node quasar.js repl
```

### **Reset do Ambiente:**

```quasar
🌟 quasar> reset
🔄 Interpretador resetado

🌟 quasar> vars
📊 Variáveis definidas:
  (Nenhuma variável definida)
```

### **Testar Código Complexo:**

```quasar
🌟 quasar> orbit fibonacci(n):
......>     nebula n <= 1:
......>         warp n
......>     comet:
......>         warp fibonacci(n-1) + fibonacci(n-2)

🌟 quasar> fibonacci(10)
➡️  55
```

---

## 📚 Dicas e Truques

### **1. Linhas Múltiplas:**
O REPL detecta automaticamente quando você precisa continuar digitando:

```quasar
🌟 quasar> nebula energy:
......>     emit("Verdadeiro!")
......> comet:
......>     emit("Falso!")
Verdadeiro!
```

### **2. Experimentação Rápida:**
Teste funcionalidades rapidamente:

```quasar
🌟 quasar> [1, 2, 3].map((x) => x * 2)  # Se suportado
🌟 quasar> "test" in ["hello", "test", "world"]
🌟 quasar> upper("hello") + lower("WORLD")
```

### **3. Verificação de Tipos:**

```quasar
🌟 quasar> type(42)
➡️  "number"

🌟 quasar> type("hello")
➡️  "string"

🌟 quasar> type([1, 2, 3])
➡️  "array"
```

---

## ⚡ Atalhos de Teclado

| Atalho | Ação |
|--------|------|
| `Ctrl+C` | Sair do REPL |
| `Tab` | Auto-completar |
| `↑` / `↓` | Navegar histórico |
| `Ctrl+L` | Limpar tela (se suportado) |
| `Enter` | Executar comando |

---

## 🐛 Solução de Problemas

### **Problema: "Module not found"**
```bash
# Verifique se está no diretório correto
cd /caminho/para/Quasar
node quasar.js repl
```

### **Problema: Erro de sintaxe persistente**
```quasar
🌟 quasar> reset
🔄 Interpretador resetado
```

### **Problema: REPL não responde**
```bash
# Sair com Ctrl+C e reiniciar
# Ou usar modo debug
DEBUG=1 node quasar.js repl
```

---

## 🎓 Exercícios Práticos

### **Nível Iniciante:**
1. Calcule `(5 + 3) * 2 - 1`
2. Crie uma variável `nome` com seu nome
3. Use `length()` para contar caracteres do seu nome

### **Nível Intermediário:**
1. Crie uma função que calcula área de círculo
2. Use loops para imprimir números de 1 a 5
3. Teste operações com listas

### **Nível Avançado:**
1. Implemente função recursiva (factorial)
2. Crie sistema de menus usando condicionais
3. Teste tratamento de erros

---

## 📞 Suporte

- **Ajuda no REPL**: Digite `help`
- **Documentação**: `docs/ADVANCED_FEATURES_COMPLETE.md`
- **Estrutura**: `docs/PROJECT_STRUCTURE.md`

**O REPL Quasar oferece uma experiência interativa rica para explorar todas as funcionalidades da linguagem!** 🌟

---

**Versão:** 2.0.0 Advanced  
**Última Atualização:** 2025-09-02