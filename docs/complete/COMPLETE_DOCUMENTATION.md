# 🌌 Documentação Completa da Linguagem Quasar

## Sumário

### 1. [Introdução](#1-introdução)
### 2. [Instalação e Configuração](#2-instalação-e-configuração)
### 3. [Conceitos Básicos](#3-conceitos-básicos)
### 4. [Sintaxe e Estrutura](#4-sintaxe-e-estrutura)
### 5. [Tipos de Dados](#5-tipos-de-dados)
### 6. [Variáveis e Constantes](#6-variáveis-e-constantes)
### 7. [Operadores](#7-operadores)
### 8. [Estruturas de Controle](#8-estruturas-de-controle)
### 9. [Funções](#9-funções)
### 10. [Programação Orientada a Objetos](#10-programação-orientada-a-objetos)
### 11. [Sistema de Módulos](#11-sistema-de-módulos)
### 12. [Gerenciamento de Memória](#12-gerenciamento-de-memória)
### 13. [Programação Concorrente](#13-programação-concorrente)
### 14. [Programação Orientada a Eventos](#14-programação-orientada-a-eventos)
### 15. [Entrada e Saída (I/O)](#15-entrada-e-saída-io)
### 16. [Tratamento de Erros](#16-tratamento-de-erros)
### 17. [Biblioteca Padrão](#17-biblioteca-padrão)
### 18. [Ferramentas e Utilitários](#18-ferramentas-e-utilitários)
### 19. [Melhores Práticas](#19-melhores-práticas)
### 20. [Exemplos Avançados](#20-exemplos-avançados)

---


## 1. Introdução

### O que é Quasar?

Quasar é uma linguagem de programação moderna inspirada na imensidão do cosmos, que combina paradigmas funcionais, orientados a objetos e eventos em uma sintaxe elegante e expressiva. Com nomenclatura cósmica (star, orbit, galaxy, emit), Quasar oferece:

- **Múltiplos Paradigmas**: Procedural, funcional, orientado a objetos
- **Gerenciamento Automático de Memória**: Coleta de lixo inteligente
- **Concorrência Nativa**: Async/await, promises, thread pools
- **Sistema de Eventos Robusto**: Event bus, sagas, CQRS
- **I/O Avançado**: Operações de arquivo, rede e dados
- **Tipagem Dinâmica**: Com inferência inteligente
- **Sintaxe Intuitiva**: Inspirada em linguagens modernas

### Filosofia da Linguagem

Quasar segue os princípios:

1. **Simplicidade Cósmica**: Código claro como as estrelas
2. **Poder Estelar**: Funcionalidades avançadas sem complexidade
3. **Harmonia Universal**: Paradigmas que trabalham em conjunto
4. **Expansão Infinita**: Facilmente extensível e modular

---

## 2. Instalação e Configuração

### Pré-requisitos

- Node.js 14+ 
- NPM ou Yarn
- Sistema operacional: Windows, macOS, Linux

### Instalação

```bash
# Clone o repositório
git clone https://github.com/your-repo/quasar-language.git
cd quasar-language

# Instale as dependências
npm install

# Execute um arquivo Quasar
node index.js seu_arquivo.qsr

# Inicie o REPL
node index.js
```

### Configuração do Ambiente

```bash
# Adicione ao PATH (opcional)
export PATH=$PATH:/path/to/quasar

# Configure alias (opcional)
alias quasar="node /path/to/quasar/index.js"
```

---

## 3. Conceitos Básicos

### Hello World

```quasar
emit "Olá, Universo!"
```

### Comentários

```quasar
// Comentário de linha única

/*
  Comentário de
  múltiplas linhas
*/
```

### Estrutura de um Programa

```quasar
// Importações (opcional)
import math

// Declarações de variáveis
star mensagem = "Hello, Cosmos!"

// Definição de funções
orbit saudar(nome):
    emit "Olá, " + nome + "!"

// Código principal
saudar("Quasar")
emit mensagem
```

---

## 4. Sintaxe e Estrutura

### Palavras-chave Cósmicas

| Palavra-chave | Significado | Uso |
|---------------|-------------|-----|
| `star` | Declaração de variável | `star x = 10` |
| `orbit` | Definição de função | `orbit minhaFuncao():` |
| `galaxy` | Definição de classe | `galaxy MinhaClasse:` |
| `emit` | Saída/print | `emit "Hello"` |
| `absorb` | Entrada/input | `star input = absorb("Nome: ")` |
| `nebula` | Condicional if | `nebula x > 0:` |
| `comet` | Condicional else | `comet:` |
| `void` | Loop while | `void x < 10:` |
| `nova` | Loop for | `nova i in range(10):` |
| `warp` | Return | `warp resultado` |
| `space` | Null/None | `star vazio = space` |
| `energy` | True | `star ativo = energy` |
| `matter` | False | `star inativo = matter` |

### Indentação

Quasar usa indentação (4 espaços recomendados) para delimitar blocos:

```quasar
nebula condicao:
    emit "Condição verdadeira"
    star x = 10
    nebula x > 5:
        emit "x é maior que 5"
comet:
    emit "Condição falsa"
```

---

## 5. Tipos de Dados

### Tipos Primitivos

#### Números

```quasar
star inteiro = 42
star decimal = 3.14159
star negativo = -17
star cientifico = 2.5e10
```

#### Strings

```quasar
star texto = "Olá, mundo!"
star aspas_simples = 'Também funciona'
star multilinhas = "Linha 1\nLinha 2\nLinha 3"
star unicode = "Símbolos: ★ ♦ ♠ ♥"
```

#### Booleanos

```quasar
star verdadeiro = energy
star falso = matter
```

#### Null

```quasar
star vazio = space
```

### Tipos Compostos

#### Listas

```quasar
star numeros = [1, 2, 3, 4, 5]
star mista = ["texto", 42, energy, space]
star vazia = []

// Acesso aos elementos
star primeiro = numeros[0]
star ultimo = numeros[4]
```

#### Dicionários/Objetos

```quasar
star pessoa = {
    "nome": "Alice",
    "idade": 30,
    "ativo": energy
}

// Acesso às propriedades
star nome = pessoa["nome"]
star idade = pessoa.idade
```

#### Sets (Conjuntos)

```quasar
star conjunto = Set(1, 2, 3, 4)
set_add(conjunto, 5)
star tem_tres = set_has(conjunto, 3)
```

### Verificação de Tipos

```quasar
star valor = 42
star tipo = type(valor)  // "number"

emit type("texto")      // "string"
emit type(energy)       // "energy"
emit type([1, 2, 3])    // "list"
emit type({"a": 1})     // "dict"
```

---

## 6. Variáveis e Constantes

### Declaração de Variáveis

```quasar
star nome = "Quasar"
star idade = 25
star altura = 1.75
```

### Escopo de Variáveis

```quasar
star global_var = "Escopo global"

orbit minha_funcao():
    star local_var = "Escopo local"
    emit global_var  // Acessa variável global
    emit local_var   // Acessa variável local

minha_funcao()
// emit local_var  // Erro: variável não existe neste escopo
```

### Modificação de Variáveis

```quasar
star contador = 0
star contador = contador + 1
star contador = contador * 2
```

---

## 7. Operadores

### Operadores Aritméticos

```quasar
star a = 10
star b = 3

star soma = a + b        // 13
star subtracao = a - b   // 7
star multiplicacao = a * b  // 30
star divisao = a / b     // 3.33...
star modulo = a % b      // 1
star potencia = a ** b   // 1000
```

### Operadores de Comparação

```quasar
star x = 10
star y = 20

emit x == y    // matter (falso)
emit x != y    // energy (verdadeiro)
emit x < y     // energy
emit x > y     // matter
emit x <= y    // energy
emit x >= y    // matter
```

### Operadores Lógicos

```quasar
star a = energy
star b = matter

emit a and b   // matter
emit a or b    // energy
emit not a     // matter
emit not b     // energy
```

### Operadores de String

```quasar
star nome = "Quasar"
star versao = "2.0"

star completo = nome + " " + versao  // "Quasar 2.0"
emit "Q" in nome  // energy
emit length(nome)  // 6
```

### Operadores de Lista

```quasar
star lista1 = [1, 2, 3]
star lista2 = [4, 5, 6]

star combinada = lista1 + lista2  // [1, 2, 3, 4, 5, 6]
emit 2 in lista1  // energy
emit length(lista1)  // 3
```

---

## 8. Estruturas de Controle

### Condicionais

#### If/Else (nebula/comet)

```quasar
star idade = 18

nebula idade >= 18:
    emit "Maior de idade"
comet:
    emit "Menor de idade"
```

#### If/Elif/Else

```quasar
star nota = 85

nebula nota >= 90:
    emit "Excelente!"
comet nebula nota >= 80:
    emit "Bom trabalho!"
comet nebula nota >= 70:
    emit "Satisfatório"
comet:
    emit "Precisa melhorar"
```

### Loops

#### While (void)

```quasar
star contador = 0

void contador < 5:
    emit "Contador: " + str(contador)
    star contador = contador + 1
```

#### For tradicional

```quasar
nova i in range(5):
    emit "Iteração: " + str(i)
```

#### For com lista

```quasar
star frutas = ["maçã", "banana", "laranja"]

nova fruta in frutas:
    emit "Fruta: " + fruta
```

#### For com dicionário

```quasar
star pessoa = {"nome": "Alice", "idade": 30}

nova chave in pessoa:
    emit chave + ": " + str(pessoa[chave])
```

### Controle de Fluxo

#### Break e Continue

```quasar
nova i in range(10):
    nebula i == 3:
        continue  // Pula iteração
    
    nebula i == 8:
        break     // Sai do loop
    
    emit str(i)
```

---

## 9. Funções

### Definição Básica

```quasar
orbit saudacao():
    emit "Olá, Quasar!"

saudacao()  // Chama a função
```

### Funções com Parâmetros

```quasar
orbit saudar(nome):
    emit "Olá, " + nome + "!"

orbit somar(a, b):
    warp a + b

saudar("Alice")
star resultado = somar(5, 3)
emit str(resultado)  // 8
```

### Parâmetros Padrão

```quasar
orbit cumprimentar(nome, saudacao="Olá"):
    warp saudacao + ", " + nome + "!"

emit cumprimentar("Bob")              // "Olá, Bob!"
emit cumprimentar("Carol", "Oi")      // "Oi, Carol!"
```

### Funções Lambda

```quasar
star quadrado = (x) => x * x
star soma = (a, b) => a + b

emit str(quadrado(5))    // 25
emit str(soma(3, 7))     // 10
```

### Funções de Alta Ordem

```quasar
orbit aplicar_operacao(x, y, operacao):
    warp operacao(x, y)

star resultado = aplicar_operacao(10, 5, (a, b) => a * b)
emit str(resultado)  // 50
```

### Recursão

```quasar
orbit fatorial(n):
    nebula n <= 1:
        warp 1
    comet:
        warp n * fatorial(n - 1)

emit str(fatorial(5))  // 120
```

---

## 10. Programação Orientada a Objetos

### Definição de Classes

```quasar
galaxy Pessoa:
    orbit init(nome, idade):
        self.nome = nome
        self.idade = idade
    
    orbit apresentar():
        warp "Olá, eu sou " + self.nome + " e tenho " + str(self.idade) + " anos."
    
    orbit fazer_aniversario():
        self.idade = self.idade + 1
        emit self.nome + " fez aniversário! Agora tem " + str(self.idade) + " anos."
```

### Instanciação e Uso

```quasar
star pessoa1 = Pessoa("Alice", 25)
star pessoa2 = Pessoa("Bob", 30)

emit pessoa1.apresentar()
pessoa1.fazer_aniversario()
```

### Herança

```quasar
galaxy Estudante(Pessoa):
    orbit init(nome, idade, curso):
        super.init(nome, idade)
        self.curso = curso
        self.notas = []
    
    orbit adicionar_nota(nota):
        append(self.notas, nota)
    
    orbit calcular_media():
        nebula length(self.notas) == 0:
            warp 0
        
        star soma = 0
        nova nota in self.notas:
            star soma = soma + nota
        
        warp soma / length(self.notas)
    
    orbit apresentar():
        warp super.apresentar() + " Estudo " + self.curso + "."
```

### Encapsulamento

```quasar
galaxy ContaBancaria:
    orbit init(titular, saldo_inicial=0):
        self.titular = titular
        self._saldo = saldo_inicial  // Convenção: _ indica privado
    
    orbit depositar(valor):
        nebula valor > 0:
            self._saldo = self._saldo + valor
            warp energy
        warp matter
    
    orbit sacar(valor):
        nebula valor > 0 and valor <= self._saldo:
            self._saldo = self._saldo - valor
            warp energy
        warp matter
    
    orbit get_saldo():
        warp self._saldo
```

### Polimorfismo

```quasar
galaxy Animal:
    orbit fazer_som():
        warp "Som genérico"

galaxy Cachorro(Animal):
    orbit fazer_som():
        warp "Au au!"

galaxy Gato(Animal):
    orbit fazer_som():
        warp "Miau!"

star animais = [Cachorro(), Gato(), Animal()]

nova animal in animais:
    emit animal.fazer_som()
```

---

## 11. Sistema de Módulos

### Importação Básica

```quasar
// Importar módulo completo
import math_utils

// Usar funções do módulo
star resultado = math_utils.calculadora(10, 5, "soma")
```

### Importação Específica

```quasar
// Importar funções específicas
from math_utils import soma, multiplicacao

star a = soma(5, 3)
star b = multiplicacao(4, 7)
```

### Alias de Importação

```quasar
import math_utils as math

star resultado = math.potencia(2, 8)
```

### Criação de Módulos

Arquivo: `meu_modulo.qsr`
```quasar
// Definições exportadas
orbit saudacao(nome):
    warp "Olá, " + nome + "!"

orbit calcular_area_circulo(raio):
    star pi = 3.14159
    warp pi * raio * raio

star CONSTANTE_MODULO = 42

// Uso interno (não exportado)
orbit _funcao_privada():
    emit "Função privada do módulo"
```

Uso do módulo:
```quasar
import meu_modulo

emit meu_modulo.saudacao("Mundo")
star area = meu_modulo.calcular_area_circulo(5)
emit str(meu_modulo.CONSTANTE_MODULO)
```

### Módulos da Biblioteca Padrão

```quasar
// Módulo matemático
import math
star raiz = math.sqrt(16)
star seno = math.sin(1.57)

// Módulo de data/hora
import datetime
star agora = datetime.now()
star formatada = datetime.format(agora, "DD/MM/YYYY")

// Módulo de arquivo
import file_io
star conteudo = file_io.read_file("dados.txt")
file_io.write_file("saida.txt", "Dados processados")
```

---

## 12. Gerenciamento de Memória

### Sistema Automático

Quasar possui coleta de lixo automática, mas oferece controle fino quando necessário.

### Alocação Manual

```quasar
// Alocar bloco de memória
star bloco = allocate(1024, "Dados importantes")
emit "Bloco alocado - ID: " + str(bloco.id)

// Liberar memória
deallocate(bloco.id)
```

### Coleta de Lixo

```quasar
// Forçar coleta de lixo
star coletados = gc()
emit "Objetos coletados: " + str(coletados)

// Estatísticas de memória
star stats = memoryStats()
emit "Memória em uso: " + str(stats.quasar.totalAllocated) + " bytes"
emit "RSS do processo: " + str(stats.process.rss) + " MB"
```

### Object Pool

```quasar
// Criar pool de objetos
star factory = () => ({ dados: "novo objeto", timestamp: now() })
star pool = createPool(factory, 10)

// Usar objetos do pool
star obj1 = pool.acquire()
star obj2 = pool.acquire()

// Retornar ao pool
pool.release(obj1)
pool.release(obj2)

// Estatísticas do pool
star poolStats = pool.stats()
emit "Objetos disponíveis: " + str(poolStats.available)
```

### Monitoramento de Stack

```quasar
// Profundidade atual da pilha
star depth = getStackDepth()

// Stack trace
star trace = getStackTrace()
nova frame in trace:
    emit "Frame: " + frame
```

---

## 13. Programação Concorrente

### Promises

```quasar
// Criar promise
star promise = createPromise((resolve, reject) => {
    // Operação assíncrona simulada
    sleep(1000)
    resolve("Operação concluída!")
})

// Usar promise
promise.then((resultado) => {
    emit "Sucesso: " + resultado
}).catch((erro) => {
    emit "Erro: " + erro
})
```

### Async/Await

```quasar
// Função assíncrona
orbit operacao_assincrona():
    emit "Iniciando operação..."
    star resultado = await sleep(2000)
    emit "Operação concluída!"
    warp "Resultado da operação"

// Uso
star promise = async(operacao_assincrona)
```

### Thread Pool

```quasar
// Submeter tarefa ao pool
star tarefa = submitTask(() => {
    // Processamento pesado simulado
    sleep(1000)
    warp "Processamento concluído"
})

// Estatísticas do pool
star stats = threadPoolStats()
emit "Threads ativas: " + str(stats.busy)
emit "Threads ociosas: " + str(stats.idle)
```

### Operações Paralelas

```quasar
// Promise.all - aguardar todas
star tarefas = [
    submitTask(() => "Resultado A"),
    submitTask(() => "Resultado B"),
    submitTask(() => "Resultado C")
]

star resultados = all(tarefas)
// resultados conterá ["Resultado A", "Resultado B", "Resultado C"]

// Promise.race - primeira a completar
star primeira = race(tarefas)
```

### Mapeamento Paralelo

```quasar
star numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// Processar lista em paralelo
star dobrados = parallelMap(numeros, (x) => {
    // Simulação de processamento pesado
    sleep(random_int(100, 500))
    warp x * 2
})

emit "Números dobrados: " + str(dobrados)
```

### Corrotinas

```quasar
// Criar corrotina
star processador = (valor) => {
    emit "Processando: " + str(valor)
    warp "Processado: " + str(valor)
}

star corrotina = createCoroutine(processador)

// Executar próximo passo
star resultado = corrotina.next("dados de entrada")
emit str(resultado)
```

---

## 14. Programação Orientada a Eventos

### Event Bus

```quasar
// Criar event bus
star eventBus = CosmicEventBus({
    enableEventStore: energy,
    maxEventStoreSize: 1000
})

// Registrar handler de evento
star subscriptionId = eventBus.stellar_subscribe("user.created", (event) => {
    emit "Usuário criado: " + event.payload.name
    warp "Handler executado com sucesso"
})
```

### Publicação de Eventos

```quasar
// Criar evento
star evento = CosmicEvent("user.created", {
    userId: 123,
    name: "Alice",
    email: "alice@example.com"
})

// Publicar evento
star resultado = eventBus.nova_publish(evento)
emit "Evento publicado para " + str(resultado.totalSubscribers) + " subscribers"
```

### Domain Events

```quasar
// Evento de domínio
star domainEvent = CosmicDomainEvent(
    "user-123",           // ID do agregado
    "email.changed",      // Tipo do evento
    {                     // Payload
        oldEmail: "old@example.com",
        newEmail: "new@example.com"
    },
    5                     // Versão do agregado
)

eventBus.nova_publish(domainEvent)
```

### Middleware de Eventos

```quasar
// Middleware de logging
star loggingMiddleware = (event, context) => {
    emit "Processando evento: " + event.eventType
    warp event  // Retorna evento modificado se necessário
}

// Adicionar middleware
eventBus.stellar_add_middleware(loggingMiddleware, "pre", 10)
```

### Sagas (Transações Distribuídas)

```quasar
// Definir saga
star orderSaga = CosmicSaga("order-processing-001")

orderSaga.stellar_add_step("validate-order", 
    async (context) => {
        emit "Validando pedido..."
        warp { orderValid: energy }
    },
    async (result, context) => {
        emit "Desfazendo validação..."
    }
)

orderSaga.stellar_add_step("reserve-inventory",
    async (context) => {
        emit "Reservando estoque..."
        warp { inventoryReserved: energy, reservationId: "inv_123" }
    },
    async (result, context) => {
        emit "Liberando reserva de estoque..."
    }
)

// Executar saga
star result = orderSaga.nova_execute(eventBus, { orderId: 456 })
```

---

## 15. Entrada e Saída (I/O)

### Operações de Arquivo

#### Leitura e Escrita Básica

```quasar
// Escrever arquivo
star conteudo = "Este é o conteúdo do arquivo."
star resultado = write_file("exemplo.txt", conteudo)
emit resultado

// Ler arquivo
star dados = read_file("exemplo.txt")
emit "Conteúdo: " + dados

// Verificar existência
nebula file_exists("exemplo.txt"):
    emit "Arquivo existe!"
comet:
    emit "Arquivo não encontrado."
```

#### Informações de Arquivo

```quasar
star info = get_file_info("exemplo.txt")
emit "Nome: " + info.name
emit "Tamanho: " + str(info.size) + " bytes"
emit "Criado em: " + info.created
emit "Modificado em: " + info.modified
```

#### Operações de Diretório

```quasar
// Diretório atual
star dirAtual = get_cwd()
emit "Diretório atual: " + dirAtual

// Listar conteúdo
star arquivos = list_dir(".")
nova arquivo in arquivos:
    emit "- " + arquivo

// Criar diretório
create_dir("novo_diretorio")

// Mudar diretório
change_dir("novo_diretorio")
```

### Processamento de Dados

#### CSV

```quasar
// Criar arquivo CSV
star csvData = "Nome,Idade,Cidade\nAlice,25,São Paulo\nBob,30,Rio de Janeiro"
write_file("dados.csv", csvData)

// Ler CSV
star linhas = read_csv("dados.csv")
nova linha in linhas:
    emit "Linha: " + str(linha)
```

#### Busca de Arquivos

```quasar
// Encontrar arquivos por padrão
star txtFiles = find_files(".", ".txt")
emit "Arquivos .txt encontrados:"
nova arquivo in txtFiles:
    emit "- " + arquivo
```

### Entrada do Usuário

```quasar
// Entrada simples
star nome = absorb("Digite seu nome: ")
emit "Olá, " + nome + "!"

// Entrada com validação
orbit obter_idade():
    void energy:
        star entrada = absorb("Digite sua idade: ")
        star idade = int(entrada)
        
        nebula idade > 0 and idade < 120:
            warp idade
        comet:
            emit "Idade inválida. Tente novamente."

star idadeUsuario = obter_idade()
emit "Sua idade é: " + str(idadeUsuario)
```

---

## 16. Tratamento de Erros

### Try/Catch Básico

```quasar
try:
    star resultado = 10 / 0  // Erro: divisão por zero
    emit str(resultado)
catch erro:
    emit "Erro capturado: " + erro
finally:
    emit "Bloco finally sempre executa"
```

### Tratamento Específico

```quasar
orbit dividir(a, b):
    try:
        nebula b == 0:
            throw "Divisão por zero não é permitida"
        warp a / b
    catch erro:
        emit "Erro na divisão: " + erro
        warp space

star resultado = dividir(10, 0)
```

### Validação de Dados

```quasar
orbit validar_email(email):
    nebula not ("@" in email):
        throw "Email deve conter @"
    
    nebula length(email) < 5:
        throw "Email muito curto"
    
    warp energy

try:
    validar_email("usuario@exemplo.com")
    emit "Email válido!"
catch erro:
    emit "Email inválido: " + erro
```

### Tratamento de Arquivo

```quasar
orbit ler_arquivo_seguro(caminho):
    try:
        nebula not file_exists(caminho):
            throw "Arquivo não encontrado: " + caminho
        
        star conteudo = read_file(caminho)
        warp conteudo
    catch erro:
        emit "Erro ao ler arquivo: " + erro
        warp space
```

---

## 17. Biblioteca Padrão

### Funções Matemáticas

```quasar
// Funções básicas
star absoluto = abs(-42)        // 42
star maximo = max(10, 25, 5)    // 25
star minimo = min(10, 25, 5)    // 5
star raizQuadrada = sqrt(16)    // 4.0
star potencia = pow(2, 8)       // 256

// Logaritmos
star logNatural = log(2.718)    // ~1.0
star logBase10 = log10(100)     // 2.0

// Trigonometria
star seno = sin(1.57)           // ~1.0
star cosseno = cos(0)           // 1.0
star tangente = tan(0.785)      // ~1.0
```

### Funções de String

```quasar
star texto = "Quasar Programming"

// Transformações
star maiuscula = upper(texto)       // "QUASAR PROGRAMMING"
star minuscula = lower(texto)       // "quasar programming"
star limpo = trim("  texto  ")      // "texto"

// Busca e substituição
star posicao = find(texto, "gram")   // 9
star indice = indexOf(texto, "Pro")  // 7
star substituido = replace(texto, "Quasar", "Nova")

// Divisão e junção
star palavras = split(texto, " ")   // ["Quasar", "Programming"]
star junto = join(palavras, "-")    // "Quasar-Programming"

// Substrings
star parte = substring(texto, 0, 6)  // "Quasar"
star caractere = charAt(texto, 0)    // "Q"

// Verificações
star comecaCom = startsWith(texto, "Qua")  // energy
star terminaCom = endsWith(texto, "ing")   // energy

// Padding
star preenchido = padStart("42", 5, "0")   // "00042"
```

### Funções de Lista

```quasar
star lista = [3, 1, 4, 1, 5, 9]

// Informações básicas
star tamanho = length(lista)        // 6
star vazia = length([]) == 0        // energy

// Modificações
push(lista, 2)                      // Adiciona no final
star removido = pop(lista)          // Remove do final
star nova_lista = append(lista, 7)  // Cria nova lista com elemento

// Ordenação
star ordenada = sort(lista)         // [1, 1, 2, 3, 4, 5, 7, 9]
star reversa = reverse(lista)       // [9, 7, 5, 4, 3, 2, 1, 1]
```

### Funções de Data/Hora

```quasar
// Data atual
star agora = Date()
star timestamp = now()

// Componentes
star ano = getYear(agora)
star mes = getMonth(agora)
star dia = getDay(agora)
star hora = getHour(agora)
star minuto = getMinute(agora)
star segundo = getSecond(agora)
star diaSemana = getWeekday(agora)

// Formatação
star formatada = formatDate(agora, "DD/MM/YYYY HH:mm:ss")

// Operações
star futuro = addDays(agora, 7)
star masTarde = addMonths(agora, 3)
star diferenca = daysBetween(agora, futuro)

// Verificações
star bissexto = isLeapYear(2024)
```

### Funções de Caractere

```quasar
star char = "A"

// Códigos
star codigo = charCode(char)        // 65
star decodificado = charFromCode(65) // "A"

// Verificações
star alfabetico = isAlpha(char)     // energy
star digito = isDigit("5")          // energy
star alfanumerico = isAlphaNum("A") // energy
star maiusculo = isUpper(char)      // energy
star minusculo = isLower("a")       // energy
star espacoEmBranco = isWhitespace(" ") // energy

// Comparação
star comparacao = charCompare("A", "B")  // -1
```

### Funções Aleatórias

```quasar
// Números aleatórios
star aleatorio = random()              // 0.0 a 1.0
star inteiroAleatorio = random_int(1, 100) // 1 a 100

// Geração de dados aleatórios
star numeros = []
nova i in range(10):
    append(numeros, random_int(1, 50))

star numeroAleatorio = choice(numeros)  // Escolhe elemento aleatório
```

---

## 18. Ferramentas e Utilitários

### REPL (Read-Eval-Print Loop)

```bash
# Iniciar REPL
node index.js

# Comandos no REPL
🌌 quasar> help                    # Ajuda
🌌 quasar> version                 # Versão
🌌 quasar> star x = 42            # Código Quasar
🌌 quasar> emit x                  # Resultado: 42
🌌 quasar> echo "test" > file.txt  # Comandos shell
🌌 quasar> cat file.txt            # Comandos shell
🌌 quasar> exit                    # Sair
```

### Executar Arquivos

```bash
# Executar arquivo Quasar
node index.js meu_programa.qsr

# Executar com argumentos
node index.js programa.qsr arg1 arg2
```

### Depuração

```quasar
// Debug básico
emit "Valor de x: " + str(x)
emit type(variavel)

// Stack trace
star trace = getStackTrace()
nova frame in trace:
    emit frame

// Profundidade da pilha
emit "Stack depth: " + str(getStackDepth())
```

### Testes

```quasar
// Função de teste simples
orbit test(nome, funcao_teste):
    try:
        funcao_teste()
        emit "✅ " + nome + " - PASSOU"
    catch erro:
        emit "❌ " + nome + " - FALHOU: " + erro

orbit assert_equal(esperado, atual):
    nebula esperado != atual:
        throw "Esperado: " + str(esperado) + ", Atual: " + str(atual)

// Exemplo de teste
test("Soma básica", () => {
    star resultado = 2 + 2
    assert_equal(4, resultado)
})
```

---

## 19. Melhores Práticas

### Convenções de Nomenclatura

```quasar
// Variáveis: snake_case
star nome_usuario = "Alice"
star idade_maxima = 100

// Funções: snake_case
orbit calcular_media(lista):
    // ...

// Classes: PascalCase
galaxy ContadorEstrelas:
    // ...

// Constantes: UPPER_SNAKE_CASE
star PI = 3.14159
star VELOCIDADE_LUZ = 299792458
```

### Estrutura de Projeto

```
meu_projeto/
├── src/
│   ├── main.qsr           # Arquivo principal
│   ├── utils/
│   │   ├── math.qsr       # Utilitários matemáticos
│   │   └── string.qsr     # Utilitários de string
│   ├── models/
│   │   ├── user.qsr       # Modelo de usuário
│   │   └── product.qsr    # Modelo de produto
│   └── services/
│       ├── api.qsr        # Serviços de API
│       └── database.qsr   # Acesso a dados
├── tests/
│   ├── test_utils.qsr     # Testes dos utilitários
│   └── test_models.qsr    # Testes dos modelos
└── README.md
```

### Tratamento de Erros

```quasar
// Sempre validar entradas
orbit dividir(a, b):
    nebula type(a) != "number" or type(b) != "number":
        throw "Argumentos devem ser números"
    
    nebula b == 0:
        throw "Divisão por zero não permitida"
    
    warp a / b

// Usar try/catch para operações que podem falhar
orbit ler_configuracao(arquivo):
    try:
        star conteudo = read_file(arquivo)
        warp parse_json(conteudo)
    catch erro:
        emit "Erro ao ler configuração: " + erro
        warp {}  // Configuração padrão
```

### Performance

```quasar
// Use object pooling para objetos frequentemente criados
star objectPool = createPool(() => ({ data: space }), 100)

orbit processar_dados(dados):
    star obj = objectPool.acquire()
    try:
        obj.data = dados
        // Processar...
        warp obj.data
    finally:
        objectPool.release(obj)

// Prefira operações assíncronas para I/O
star dados = async(() => {
    star conteudo = read_file("grande_arquivo.txt")
    warp processar(conteudo)
})
```

### Documentação

```quasar
/*
 * Calcula a média aritmética de uma lista de números
 * @param numeros Lista de números para calcular a média
 * @return Média dos números ou 0 se a lista estiver vazia
 */
orbit calcular_media(numeros):
    nebula length(numeros) == 0:
        warp 0
    
    star soma = functional_reduce(numeros, (a, b) => a + b, 0)
    warp soma / length(numeros)
```

---

## 20. Exemplos Avançados

### Sistema de Cache

```quasar
galaxy Cache:
    orbit init(max_size=100):
        self.data = {}
        self.access_order = []
        self.max_size = max_size
    
    orbit get(key):
        nebula key in self.data:
            // Atualizar ordem de acesso
            self._update_access(key)
            warp self.data[key]
        warp space
    
    orbit set(key, value):
        nebula key in self.data:
            self.data[key] = value
            self._update_access(key)
        comet:
            nebula length(self.data) >= self.max_size:
                self._evict_lru()
            
            self.data[key] = value
            append(self.access_order, key)
    
    orbit _update_access(key):
        // Remove da posição atual e adiciona no final
        star index = indexOf(self.access_order, key)
        self.access_order = [
            ...slice(self.access_order, 0, index),
            ...slice(self.access_order, index + 1)
        ]
        append(self.access_order, key)
    
    orbit _evict_lru():
        star lru_key = self.access_order[0]
        delete self.data[lru_key]
        self.access_order = slice(self.access_order, 1)

// Uso do cache
star cache = Cache(50)
cache.set("user_123", {"name": "Alice", "age": 25})
star user = cache.get("user_123")
```

### Sistema de Eventos Complexo

```quasar
galaxy EventDrivenSystem:
    orbit init():
        self.event_bus = CosmicEventBus()
        self.processors = {}
        self.setup_handlers()
    
    orbit setup_handlers():
        // Handler para eventos de usuário
        self.event_bus.stellar_subscribe("user.created", (event) => {
            self.process_user_created(event)
        })
        
        self.event_bus.stellar_subscribe("user.updated", (event) => {
            self.process_user_updated(event)
        })
        
        // Handler para eventos de sistema
        self.event_bus.stellar_subscribe("system.error", (event) => {
            self.handle_system_error(event)
        }, { priority: 10 })
    
    orbit process_user_created(event):
        star user_data = event.payload
        emit "Novo usuário criado: " + user_data.name
        
        // Gerar eventos derivados
        star welcome_event = CosmicEvent("user.welcome", {
            userId: user_data.id,
            email: user_data.email
        })
        
        star analytics_event = CosmicEvent("analytics.user_signup", {
            userId: user_data.id,
            timestamp: now(),
            source: event.metadata.source
        })
        
        self.event_bus.nova_publish(welcome_event)
        self.event_bus.nova_publish(analytics_event)
    
    orbit handle_system_error(event):
        star error_data = event.payload
        emit "Erro do sistema: " + error_data.message
        
        // Log para arquivo
        star log_entry = formatDate(Date(), "YYYY-MM-DD HH:mm:ss") + 
                        " [ERROR] " + error_data.message + "\n"
        
        try:
            star existing = read_file("system.log")
            write_file("system.log", existing + log_entry)
        catch:
            write_file("system.log", log_entry)

// Simulação de uso
star system = EventDrivenSystem()

// Simular evento de criação de usuário
star user_event = CosmicEvent("user.created", {
    id: 123,
    name: "Alice Silva",
    email: "alice@example.com"
})

system.event_bus.nova_publish(user_event)
```

### Processamento de Dados em Pipeline

```quasar
galaxy DataPipeline:
    orbit init():
        self.stages = []
        self.error_handlers = []
    
    orbit add_stage(name, processor):
        append(self.stages, {
            name: name,
            processor: processor
        })
        warp self
    
    orbit add_error_handler(handler):
        append(self.error_handlers, handler)
        warp self
    
    orbit process(data):
        star current_data = data
        star stage_results = []
        
        nova stage in self.stages:
            try:
                emit "Processando stage: " + stage.name
                star start_time = now()
                
                star result = stage.processor(current_data)
                
                star end_time = now()
                star duration = end_time - start_time
                
                append(stage_results, {
                    stage: stage.name,
                    duration: duration,
                    success: energy,
                    input_size: length(str(current_data)),
                    output_size: length(str(result))
                })
                
                star current_data = result
                
            catch error:
                emit "Erro no stage " + stage.name + ": " + error
                
                append(stage_results, {
                    stage: stage.name,
                    success: matter,
                    error: error
                })
                
                // Executar handlers de erro
                nova handler in self.error_handlers:
                    handler(stage.name, error, current_data)
                
                warp {
                    success: matter,
                    error: error,
                    stage: stage.name,
                    results: stage_results
                }
        
        warp {
            success: energy,
            data: current_data,
            results: stage_results
        }

// Exemplo de uso
star pipeline = DataPipeline()

// Adicionar stages de processamento
pipeline.add_stage("validate", (data) => {
    nebula not data or length(data) == 0:
        throw "Dados vazios"
    warp data
})

pipeline.add_stage("normalize", (data) => {
    // Normalizar strings
    nebula type(data) == "string":
        warp trim(lower(data))
    warp data
})

pipeline.add_stage("enrich", (data) => {
    // Enriquecer com metadados
    warp {
        original: data,
        processed_at: now(),
        length: length(str(data))
    }
})

// Adicionar handler de erro
pipeline.add_error_handler((stage, error, data) => {
    star log_message = "Pipeline error in " + stage + ": " + error
    emit log_message
    write_file("pipeline_errors.log", log_message + "\n")
})

// Processar dados
star input_data = "  HELLO WORLD  "
star result = pipeline.process(input_data)

nebula result.success:
    emit "Pipeline concluído com sucesso!"
    emit "Resultado: " + str(result.data)
comet:
    emit "Pipeline falhou: " + result.error
```

### Sistema de Configuração Dinâmica

```quasar
galaxy ConfigManager:
    orbit init(config_file="config.json"):
        self.config_file = config_file
        self.config = {}
        self.watchers = []
        self.load_config()
    
    orbit load_config():
        try:
            nebula file_exists(self.config_file):
                star content = read_file(self.config_file)
                self.config = parse_json(content)
            comet:
                self.config = self.get_default_config()
                self.save_config()
            
            emit "Configuração carregada de " + self.config_file
        catch error:
            emit "Erro ao carregar configuração: " + error
            self.config = self.get_default_config()
    
    orbit get(key, default_value=space):
        star keys = split(key, ".")
        star current = self.config
        
        nova k in keys:
            nebula k in current:
                star current = current[k]
            comet:
                warp default_value
        
        warp current
    
    orbit set(key, value):
        star keys = split(key, ".")
        star current = self.config
        
        // Navegar até o penúltimo nível
        nova i in range(length(keys) - 1):
            star k = keys[i]
            nebula not (k in current):
                current[k] = {}
            star current = current[k]
        
        // Definir valor final
        star last_key = keys[length(keys) - 1]
        current[last_key] = value
        
        // Notificar watchers
        self.notify_watchers(key, value)
        
        // Salvar automaticamente
        self.save_config()
    
    orbit watch(key_pattern, callback):
        append(self.watchers, {
            pattern: key_pattern,
            callback: callback
        })
    
    orbit notify_watchers(key, value):
        nova watcher in self.watchers:
            nebula self.key_matches_pattern(key, watcher.pattern):
                try:
                    watcher.callback(key, value)
                catch error:
                    emit "Erro em watcher: " + error
    
    orbit key_matches_pattern(key, pattern):
        // Implementação simples de pattern matching
        nebula pattern == "*":
            warp energy
        
        warp startsWith(key, pattern)
    
    orbit get_default_config():
        warp {
            app: {
                name: "Quasar App",
                version: "1.0.0",
                debug: matter
            },
            database: {
                host: "localhost",
                port: 5432,
                name: "quasar_db"
            },
            cache: {
                enabled: energy,
                ttl: 3600
            }
        }
    
    orbit save_config():
        try:
            star json_content = stringify_json(self.config, 2)
            write_file(self.config_file, json_content)
        catch error:
            emit "Erro ao salvar configuração: " + error

// Uso do sistema de configuração
star config = ConfigManager("app_config.json")

// Registrar watchers
config.watch("app.*", (key, value) => {
    emit "Configuração da app mudou: " + key + " = " + str(value)
})

config.watch("database.*", (key, value) => {
    emit "Configuração do DB mudou: " + key + " = " + str(value)
})

// Usar configurações
star app_name = config.get("app.name")
star db_port = config.get("database.port", 3306)
star cache_enabled = config.get("cache.enabled")

emit "App: " + app_name
emit "DB Port: " + str(db_port)
emit "Cache: " + str(cache_enabled)

// Alterar configuração
config.set("app.debug", energy)
config.set("database.pool_size", 20)
```

---

## Conclusão

Esta documentação apresenta a linguagem Quasar em sua totalidade, desde conceitos básicos até implementações avançadas. Quasar oferece:

- **Sintaxe Intuitiva**: Inspirada no cosmos, fácil de aprender
- **Múltiplos Paradigmas**: Flexibilidade para diferentes estilos
- **Recursos Avançados**: Concorrência, eventos, gerenciamento de memória
- **Biblioteca Rica**: Funções para todas as necessidades
- **Extensibilidade**: Sistema de módulos robusto

### Próximos Passos

1. **Experimente**: Use o REPL para explorar a linguagem
2. **Pratique**: Execute os exemplos e testes fornecidos
3. **Construa**: Crie seus próprios projetos em Quasar
4. **Contribua**: Participe do desenvolvimento da linguagem
5. **Compartilhe**: Ensine outros sobre Quasar

### Recursos Adicionais

- [Repositório GitHub](https://github.com/your-repo/quasar-language)
- [Exemplos de Código](./examples/)
- [Testes Automatizados](./tests/)
- [API Reference](./api_reference.md)
- [Contribuição](./CONTRIBUTING.md)

---

*"Em Quasar, cada linha de código é uma estrela no seu universo de possibilidades."* ⭐

Versão da Documentação: 2.0.0
Última Atualização: 2024