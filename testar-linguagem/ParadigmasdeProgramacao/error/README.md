# 📌 Paradigmas de Programação - Quasar Language

Este diretório contém exemplos completos e abrangentes dos principais paradigmas de programação implementados na linguagem Quasar, usando sua sintaxe cósmica única.

## 📁 Arquivos de Teste

### 1. **Paradigma Procedural** (`01_paradigma_procedural.qsr`)
- **Características**: Sequência de comandos, procedimentos e funções
- **Conceitos Demonstrados**:
  - Declaração de variáveis com `star`
  - Funções com `orbit` e retorno com `warp`
  - Estruturas de controle (`nebula`, `comet`, `spin`)
  - Processamento step-by-step
  - Sistema de menu procedural
  - Validação de dados
  - Jogo de adivinhação

**Exemplo de código:**
```quasar
star contador = 0

orbit incrementar_contador():
    contador += 1
    emit "Contador:", contador

orbit calcular_fatorial(n):
    nebula n <= 1:
        warp 1
    comet:
        warp n * calcular_fatorial(n - 1)
```

### 2. **Paradigma Funcional** (`02_paradigma_funcional.qsr`)
- **Características**: Funções puras, imutabilidade, higher-order functions
- **Conceitos Demonstrados**:
  - Funções puras sem efeitos colaterais
  - Imutabilidade com `immutable`
  - Map, filter, reduce
  - Composição de funções com `pipe` e `compose`
  - Currying e partial application
  - Lazy evaluation com `lazy`
  - Memoização com `memoize`
  - Maybe monad

**Exemplo de código:**
```quasar
quantum functional

star lista_original = immutable([1, 2, 3, 4, 5])
star quadrados = map(lista_original, orbit(x): warp x * x)

star pipeline = pipe(
    orbit(x): warp x + 1,
    orbit(x): warp x * 2,
    orbit(x): warp x * x
)
```

### 3. **Paradigma Orientado a Objetos** (`03_paradigma_orientado_objetos.qsr`)
- **Características**: Encapsulamento, herança, polimorfismo, abstração
- **Conceitos Demonstrados**:
  - Classes com `galaxy`
  - Herança com `galaxy Filha(Pai)`
  - Métodos abstratos com `abstract`
  - Interfaces com `interface`
  - Encapsulamento (público, privado, protegido)
  - Polimorfismo em ação
  - Padrões de design (Singleton, Observer)
  - Composição vs herança

**Exemplo de código:**
```quasar
galaxy Animal:
    orbit __init__(self, nome, especie):
        self.nome = nome
        self.especie = especie
    
    orbit fazer_som(self):
        emit self.nome, "faz um som..."

galaxy Cachorro(Animal):
    orbit fazer_som(self):
        emit self.nome, "faz: Au au au!"
```

### 4. **Paradigma Reativo** (`04_paradigma_reativo.qsr`)
- **Características**: Event-driven, observables, streams de dados
- **Conceitos Demonstrados**:
  - Observables com `createObservable`
  - Subject pattern
  - Event streams
  - Operadores de transformação (map, filter, reduce)
  - Debounce e throttle
  - Combinação de observables
  - Reactive state management
  - Sistema de notificações
  - Chat reativo
  - Monitoramento de performance

**Exemplo de código:**
```quasar
quantum reactive

star observable = createObservable()
star filtered = observable
    .map(orbit(x): warp x * 2)
    .filter(orbit(x): warp x > 10)

filtered.subscribe(orbit(valor):
    emit "Valor filtrado:", valor
)
```

### 5. **Concorrência e Paralelismo** (`05_concorrencia_paralelismo.qsr`)
- **Características**: Threads, async/await, promises, paralelização
- **Conceitos Demonstrados**:
  - Promises com `createPromise`
  - Async/await
  - Thread pools com `submitTask`
  - Parallel map com `parallelMap`
  - Producer-Consumer pattern
  - Mutex e locks
  - Rate limiting
  - Circuit breaker pattern
  - Pipeline assíncrono
  - Corrotinas

**Exemplo de código:**
```quasar
quantum async

orbit operacao_async():
    warp createPromise(orbit(resolve, reject):
        setTimeout(orbit(): resolve(42), 1000)
    )

orbit processar():
    nova:
        star resultado = await operacao_async()
        emit "Resultado:", resultado
    eclipse erro:
        emit "Erro:", erro
```

## 🚀 Como Executar os Testes

### Pré-requisitos
1. Linguagem Quasar instalada
2. Módulos de paradigmas carregados:
   - `functional` - Programação funcional
   - `reactive` - Programação reativa  
   - `async` - Concorrência e paralelismo
   - `immutable` - Imutabilidade

### Executar Testes Individuais
```bash
# Executar paradigma procedural
quasar run 01_paradigma_procedural.qsr

# Executar paradigma funcional
quasar run 02_paradigma_funcional.qsr

# Executar paradigma orientado a objetos
quasar run 03_paradigma_orientado_objetos.qsr

# Executar paradigma reativo
quasar run 04_paradigma_reativo.qsr

# Executar concorrência e paralelismo
quasar run 05_concorrencia_paralelismo.qsr
```

### Executar Todos os Testes
```bash
# Executar sequência completa
quasar run-all *.qsr
```

## 📊 Comparação dos Paradigmas

| Paradigma | Foco Principal | Vantagens | Casos de Uso |
|-----------|---------------|-----------|--------------|
| **Procedural** | Sequência de comandos | Simplicidade, debugging fácil | Scripts, automação, algoritmos |
| **Funcional** | Funções puras, imutabilidade | Concorrência segura, testabilidade | Processamento de dados, transformações |
| **OOP** | Objetos e classes | Organização, reutilização | Sistemas complexos, modelagem |
| **Reativo** | Eventos e streams | Responsividade, composição | UIs, sistemas distribuídos |
| **Concorrente** | Paralelização | Performance, escalabilidade | Sistemas de alta performance |

## 🎯 Conceitos-Chave por Paradigma

### Procedural
- ✅ Sequência linear de execução
- ✅ Divisão em procedimentos/funções
- ✅ Dados globais compartilhados
- ✅ Controle de fluxo estruturado

### Funcional
- ✅ Funções como cidadãos de primeira classe
- ✅ Imutabilidade de dados
- ✅ Composição de funções
- ✅ Recursão ao invés de loops
- ✅ Higher-order functions

### Orientado a Objetos
- ✅ Encapsulamento de dados e comportamento
- ✅ Herança para reutilização
- ✅ Polimorfismo para flexibilidade
- ✅ Abstração para simplificação

### Reativo
- ✅ Event-driven architecture
- ✅ Observables e streams
- ✅ Operadores funcionais
- ✅ Backpressure handling
- ✅ Composição assíncrona

### Concorrente
- ✅ Execução paralela/concorrente
- ✅ Sincronização de threads
- ✅ Comunicação assíncrona
- ✅ Padrões de resiliência

## 🌟 Funcionalidades Especiais do Quasar

### Sintaxe Cósmica
A linguagem Quasar usa termos cósmicos que tornam o código mais expressivo:

- `star` - Declaração de variáveis
- `orbit` - Definição de funções
- `galaxy` - Definição de classes
- `nebula` - Condição if
- `comet` - Else
- `void` - Loop while
- `spin` - Loop for
- `warp` - Return
- `emit` - Print
- `nova` - Try
- `eclipse` - Catch
- `quantum` - Import

### Módulos Avançados
- **Functional Module**: Map, filter, reduce, compose, curry
- **Reactive Module**: Observables, subjects, event streams
- **Async Module**: Promises, async/await, thread pools
- **Immutable Module**: Estruturas de dados imutáveis

## 📈 Resultados Esperados

Cada arquivo de teste deve executar sem erros e demonstrar:

1. **Sintaxe correta** da linguagem Quasar
2. **Conceitos fundamentais** de cada paradigma
3. **Exemplos práticos** e aplicações reais
4. **Interoperabilidade** entre paradigmas
5. **Performance** e escalabilidade

## 🔧 Troubleshooting

### Problemas Comuns

1. **Módulo não encontrado**
   ```
   Erro: Module 'functional' not found
   Solução: Verificar se o módulo está no diretório src/modules/
   ```

2. **Sintaxe inválida**
   ```
   Erro: Unexpected token
   Solução: Verificar palavras-chave cósmicas (star, orbit, nebula, etc.)
   ```

3. **Async não funciona**
   ```
   Erro: await não reconhecido
   Solução: Importar módulo async: quantum async
   ```

## 🎉 Conclusão

Este conjunto de testes demonstra a versatilidade e poder da linguagem Quasar, mostrando como diferentes paradigmas podem ser aplicados de forma natural e expressiva usando sua sintaxe cósmica única.

Cada paradigma tem seu lugar e propósito, e Quasar permite que desenvolvedores escolham a abordagem mais adequada para cada problema, ou até mesmo combinem múltiplos paradigmas em uma única solução.

---

*Documentação gerada para Quasar Language v1.0.0*
*Data: 2024-01-01*