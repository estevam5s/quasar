# Guia Completo — Criando uma Linguagem de Programação (Do Básico ao Avançado)

**Resumo:** Este documento cobre, do básico ao avançado, tudo o que você pediu: paradigma OOP, closures, API, servidor, funções, async, semântica & tipos, além de tópicos de infraestrutura e tooling — interpretador de árvore, transpilador, biblioteca padrão, formatador, linter, LSP, debugger, package manager, testes, deploy e roadmap de implementação.

---

## Índice

1. Objetivos e visão da linguagem
2. Design da sintaxe e exemplos
3. Fundamentos: tokens, lexer, parser, AST
4. Semântica e sistema de tipos
5. Execução: intérprete de árvore, bytecode & VM, compilação para WASM/LLVM, transpilador
6. Recursos de linguagem (do básico ao avançado)

   * Variáveis, expressões e controle de fluxo
   * Funções e closures
   * Orientação a objetos (OOP)
   * Módulos e pacotes
   * Concor­rência e async/await
   * Manipulação de erros
   * Generics / templates
7. Biblioteca padrão (stdlib)
8. Ferramentas essenciais

   * REPL
   * Formatador (formatter)
   * Linter
   * Ferramentas de build & package manager
   * LSP (Language Server Protocol)
   * Debugger
   * Test runner
9. Infra e ecossistema: servidor, API, deploy
10. Qualidade: testes, benchmarking e profiling
11. Segurança e interoperabilidade (FFI)
12. Roadmap de implementação passo a passo
13. Exemplos de código e snippets (implementações mínimas)
14. Referências e recursos para continuar

---

## 1. Objetivos e visão da linguagem

* **Propósito:** linguagem de uso geral, com sintaxe limpa, foco em produtividade e concorrência segura.
* **Público alvo:** desenvolvedores web/backend, automação e scripts poderosos.
* **Paradigmas suportados:** multi‑paradigma — imperativo, funcional e OOP.
* **Decisões principais:** garbage-collected com opção de gerenciamento manual para FFI; tipagem opcional (dinâmica por padrão, modo estático opcional com `@type`).

---

## 2. Design da sintaxe e exemplos (estilo compacto)

**Exemplo "hello world"**

```simplelang
// comentário
fn greet(name) {
  print("Hello, " + name + "!")
}

let user = "Maria"
greet(user)
```

**Função assíncrona e await**

```simplelang
async fn fetchProfile(id) {
  let res = await http.get("https://api.example.com/profile/" + id)
  return res.json()
}
```

**Classe / OOP**

```simplelang
class Counter {
  var value = 0

  fn inc() { this.value = this.value + 1 }
  fn get() { return this.value }
}

let c = Counter()
c.inc()
print(c.get())
```

**Closure**

```simplelang
fn makeAdder(n) {
  fn adder(x) { return x + n }
  return adder
}

let add2 = makeAdder(2)
print(add2(3)) // 5
```

---

## 3. Fundamentos: tokens, lexer, parser, AST

**Lexer (tokenizador):** transforma fonte em tokens (identificadores, números, strings, símbolos e comentários). Regras regulares para cada token.

**Parser:** parser baseado em *recursive descent* ou gerador de parser (PEG, ANTLR, LALR). Resultado: **AST** (Abstract Syntax Tree).

**AST — nós principais sugeridos:** Program, Import, FuncDecl, VarDecl, ClassDecl, If, While, For, Return, ExprStmt, BinaryExpr, CallExpr, MemberExpr, LambdaExpr, AwaitExpr.

**Exemplo simplificado (pseudo):**

```
Program -> [Statement]
Statement -> VarDecl | FuncDecl | ExprStmt | ...
Expr -> BinaryExpr | CallExpr | Literal | Identifier | Lambda
```

---

## 4. Semântica e sistema de tipos

**Níveis de tipagem:**

* *Dinâmica por padrão.*
* *Tipagem estática opt-in* com anotações `@type` e verificação via "typechecker" opcional.

**Modelos possíveis:**

* *Nominal vs estrutural*: escolha nominal para OOP (classes), estrutural para interfaces/traits.
* *Inferência local*: deduz tipos em variáveis `let` quando anotação ausente.

**Type checker (fase separada):** percorre AST, resolve símbolos, infere e verifica compatibilidade de tipos. Emitir erros com localizações precisas.

**Polimorfismo e generics:** suporte a `List<T>`, `Map<K,V>` com verificação em tempo de compilação (se modo estático habilitado).

---

## 5. Execução

### 5.1 Intérprete de árvore (AST interpreter)

* Fácil para prototipagem. Caminhar pela AST e executar nós.
* Implementação: ambiente (scope) com tabelas de símbolos; closures armazenam referências ao ambiente.

**Vantagens:** simplicidade, boas mensagens de erro, ideal para REPL.
**Desvantagens:** performance.

### 5.2 Bytecode + VM

* Compilar AST para um conjunto compacto de instruções (push, pop, call, jump, load, store, closure, etc.).
* VM executa bytecode eficientemente; permite JIT futuro.

### 5.3 Compilação para WASM/LLVM

* Gerar IR (intermediate representation) e compilar para código nativo via LLVM ou target WASM para distribuição em browsers/servidores.

### 5.4 Transpilador

* Converter para JavaScript, ou C, para aproveitar ecossistemas. Excelente para bootstrapping e deploy rápido no web.

---

## 6. Recursos de linguagem (do básico ao avançado)

### Básico

* Literais, operadores, controle (`if`, `switch`, `while`, `for`, `break`, `continue`).
* Declarações: `let`, `const`.
* Funções (decl, anon), parâmetros com default, variádicos.

### Funções e closures

* Funções são cidadãos de primeira classe.
* Closures: carregar ambiente léxico na criação. Implementar via *heap allocation* de *activation records* quando necessário.

### OOP

* `class`, `extends`, `super`, `this`.
* Acesso: `public`, `private`, `protected` (opcional).
* Interfaces/traits e mixins.
* Métodos estáticos e construtores.

### Async / Concurrency

* Modelo `async/await` sobre *promises/futures*.
* Loop de eventos embutido (event loop) + tasks scheduler.
* Ferramentas para concorrência: canais (channels), actors, workers.

### Erros

* Exceções, `try/catch/finally` e tipos de erro.
* Error objects com stack trace (linkado ao AST/source map).

### Macros / Metaprogramação (avançado)

* Macros no tempo de compilação (higienic macros) ou compile-time function execution (CTFE).

---

## 7. Biblioteca padrão

**Mínimos recomendados:**

* I/O (filesystem, stdin/stdout), HTTP client/server, JSON, Date/Time, Collections (List, Map, Set), Strings, Regex, Random, Concurrency primitives, Serialização, Logging.

**Estrutura:** `std.net`, `std.fs`, `std.json`, `std.async`, `std.math`, `std.os`.

---

## 8. Ferramentas essenciais

### REPL

* Interpretador interativo, history, introspecção.

### Formatador (formatter)

* Determinístico: parse -> AST -> pretty-printer.
* Regras configuráveis, mas preferir convenção forte.

### Linter

* Baseado em AST; checa padrões, erros comuns, complexidade ciclomática, práticas inseguras.

### Package manager & Build

* Formato: `package.toml` ou `package.json`-like.
* Comandos: `lang init`, `lang build`, `lang test`, `lang publish`.

### LSP (Language Server)

* Implementar um language server para: completions, hover, go-to-definition, diagnostics, formatting. Serve editores (VSCode, NeoVim).
* O LSP conecta ao parser/semantics para fornecer diagnósticos.

### Debugger

* Modo interpretado: breakpoint por linha/expressão, inspeção de variáveis, step-in/over/out.
* Se compilado: usar debug info (DWARF) via LLVM.

### Test runner

* Framework de testes, mocks, fixtures e cobertura (coverage).

---

## 9. Infra e ecossistema: servidor e API

* Server padrão na stdlib: `HttpServer` com roteamento, middlewares (autenticação, logging).
* Recomendar patterns: handlers async, middlewares como funções de primeira classe.
* Exemplo de microservice básico:

```simplelang
async fn handler(req) {
  let data = await db.query(req.params.id)
  return Response.json(data)
}

server = HttpServer()
server.route("GET", "/user/:id", handler)
server.listen(8080)
```

* Deploy: container (Docker) + image mínima, binário estático para desempenho.

---

## 10. Qualidade: testes, benchmark e profiling

* Testes unitários, integração, end-to-end.
* Ferramentas de benchmarking (timeit, microbench) e profiler (heap, CPU) para otimizar VM/GC.

---

## 11. Segurança e interoperabilidade (FFI)

* Sandbox para execução de código não confiável (limitação de memória/tempo).
* FFI para C, Rust, ou JS (via WASM). Cuidado com boundary safety (ownership, memoria).

---

## 12. Roadmap de implementação passo a passo (milestones)

**Fase 0 — Planejamento (1–2 semanas)**

* Objetivos, público, features mínimas.
* Documentar decisões de design.

**Fase 1 — MVP (2–6 semanas)**

* Lexer, parser, AST.
* Intérprete de árvore com variáveis, funções, if/while.
* REPL básico.

**Fase 2 — Tooling inicial (4–8 semanas)**

* Formatter, linter (básico), testes unitários.
* Pequena stdlib (I/O, strings, collections).

**Fase 3 — Recursos avançados (8–16 semanas)**

* Classes/OOP, closures completas, modules, async/await básico.
* Transpilador para JS.

**Fase 4 — Performance & produção (8–24 semanas)**

* Bytecode & VM, GC (ref counting/mark-sweep), profiler.
* LSP, debugger, package manager, CI pipeline.

**Fase 5 — Maturidade**

* Compilador nativo (LLVM/WASM), pacotes 3rd party, comunidade e docs.

---

## 13. Exemplos de código e snippets (implementações mínimas)

**A. Lexer simples (Python)**

```python
# lexer minimal
import re
TOKEN_SPEC = [
  ('NUMBER', r'\d+(?:\.\d+)?'),
  ('ID', r'[A-Za-z_][A-Za-z0-9_]*'),
  ('STRING', r'"(?:[^\\"]|\\.)*"'),
  ('SKIP', r'[ \t]+'),
  ('NEWLINE', r'\n'),
  ('OP', r'[+\-*/=(){};,]'),
]
master_pat = re.compile('|'.join('(?P<%s>%s)' % pair for pair in TOKEN_SPEC))

def lex(code):
  for m in master_pat.finditer(code):
    kind = m.lastgroup
    val = m.group()
    if kind == 'SKIP':
      continue
    yield kind, val
```

**B. Interpreted AST evaluator (esboço em Python)**

```python
class Env(dict):
    def extend(self):
        return Env(self)

def eval(node, env):
    if node.type == 'Program':
        for s in node.body:
            val = eval(s, env)
        return val
    if node.type == 'Literal':
        return node.value
    if node.type == 'BinaryExpr':
        left = eval(node.left, env)
        right = eval(node.right, env)
        if node.op == '+': return left + right
    # ... funções, chamadas, closures, etc.
```

**C. Bytecode (conceito)**

* Instruções: CONST, LOAD, STORE, CALL, RET, JUMP, JUMP\_IF\_FALSE, MAKE\_CLOSURE, GET\_UPVALUE.

---

## 14. Ferramentas de desenvolvimento do ecossistema (detalhes práticos)

### Formatter

* Arquitetura: parse -> AST -> pretty-printer.
* Recomenda-se usar tokens e posições para preservar comentários.
* Config: largura máxima, indent (tabs/spaces).

### Linter

* Checkers: unused-vars, unreachable-code, complexity, recommended patterns.
* Hooks para CI: `lang lint` retorna non-zero em erros.

### LSP

* Servidor implementa protocolo JSON-RPC. Use bibliotecas existentes para LSP scaffolding (ex.: `pygls` no Python).
* Integrações: completions (sintático + semântico), hover (documentação), diagnostics (type checker), goto-definition (symbol table), workspace-symbols.

### Debugger

* Em modo interpretado: mantenha mapa de frames (call stack), pontos de interrupção por número de linha, inspecionar ambiente.

### Package manager

* Projeto `langpkg` com registry público (opcional). Pacote contém `package.toml` com metadata, dependências, scripts, entrypoint.
* Segurança: assinatura de pacotes (GPG) e verificação de hashes.

---

## 15. Testes, CI/CD e distribuição

* Pipeline: lint -> test -> build -> package -> publish.
* Releases: distribuir binários (musl/static) + container images.

---

## 16. Exemplos práticos: construir um micro-projeto

**ToDo API** com servidor embutido, persistência em arquivo e testes.

(Projeto completo incluiria arquivos: `package.toml`, `main.slg`, `tests/`, `Dockerfile`)

---

## 17. Dicas, armadilhas e boas práticas

* Comece pequeno: MVP com interpreter.
* Invista em mensagens de erro — são o rosto da linguagem.
* Priorize DX (developer experience): documentação, REPL, formatter e LSP cedo.
* Planeje interop desde o início (FFI/WASM).

---

## 18. Roadmap de aprendizado (para você implementar)

1. Aprender implementações simples (Lox from Crafting Interpreters, Monkey lang).
2. Implementar lexer + parser + AST e interpretar expressões.
3. Adicionar closures e funções de primeira-classe.
4. Adicionar módulos, stdlib e REPL.
5. Criar bytecode/VM e otimizar.
6. Implementar LSP e editor support.

---

## 19. Próximos passos que eu posso fazer por você

* Gerar um *MVP* de interpretador em Python com: lexer, parser, AST e evaluator (com suporte a closures).
* Criar um transpilador simples para JavaScript (mapear classes, funções, async).
* Escrever o esqueleto de um language server (LSP) que suporta autocomplete e diagnostics.

---

## 20. Conclusão

Criar uma linguagem é um projeto multidisciplinar — mistura teoria de compiladores, engenharia de software, design de API, ergonomia e construção de comunidade. Com planejamento em fases, você pode chegar a algo útil em poucas semanas e a uma plataforma madura com meses/anos de trabalho e contribuições.

---

*Se quiser, eu já gero o **MVP** (lexer + parser + interpreter) em Python agora — diga apenas "Gerar MVP em Python" e eu crio os arquivos e código.*
