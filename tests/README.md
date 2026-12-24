# 🌌 Testes da Linguagem Quasar

Esta pasta contém testes abrangentes para verificar todas as funcionalidades implementadas na linguagem Quasar.

## 📁 Estrutura dos Testes

### 🔹 Conceitos Básicos

- **`01_tipos_primitivos.qsr`** - Testa inteiros, decimais, booleanos, strings e null
- **`02_colecoes.qsr`** - Testa listas e dicionários/mapas  
- **`03_operadores.qsr`** - Testa operadores aritméticos, lógicos e relacionais
- **`04_controle_fluxo.qsr`** - Testa if/else (`nebula`/`comet`) e while (`void`)

### 🔹 Funções e Estruturas

- **`05_funcoes.qsr`** - Testa definição de funções, parâmetros, retorno e recursão
- **`06_escopo_variaveis.qsr`** - Testa escopo local/global e shadowing

### 🔹 Programação Orientada a Objetos

- **`07_classes_objetos.qsr`** - Testa definição de classes (`galaxy`) e instanciação
- **`08_heranca.qsr`** - Testa herança básica (sem `super`)

### 📝 Documentação

- **`09_nao_implementado.qsr`** - Lista funcionalidades avançadas ainda não implementadas

## 🚀 Como Executar

### Executar Teste Individual
```bash
cd /Users/cliente/Desktop/Quasar
node index.js tests/01_tipos_primitivos.qsr
```

### Executar Todos os Testes
```bash
cd /Users/cliente/Desktop/Quasar/tests
./executar_todos_testes.sh
```

## ✅ Funcionalidades Implementadas

### Tipos de Dados
- ✅ Inteiros e decimais
- ✅ Booleanos (`energy`/`matter`)  
- ✅ Strings
- ✅ Null (`space`)
- ✅ Listas `[1, 2, 3]`
- ✅ Dicionários `{"key": "value"}`

### Operadores
- ✅ Aritméticos: `+`, `-`, `*`, `/`, `%`, `**`
- ✅ Relacionais: `==`, `!=`, `>`, `<`, `>=`, `<=`
- ✅ Lógicos: `and`, `or`, `not`
- ✅ Atribuição: `=`

### Controle de Fluxo
- ✅ Condicionais: `nebula` (if) / `comet` (else)
- ✅ Loops: `void` (while)
- ✅ Estruturas aninhadas

### Funções
- ✅ Definição: `orbit nome():`
- ✅ Parâmetros e retorno (`warp`)
- ✅ Recursão
- ✅ Escopo local/global
- ✅ Funções aninhadas

### Orientação a Objetos
- ✅ Classes: `galaxy NomeClasse:`
- ✅ Métodos: `orbit metodo():`
- ✅ Construtor: `orbit init():`
- ✅ Instanciação e propriedades (`self`)
- ✅ Herança básica (sem `super`)
- ✅ Polimorfismo básico

### Built-ins
- ✅ `emit` - impressão
- ✅ `str()` - conversão para string
- ✅ `length()` - tamanho de coleções

## ❌ Funcionalidades Não Implementadas

### Avançadas
- ❌ Funções lambda/anônimas
- ❌ List comprehension
- ❌ Pattern matching
- ❌ `super` em herança
- ❌ Interfaces/abstrações
- ❌ Generics/Templates
- ❌ Async/await
- ❌ Módulos/imports

### Operadores e Estruturas
- ❌ Operador `in` para containers
- ❌ Concatenação de listas (`+`)
- ❌ For-each loops (`foreach`)
- ❌ Switch/match statements
- ❌ Try/catch (`nova`/`eclipse`)
- ❌ Conjuntos (sets)
- ❌ Ranges

### Tipos e Features
- ❌ Enums
- ❌ Null safety/optional types
- ❌ Inferência de tipos
- ❌ Tipagem estática
- ❌ String interpolation
- ❌ Destructuring
- ❌ Closures avançadas

## 🎯 Resultados dos Testes

Após executar os testes, você deve ver:

```
✅ 01_tipos_primitivos.qsr - PASSOU
✅ 02_colecoes.qsr - PASSOU  
✅ 03_operadores.qsr - PASSOU
✅ 04_controle_fluxo.qsr - PASSOU
✅ 05_funcoes.qsr - PASSOU
✅ 06_escopo_variaveis.qsr - PASSOU
✅ 07_classes_objetos.qsr - PASSOU
✅ 08_heranca.qsr - PASSOU
```

## 📊 Cobertura de Funcionalidades

A linguagem Quasar implementa aproximadamente **60-70%** das funcionalidades básicas e intermediárias de uma linguagem moderna:

- **Conceitos Básicos**: 90% ✅
- **Funções e Estruturas**: 80% ✅  
- **OOP Básico**: 70% ✅
- **Funcionalidades Avançadas**: 20% ❌

## 🔮 Próximos Passos

Para melhorar a linguagem, considere implementar:

1. **Alta Prioridade**:
   - Concatenação de listas
   - Operador `in`
   - For-each loops
   - Super classes (`super`)

2. **Média Prioridade**:
   - Try/catch
   - Switch/match
   - Funções lambda
   - Módulos básicos

3. **Baixa Prioridade**:
   - Generics
   - Async/await
   - Pattern matching avançado
   - Tipagem estática