# 🌌 Quasar — Guia passo a passo para criar uma linguagem de programação

> Este guia mostra **como criar uma linguagem do zero** (MVP ➜ produção) e apresenta a **estrutura típica** de uma linguagem: lexer, parser, AST, semântica, bytecode/LLVM, runtime, standard library, tooling, testes e distribuição. Os exemplos usam a linguagem **Quasar** como referência.

---

## 0) Visão e princípios

* **Propósito**: o que a linguagem resolve melhor que as existentes? (developer experience, produtividade, segurança, performance)
* **Público**: iniciantes, backend web, data science, embarcados…
* **Filosofia**: simplicidade acima de tudo? explícita > implícita? segura por padrão?
* **Trade-offs**: ergonomia × performance; dinamismo × previsibilidade.

**Resultado desta etapa**: manifesto curto (1 página) + exemplos de 10–15 trechos de código desejados ("design dirigido por exemplos").

---

## 1) Escopo do MVP

* Sintaxe básica (expressões, variáveis, funções, módulos).
* Estruturas de controle (if/else, while/for) e coleções (lista, mapa).
* Erros/exceções simples.
* Execução via **interpretador** ou **VM de bytecode**.
* CLI com `quasar run` e `quasar repl`.

**Não incluir ainda**: generics, OOP completo, concorrência, FFI — planejar para versões seguintes.

---

## 2) Decisões fundamentais

* **Paradigmas**: multi-paradigma (procedural + funcional + OOP opcional).
* **Tipagem**: **gradual** (dinâmica por padrão, estática opcional com inferência).
* **Memória**: GC mark-sweep ou ARC (reference counting) com ciclos.
* **Modelo de execução**:

  * (A) **VM baseada em pilha** com bytecode (mais simples para MVP), ou
  * (B) **LLVM** para gerar nativo (maior complexidade, maior performance).
* **Concorrência**: `async/await` + event loop (etapa pós-MVP).

---

## 3) Pipeline de compilação/execução

```
Código-fonte → Lexer → Tokens → Parser → AST → Análise Semântica/Tipos → IR →
 Otimizador → Backend (Bytecode ou LLVM) → Runtime/VM → Execução
```

### Componentes

* **Lexer (scanner)**: converte caracteres em tokens.
* **Parser**: transforma tokens em **AST** (árvore sintática abstrata).
* **AST**: representação canônica do programa.
* **Analisador semântico**: escopos, tipos, checagens, resolução de nomes.
* **IR**: representação intermediária (ex.: 3-address code, SSA leve, ou instruções de bytecode).
* **Backend**: emissor de bytecode/LLVM.
* **Runtime**: GC, tipos nativos, I/O, erros, iteradores, stdlib.

---

## 4) Gramática (EBNF) — Quasar (MVP)

```ebnf
program        = { statement } ;
statement      = varDecl | funDecl | ifStmt | whileStmt | forStmt | returnStmt | exprStmt ;
varDecl        = "let" Identifier [":" typeExpr] ["=" expression] ";" ;
funDecl        = "func" Identifier "(" [paramList] ")" [":" typeExpr] block ;
paramList      = Identifier [":" typeExpr] { "," Identifier [":" typeExpr] } ;
block          = "{" { statement } "}" ;
ifStmt         = "if" expression block [ "else" block ] ;
whileStmt      = "while" expression block ;
forStmt        = "for" Identifier "in" expression block ;
returnStmt     = "return" [ expression ] ";" ;
exprStmt       = expression ";" ;

expression     = assignment ;
assignment     = logic_or [ ("=" | "+=" | "-=") assignment ] ;
logic_or       = logic_and { "||" logic_and } ;
logic_and      = equality { "&&" equality } ;
equality       = comparison { ("==" | "!=") comparison } ;
comparison     = term { ("<" | ">" | "<=" | ">=") term } ;
term           = factor { ("+" | "-") factor } ;
factor         = unary { ("*" | "/" | "%") unary } ;
unary          = ("!" | "-") unary | call ;
call           = primary { "(" [ argList ] ")" } ;
argList        = expression { "," expression } ;
primary        = Number | String | "true" | "false" | "null" | Identifier | list | map | group ;
list           = "[" [ argList ] "]" ;
map            = "{" [ mapEntry { "," mapEntry } ] "}" ;
mapEntry       = String ":" expression ;
group          = "(" expression ")" ;

typeExpr       = Identifier ["[" typeExpr "]"] ;  (* simples, com generics posteriores *)
```

---

## 5) Design do Lexer (tokens principais)

* Palavras-chave: `let, func, if, else, while, for, return, true, false, null`.
* Literais: `Number`, `String` (com `"..."` e `""" multiline """`).
* Identificadores: `[_A-Za-z][_A-Za-z0-9]*`.
* Operadores: `+ - * / % == != < <= > >= && || = += -= !`.
* Delimitadores: `() {} [] , ; :`.
* Comentários: `// linha`, `/* bloco */`.

**Dica**: implemente DFA simples ou regexes token a token; produza posições (arquivo, linha, coluna) para mensagens de erro.

---

## 6) AST (nós típicos)

* `Program(statements)`
* `VarDecl(name, type?, init?)`
* `FunDecl(name, params, retType?, body)`
* `If(cond, then, else?)`, `While(cond, body)`, `For(var, iter, body)`
* `Return(expr?)`, `ExprStmt(expr)`
* `Binary(op, left, right)`, `Unary(op, expr)`
* `Call(callee, args)`
* `Literal(value)`, `Identifier(name)`
* `List(items)`, `Map(pairs)`

**Estruturas auxiliares**: Tabela de símbolos (pilha de escopos), tipos primitivos, resolvedor de nomes.

---

## 7) Tipos e checagem

* **Primitivos**: `int`, `float`, `bool`, `string`, `null`.
* **Compostos**: `list[T]`, `map[K,V]` (generics no futuro), `func(T1,..)->R`.
* **Inferência**: `let x = 10` ⇒ tipo `int`.
* **Gradual**: tipo `any` permite valores dinâmicos; modo estrito em projetos grandes.
* **Erros de tipos**: mensagens claras com sugestão de correção.

---

## 8) IR e execução

### Opção A — VM de Bytecode (recomendada para MVP)

* **Instruções (exemplo)**: `PUSH_CONST, LOAD_LOCAL, STORE_LOCAL, ADD, SUB, MUL, DIV, JUMP, JUMP_IF_FALSE, CALL, RETURN, MAKE_LIST, MAKE_MAP`.
* **VM de pilha**: simples de implementar; fácil de portar; profiling rápido.
* **GC**: mark-sweep stop-the-world ou tri-couleur.

### Opção B — LLVM

* Traduzir AST → LLVM IR → otimizações → código nativo.
* Maior desempenho; maior custo de implementação.

---

## 9) Runtime/Stdlib (MVP)

* `print`, `len`, `range`, `assert`.
* Strings, listas, mapas, iteradores.
* Módulos: `import math`, `import fs`.
* Erros: `try { ... } catch (e) { ... }`.

---

## 10) Exemplo de código (Quasar)

```quasar
func fib(n: int): int {
    if n < 2 { return n; }
    return fib(n-1) + fib(n-2);
}

func main() {
    let xs = [1,2,3,4];
    let twice = (x) => x * 2; // lambda
    for x in xs { print(twice(x)); }
}
```

---

## 11) Ferramentas e UX do Dev

* **CLI**: `quasar new`, `quasar run`, `quasar build`, `quasar test`, `quasar fmt`.
* **REPL** com histórico e multi-linha.
* **Formatter** (estilo Prettier) + **Linter** (regras básicas).
* **Debugger**: breakpoints, step, inspeção de variáveis.
* **Package Manager**: `qpm init/add/update/publish`.

---

## 12) Estrutura do repositório

```
quasar/
├─ compiler/
│  ├─ lexer/        # tokens, scanner
│  ├─ parser/       # gramática, AST
│  ├─ sema/         # resolução de nomes, tipos
│  ├─ ir/           # representação intermediária
│  └─ codegen/      # bytecode ou LLVM
├─ vm/
│  ├─ runtime/      # GC, strings, listas, map, erro
│  └─ std/          # stdlib (fs, io, math, json)
├─ tools/
│  ├─ quasar-cli/
│  ├─ formatter/
│  └─ linter/
├─ pkgs/            # pacotes oficiais (falcon, orm, http)
├─ examples/
├─ docs/
├─ tests/
└─ scripts/
```

---

## 13) Testes

* **Unidade** (lexer, parser, tipos, VM).
* **Integração** (rodar exemplos completos).
* **Snapshot/Golden files** (mensagens de erro estáveis).
* **Fuzzing** (entrada aleatória contra parser/VM).
* **Performance** (benchmarks por release).

---

## 14) Framework & APIs oficiais

* **Falcon (Web)**: roteamento, injeção de dependências, middlewares.
* **HTTP**: servidor/cliente; **WebSocket**.
* **Auth**: JWT, OAuth2.
* **gRPC**: opcional, via bindings.
* **ORM**: `quasar-orm` + migrações.

**Exemplo mini-API (Quasar):**

```quasar
import falcon

let app = falcon.App()

app.get("/hello", (req, res) => {
  res.json({ msg: "Hello, Quasar" })
})

app.listen(8080)
```

---

## 15) Roadmap sugerido (12–20 semanas)

**Fase 1 (sem 1–4)**: manifesto, exemplos, lexer, parser, AST, REPL.

**Fase 2 (sem 5–8)**: tipos base + semântica, bytecode + VM, stdlib mínima, CLI.

**Fase 3 (sem 9–12)**: erros decentes, package manager, formatter, testes/CI.

**Fase 4 (sem 13–16)**: Falcon (HTTP), ORM básico, docs e site.

**Fase 5 (sem 17–20)**: otimizações, profiler, debuggers, tipagem gradual.

---

## 16) Qualidade, DX e distribuição

* **Mensagens de erro** com dicas e códigos.
* **Documentação versionada** + exemplos executáveis.
* **Versões semânticas** (SemVer) e compatibilidade.
* **Instaladores** (homebrew, winget, apt) e bins estáticos.

---

## 17) Segurança

* `Option`/`Result` para nulidade/erros previsíveis.
* `sandbox` para execução de terceiros.
* Assinatura/verificação de pacotes do `qpm`.

---

## 18) Interoperabilidade e futuro

* FFI com C; ponte para Python/JS.
* WASM como alvo secundário.
* Generics, pattern matching avançado, macros/DSLs.
* JIT opcional (hot paths).

---

## 19) Checklist do MVP

* [ ] Lexer com posições/diagnósticos.
* [ ] Parser com recuperação de erros.
* [ ] AST + visitor.
* [ ] Semântica (escopos, tipos base, inferência local).
* [ ] IR/bytecode + VM (pilha).
* [ ] Runtime (GC + tipos nativos).
* [ ] Stdlib mínima (io, fs, json, math).
* [ ] CLI + REPL.
* [ ] 50+ testes, CI verde, benchmarks básicos.
* [ ] Documentação e exemplos oficiais.

---

## 20) Referências de implementação (opcional)

* **Linguagem do compilador**: Rust (segurança/performance), Go (simplicidade), TypeScript (validação rápida), OCaml (parsers/AST), C++ (LLVM).
* **Parsers**: recursive descent, Pratt parser (expressões), ou geradores (ANTLR/LALRPOP/Nom).
* **GC**: mark-sweep, generational, ou ARC com coletor de ciclos.

---

**Conclusão**: seguindo estas etapas, você sai de um **protótipo executável** para um **ecossistema utilizável** (framework Falcon, ORM, CLI, package manager e testes), mantendo espaço para crescimento (tipagem gradual, macros, WASM, JIT).
