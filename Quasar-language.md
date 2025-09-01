# 🌌 QUASAR PROGRAMMING LANGUAGE - DOCUMENTAÇÃO COMPLETA

**Versão:** 2.0.0-stable "Stellar"  
**Data de Release:** 2025-09-01  
**Runtime:** Node.js Runtime  

---

## 📚 SUMÁRIO

1. [Introdução](#-introdução)
2. [Instalação e Configuração](#-instalação-e-configuração)
3. [Primeiro Programa](#-primeiro-programa)
4. [Sintaxe Básica](#-sintaxe-básica)
5. [Tipos de Dados](#-tipos-de-dados)
6. [Variáveis](#-variáveis)
7. [Operadores](#-operadores)
8. [Estruturas de Controle](#-estruturas-de-controle)
9. [Funções](#-funções)
10. [Programação Orientada a Objetos](#-programação-orientada-a-objetos)
11. [Coleções](#-coleções)
12. [Funções Built-in](#-funções-built-in)
13. [Módulos e Importação](#-módulos-e-importação)
14. [Programação Funcional](#-programação-funcional)
15. [Programação Reativa](#-programação-reativa)
16. [Padrões de Projeto](#-padrões-de-projeto)
17. [Tratamento de Erros](#-tratamento-de-erros)
18. [Projetos Práticos](#-projetos-práticos)
19. [Ferramentas e CLI](#-ferramentas-e-cli)
20. [Boas Práticas](#-boas-práticas)
21. [Referência Completa](#-referência-completa)

---

## 🌌 INTRODUÇÃO

**Quasar** é uma linguagem de programação moderna com sintaxe inspirada no cosmos. Projetada para ser **expressiva**, **legível** e **poderosa**, combina conceitos de programação imperativa, orientada a objetos, funcional e reativa.

### Características Principais

- 🌟 **Sintaxe Cósmica**: Keywords inspirados no universo
- 🚀 **Multi-paradigma**: Imperativo, OOP, Funcional, Reativo
- ⚡ **Alto Desempenho**: Runtime otimizado em Node.js
- 🔧 **50+ Funções Built-in**: Biblioteca padrão completa
- 🎯 **Tipagem Dinâmica**: Flexibilidade com segurança
- 📦 **Sistema de Módulos**: Importação e reutilização de código

### Filosofia da Linguagem

```qsr
# Como o universo é vasto e interconectado,
# Quasar conecta diferentes paradigmas de programação
# em uma sintaxe elegante e expressiva
```

---

## 🛠️ INSTALAÇÃO E CONFIGURAÇÃO

### Pré-requisitos

- **Node.js** 14+ (recomendado 18+)
- Sistema operacional: Linux, macOS, Windows

### Instalação

1. **Clone o repositório**:
```bash
git clone https://github.com/usuario/quasar.git
cd quasar
```

2. **Instale dependências**:
```bash
npm install
```

3. **Torne o executável global**:
```bash
npm link
# ou
chmod +x index.js
ln -s $(pwd)/index.js /usr/local/bin/quasar
```

### Verificando a Instalação

```bash
quasar --version
```

Deve exibir:
```
🌌 QUASAR LANGUAGE 🌌
Version: Quasar 2.0.0-stable "Stellar"
Release: 2025-09-01
```

---

## 🚀 PRIMEIRO PROGRAMA

### Hello Universe

Crie um arquivo `hello.qsr`:

```qsr
# Meu primeiro programa Quasar
emit "Hello, Universe! 🌌"
```

Execute:
```bash
quasar hello.qsr
```

Saída:
```
Hello, Universe! 🌌
```

### Programa Interativo

```qsr
# Programa interativo básico
star name = "Cosmic Programmer"
star age = 25

emit "👋 Olá, " + name + "!"
emit "🎂 Você tem " + str(age) + " anos"

nebula age >= 18:
    emit "✅ Você é maior de idade"
comet:
    emit "⚠️ Você é menor de idade"
```

---

## 📝 SINTAXE BÁSICA

### Comentários

```qsr
# Comentário de linha única

# Comentários podem ser usados
# em múltiplas linhas assim
```

### Keywords Cósmicos

| Keyword | Equivalente | Uso |
|---------|-------------|-----|
| `star` | var/let | Declarar variáveis |
| `orbit` | function | Declarar funções |
| `galaxy` | class | Declarar classes |
| `nebula` | if | Condicional |
| `comet` | else | Senão |
| `void` | while | Loop while |
| `spin` | for | Loop for |
| `warp` | return | Retornar valor |
| `emit` | print | Exibir saída |
| `energy` | true | Verdadeiro |
| `matter` | false | Falso |
| `space` | null | Valor nulo |
| `self` | this | Auto-referência |
| `quantum` | import | Importar módulo |

### Convenções de Nomenclatura

```qsr
# Variáveis: snake_case
star user_name = "João"
star max_speed = 300000000

# Funções: snake_case
orbit calculate_distance():
    # código

# Classes: PascalCase
galaxy SpaceShip:
    # código

# Constantes: UPPER_CASE
star LIGHT_SPEED = 299792458
```

---

## 🎭 TIPOS DE DADOS

### Tipos Primitivos

#### Números
```qsr
star integer_num = 42
star float_num = 3.14159
star scientific = 1.23e-4
star negative = -273
```

#### Strings
```qsr
star simple_string = "Hello Universe"
star with_quotes = 'Single quotes work too'
star multiline = "Line 1\nLine 2\nLine 3"
star escaped = "Quote: \"Hello\""
```

#### Booleanos
```qsr
star is_active = energy      # true
star is_disabled = matter    # false
```

#### Nulo
```qsr
star empty_value = space     # null/none
```

### Verificação de Tipos

```qsr
star value = 42
emit type(value)           # "number"

star text = "Hello"
emit type(text)            # "string"

star flag = energy
emit type(flag)            # "energy"

star nothing = space
emit type(nothing)         # "space"
```

---

## 📊 VARIÁVEIS

### Declaração

```qsr
# Declaração simples
star name = "Quasar"

# Múltiplas declarações
star x = 10
star y = 20
star z = 30
```

### Escopo de Variáveis

```qsr
star global_var = "Eu sou global"

orbit test_scope():
    star local_var = "Eu sou local"
    emit global_var    # ✅ Acessa global
    emit local_var     # ✅ Acessa local

test_scope()
emit global_var        # ✅ Acessa global
# emit local_var       # ❌ Erro: não definida
```

### Reassignação

```qsr
star counter = 0
emit "Inicial: " + str(counter)

counter = counter + 1
emit "Depois: " + str(counter)

counter = 100
emit "Final: " + str(counter)
```

---

## ⚙️ OPERADORES

### Aritméticos

```qsr
star a = 10
star b = 3

emit a + b      # 13 - Adição
emit a - b      # 7  - Subtração  
emit a * b      # 30 - Multiplicação
emit a / b      # 3.33 - Divisão
emit a % b      # 1  - Módulo
emit a ** b     # 1000 - Potência
```

### Comparação

```qsr
star x = 5
star y = 10

emit x == y     # matter - Igual
emit x != y     # energy - Diferente
emit x < y      # energy - Menor
emit x <= y     # energy - Menor igual
emit x > y      # matter - Maior
emit x >= y     # matter - Maior igual
```

### Lógicos

```qsr
star p = energy
star q = matter

emit p and q    # matter - E lógico
emit p or q     # energy - OU lógico
emit not p      # matter - NÃO lógico
```

### Atribuição

```qsr
star num = 10

num = num + 5   # Atribuição simples
num += 5        # Atribuição com adição
num -= 3        # Atribuição com subtração
```

### Operador IN

```qsr
star numbers = [1, 2, 3, 4, 5]
emit 3 in numbers           # energy

star text = "Hello World"
emit "World" in text        # energy

star person = {"name": "João", "age": 30}
emit "name" in person       # energy
```

---

## 🔀 ESTRUTURAS DE CONTROLE

### Condicionais

#### If/Else (nebula/comet)

```qsr
star age = 18

nebula age >= 18:
    emit "Você é maior de idade"
comet:
    emit "Você é menor de idade"
```

#### If/Else if/Else

```qsr
star score = 85

nebula score >= 90:
    emit "Nota A - Excelente!"
nebula score >= 80:
    emit "Nota B - Muito bom!"
nebula score >= 70:
    emit "Nota C - Bom"
nebula score >= 60:
    emit "Nota D - Regular"
comet:
    emit "Nota F - Reprovado"
```

### Loops

#### While (void)

```qsr
star i = 0
void i < 5:
    emit "Contando: " + str(i)
    i = i + 1
```

#### For com Range (spin)

```qsr
# For básico
spin i in range(5):
    emit "Número: " + str(i)

# For com lista
star planets = ["Mercury", "Venus", "Earth", "Mars"]
spin planet in planets:
    emit "Planeta: " + planet
```

#### Controle de Loop

```qsr
spin i in range(10):
    nebula i == 5:
        break        # Sai do loop
    nebula i % 2 == 0:
        continue     # Pula iteração
    emit "Ímpar: " + str(i)
```

---

## 🛸 FUNÇÕES

### Declaração Básica

```qsr
orbit greet(name):
    emit "Hello, " + name + "!"

greet("Universe")
```

### Parâmetros e Retorno

```qsr
orbit add_numbers(a, b):
    star result = a + b
    warp result

star sum = add_numbers(5, 3)
emit "Soma: " + str(sum)
```

### Parâmetros Padrão

```qsr
orbit power(base, exponent = 2):
    warp base ** exponent

emit power(3)      # 9 (3²)
emit power(3, 3)   # 27 (3³)
```

### Funções Lambda

```qsr
# Função lambda simples
star square = (x) => x * x
emit square(5)     # 25

# Lambda com múltiplos parâmetros
star add = (a, b) => a + b
emit add(3, 4)     # 7

# Lambda como parâmetro
orbit apply_operation(numbers, operation):
    star result = []
    star i = 0
    void i < length(numbers):
        result = append(result, operation(numbers[i]))
        i = i + 1
    warp result

star nums = [1, 2, 3, 4, 5]
star doubled = apply_operation(nums, (x) => x * 2)
emit doubled       # [2, 4, 6, 8, 10]
```

### Closures

```qsr
orbit create_counter():
    star count = 0
    
    orbit increment():
        count = count + 1
        warp count
    
    warp increment

star counter1 = create_counter()
star counter2 = create_counter()

emit counter1()    # 1
emit counter1()    # 2
emit counter2()    # 1
```

---

## 🌌 PROGRAMAÇÃO ORIENTADA A OBJETOS

### Classes Básicas (galaxy)

```qsr
galaxy Person:
    orbit init(name, age):
        self.name = name
        self.age = age
    
    orbit greet():
        emit "Hi, I'm " + self.name
    
    orbit have_birthday():
        self.age = self.age + 1
        emit self.name + " is now " + str(self.age)

# Usar a classe
star person = Person("Alice", 25)
person.greet()
person.have_birthday()
```

### Herança

```qsr
# Classe base
galaxy Animal:
    orbit init(name, species):
        self.name = name
        self.species = species
    
    orbit speak():
        emit self.name + " makes a sound"

# Classe derivada
galaxy Dog(Animal):
    orbit init(name):
        # Chama construtor da classe pai
        self.name = name
        self.species = "Canis lupus"
    
    orbit speak():
        emit self.name + " barks: Woof!"
    
    orbit fetch():
        emit self.name + " fetches the ball"

# Uso
star dog = Dog("Rex")
dog.speak()    # Rex barks: Woof!
dog.fetch()    # Rex fetches the ball
```

### Encapsulamento

```qsr
galaxy BankAccount:
    orbit init(owner, initial_balance = 0):
        self.owner = owner
        self._balance = initial_balance  # "Privado"
    
    orbit deposit(amount):
        nebula amount > 0:
            self._balance = self._balance + amount
            emit "Deposited: $" + str(amount)
        comet:
            emit "Invalid deposit amount"
    
    orbit withdraw(amount):
        nebula amount > 0 and amount <= self._balance:
            self._balance = self._balance - amount
            emit "Withdrawn: $" + str(amount)
        comet:
            emit "Invalid withdrawal"
    
    orbit get_balance():
        warp self._balance

star account = BankAccount("Alice", 1000)
account.deposit(500)
account.withdraw(200)
emit "Balance: $" + str(account.get_balance())
```

---

## 📦 COLEÇÕES

### Listas

```qsr
# Criação
star empty_list = []
star numbers = [1, 2, 3, 4, 5]
star mixed = [1, "hello", energy, 3.14]

# Acesso
emit numbers[0]        # 1 (primeiro elemento)
emit numbers[-1]       # 5 (último elemento)

# Modificação
numbers[2] = 999       # Muda terceiro elemento
emit numbers           # [1, 2, 999, 4, 5]

# Métodos úteis
star fruits = ["apple", "banana"]
fruits = append(fruits, "orange")    # Adiciona elemento
emit length(fruits)                  # 3

# Concatenação
star lista1 = [1, 2, 3]
star lista2 = [4, 5, 6]
star combined = lista1 + lista2      # [1, 2, 3, 4, 5, 6]
```

### Dicionários

```qsr
# Criação
star empty_dict = {}
star person = {
    "name": "João",
    "age": 30,
    "city": "São Paulo"
}

# Acesso
emit person["name"]           # "João"
emit person["age"]            # 30

# Modificação
person["age"] = 31
person["profession"] = "Engineer"

# Verificação de chaves
emit "name" in person         # energy
emit "salary" in person       # matter

# Métodos
emit length(person)           # Número de chaves
```

### Sets (Conjuntos)

```qsr
# Criação
star empty_set = Set()
star numbers = Set(1, 2, 3, 4, 5)
star colors = Set("red", "green", "blue")

# Operações
numbers = set_add(numbers, 6)        # Adiciona elemento
star has_three = set_contains(numbers, 3)  # energy

# Operações de conjunto
star set1 = Set(1, 2, 3)
star set2 = Set(3, 4, 5)

star union = set_union(set1, set2)           # {1, 2, 3, 4, 5}
star intersection = set_intersection(set1, set2)  # {3}
star difference = set_difference(set1, set2)      # {1, 2}
```

---

## 🔧 FUNÇÕES BUILT-IN

### Funções de String

```qsr
star text = "Hello World"

# Manipulação básica
emit upper(text)           # "HELLO WORLD"
emit lower(text)           # "hello world"
emit length(text)          # 11

# Busca e substituição
star words = split(text, " ")     # ["Hello", "World"]
star replaced = replace(text, "World", "Universe")  # "Hello Universe"

# Formatação
star padded = pad_left(text, 20, "*")   # "*********Hello World"
star trimmed = trim("  spaced  ")       # "spaced"
```

### Funções Matemáticas

```qsr
# Funções básicas
emit abs(-5)              # 5
emit max(1, 5, 3)         # 5
emit min(1, 5, 3)         # 1
emit sqrt(16)             # 4

# Arredondamento
emit round(3.7)           # 4
emit floor(3.7)           # 3
emit ceil(3.2)            # 4

# Trigonometria
emit sin(1.57)            # ~1 (seno de π/2)
emit cos(0)               # 1
emit tan(0.785)           # ~1 (tangente de π/4)
```

### Funções de Data/Hora

```qsr
# Data atual
star now = Date()
emit now

# Data específica
star birthday = Date(1990, 12, 25)

# Formatação
emit formatDate(now, "DD/MM/YYYY")
emit formatDate(now, "YYYY-MM-DD HH:mm:ss")

# Manipulação
star tomorrow = addDays(now, 1)
star last_week = addDays(now, -7)

# Extração
emit getYear(now)
emit getMonth(now)
emit getDay(now)
```

### Funções de Lista

```qsr
star numbers = [3, 1, 4, 1, 5, 9]

# Ordenação
star sorted_asc = sort(numbers)         # [1, 1, 3, 4, 5, 9]
star sorted_desc = reverse(sort(numbers))  # [9, 5, 4, 3, 1, 1]

# Busca
star position = find(numbers, 4)        # 2 (índice)
star has_value = contains(numbers, 5)   # energy

# Estatísticas
emit sum(numbers)                       # 23
emit average(numbers)                   # 3.83
```

---

## 📂 MÓDULOS E IMPORTAÇÃO

### Criando um Módulo

Arquivo `math_utils.qsr`:
```qsr
# math_utils.qsr - Utilitários matemáticos

orbit factorial(n):
    nebula n <= 1:
        warp 1
    comet:
        warp n * factorial(n - 1)

orbit fibonacci(n):
    nebula n <= 1:
        warp n
    comet:
        warp fibonacci(n - 1) + fibonacci(n - 2)

orbit is_prime(n):
    nebula n < 2:
        warp matter
    
    star i = 2
    void i * i <= n:
        nebula n % i == 0:
            warp matter
        i = i + 1
    
    warp energy

# Constantes
star PI = 3.14159265359
star E = 2.71828182846
```

### Importando Módulos

```qsr
# Importar módulo completo
quantum math_utils

emit math_utils.factorial(5)     # 120
emit math_utils.PI               # 3.14159

# Usar funções do módulo
star numbers = [2, 3, 4, 5, 6, 7, 8, 9, 10]
spin num in numbers:
    nebula math_utils.is_prime(num):
        emit str(num) + " é primo"
```

### Módulos Built-in

```qsr
# Módulo JSON
quantum json
star data = {"name": "Quasar", "version": "2.0"}
star json_string = json.stringify(data)
star parsed = json.parse(json_string)

# Módulo de Validação
quantum validation
star email = "user@example.com"
nebula validation.is_email(email):
    emit "Email válido"

# Módulo de Logging
quantum logging
logging.info("Aplicação iniciada")
logging.error("Erro encontrado")
```

---

## 🎯 PROGRAMAÇÃO FUNCIONAL

### Higher-Order Functions

```qsr
galaxy FunctionalUtils:
    orbit map(array, transformer):
        star result = []
        star i = 0
        void i < length(array):
            result = append(result, transformer.transform(array[i]))
            i = i + 1
        warp result
    
    orbit filter(array, predicate):
        star result = []
        star i = 0
        void i < length(array):
            nebula predicate.test(array[i]):
                result = append(result, array[i])
            i = i + 1
        warp result
    
    orbit reduce(array, reducer, initial):
        star accumulator = initial
        star i = 0
        void i < length(array):
            accumulator = reducer.combine(accumulator, array[i])
            i = i + 1
        warp accumulator

# Transformadores
galaxy DoubleTransformer:
    orbit transform(x):
        warp x * 2

galaxy EvenPredicate:
    orbit test(x):
        warp x % 2 == 0

galaxy SumReducer:
    orbit combine(acc, x):
        warp acc + x

# Uso
star utils = FunctionalUtils()
star numbers = [1, 2, 3, 4, 5, 6, 7, 8]

star doubled = utils.map(numbers, DoubleTransformer())
emit doubled                          # [2, 4, 6, 8, 10, 12, 14, 16]

star evens = utils.filter(numbers, EvenPredicate())
emit evens                            # [2, 4, 6, 8]

star sum = utils.reduce(numbers, SumReducer(), 0)
emit sum                              # 36
```

### Option/Maybe Monad

```qsr
galaxy Option:
    orbit init(value):
        self.value = value
        self.hasValue = value != space
    
    orbit map(transformer):
        nebula self.hasValue:
            star newValue = transformer.transform(self.value)
            warp Option(newValue)
        comet:
            warp Option(space)
    
    orbit getOrElse(defaultValue):
        nebula self.hasValue:
            warp self.value
        comet:
            warp defaultValue

# Uso seguro
galaxy SafeDivider:
    orbit divide(a, b):
        nebula b != 0:
            warp Option(a / b)
        comet:
            warp Option(space)

star divider = SafeDivider()
star result = divider.divide(10, 2)
    .map(DoubleTransformer())

emit result.getOrElse("erro")         # 10.0
```

---

## ⚡ PROGRAMAÇÃO REATIVA

### Observable Básico

```qsr
galaxy Observable:
    orbit init():
        self.observers = []
    
    orbit subscribe(observer):
        self.observers = append(self.observers, observer)
    
    orbit emit_value(value):
        star i = 0
        void i < length(self.observers):
            self.observers[i].onNext(value)
            i = i + 1

galaxy Logger:
    orbit onNext(value):
        emit "[LOG] " + str(value)

galaxy Counter:
    orbit onNext(value):
        emit "[COUNT] Received: " + str(value)

# Uso
star stream = Observable()
stream.subscribe(Logger())
stream.subscribe(Counter())

stream.emit_value("Hello")
stream.emit_value(42)
```

### Event Stream

```qsr
galaxy EventStream:
    orbit init():
        self.subscribers = []
        self.events = []
    
    orbit on(eventType, handler):
        star subscription = {
            "type": eventType,
            "handler": handler
        }
        self.subscribers = append(self.subscribers, subscription)
    
    orbit emit_event(eventType, data):
        star event = {
            "type": eventType,
            "data": data,
            "timestamp": now()
        }
        self.events = append(self.events, event)
        
        star i = 0
        void i < length(self.subscribers):
            star sub = self.subscribers[i]
            nebula sub["type"] == eventType:
                sub["handler"].handle(data)
            i = i + 1

galaxy UserActionHandler:
    orbit handle(data):
        emit "User action: " + str(data)

galaxy SystemLogHandler:
    orbit handle(data):
        emit "System log: " + str(data)

# Uso
star eventBus = EventStream()
eventBus.on("user_action", UserActionHandler())
eventBus.on("system_log", SystemLogHandler())

eventBus.emit_event("user_action", "button_clicked")
eventBus.emit_event("system_log", "application_started")
```

---

## 🏗️ PADRÕES DE PROJETO

### Singleton

```qsr
galaxy DatabaseConnection:
    orbit init():
        nebula hasattr(DatabaseConnection, "_instance"):
            warp DatabaseConnection._instance
        
        self.connection_string = "db://localhost:5432"
        self.is_connected = matter
        DatabaseConnection._instance = self
    
    orbit connect():
        self.is_connected = energy
        emit "Connected to database"
    
    orbit query(sql):
        nebula not self.is_connected:
            self.connect()
        emit "Executing: " + sql

# Uso
star db1 = DatabaseConnection()
star db2 = DatabaseConnection()
# db1 e db2 são a mesma instância
```

### Observer

```qsr
galaxy Subject:
    orbit init():
        self.observers = []
        self.state = space
    
    orbit addObserver(observer):
        self.observers = append(self.observers, observer)
    
    orbit removeObserver(observer):
        # Implementação de remoção
        pass
    
    orbit notify():
        star i = 0
        void i < length(self.observers):
            self.observers[i].update(self.state)
            i = i + 1
    
    orbit setState(state):
        self.state = state
        self.notify()

galaxy ConcreteObserver:
    orbit init(name):
        self.name = name
    
    orbit update(state):
        emit self.name + " received state: " + str(state)

# Uso
star subject = Subject()
subject.addObserver(ConcreteObserver("Observer1"))
subject.addObserver(ConcreteObserver("Observer2"))
subject.setState("New State")
```

### Factory

```qsr
galaxy VehicleFactory:
    orbit createVehicle(type):
        nebula type == "car":
            warp Car()
        nebula type == "bike":
            warp Bike()
        nebula type == "truck":
            warp Truck()
        comet:
            emit "Unknown vehicle type"
            warp space

galaxy Car:
    orbit start():
        emit "Car engine started"

galaxy Bike:
    orbit start():
        emit "Bike pedaling started"

galaxy Truck:
    orbit start():
        emit "Truck engine started"

# Uso
star factory = VehicleFactory()
star car = factory.createVehicle("car")
car.start()
```

---

## ⚠️ TRATAMENTO DE ERROS

### Try/Catch (nova/eclipse)

```qsr
orbit divide_safely(a, b):
    nova:
        star result = a / b
        emit "Result: " + str(result)
        warp result
    eclipse DivisionByZeroError:
        emit "Error: Cannot divide by zero"
        warp space
    cosmos:
        emit "Division operation completed"

# Uso
divide_safely(10, 2)    # Result: 5
divide_safely(10, 0)    # Error: Cannot divide by zero
```

### Validação de Entrada

```qsr
orbit validate_age(age):
    nebula type(age) != "number":
        emit "Error: Age must be a number"
        warp matter
    
    nebula age < 0:
        emit "Error: Age cannot be negative"
        warp matter
    
    nebula age > 150:
        emit "Error: Age seems unrealistic"
        warp matter
    
    warp energy

orbit process_user_data(name, age):
    nebula not validate_age(age):
        warp space
    
    emit "Processing user: " + name + ", age: " + str(age)
    warp energy
```

---

## 🚀 PROJETOS PRÁTICOS

### Calculadora Interativa

```qsr
galaxy Calculator:
    orbit add(a, b):
        warp a + b
    
    orbit subtract(a, b):
        warp a - b
    
    orbit multiply(a, b):
        warp a * b
    
    orbit divide(a, b):
        nebula b == 0:
            emit "Error: Division by zero"
            warp space
        warp a / b
    
    orbit power(base, exp):
        warp base ** exp

orbit main():
    star calc = Calculator()
    
    emit "🔢 CALCULADORA QUASAR"
    emit "=================="
    emit "Operações disponíveis: +, -, *, /, **"
    emit "Digite 'quit' para sair"
    emit ""
    
    void energy:
        # Simulação de input (na prática usaria função de input)
        star operation = "+"  # Exemplo
        star num1 = 10
        star num2 = 5
        
        nebula operation == "+":
            emit calc.add(num1, num2)
        nebula operation == "-":
            emit calc.subtract(num1, num2)
        nebula operation == "*":
            emit calc.multiply(num1, num2)
        nebula operation == "/":
            emit calc.divide(num1, num2)
        nebula operation == "**":
            emit calc.power(num1, num2)
        nebula operation == "quit":
            break
        
        break  # Para o exemplo

main()
```

### Sistema de Gestão de Biblioteca

```qsr
galaxy Book:
    orbit init(title, author, isbn):
        self.title = title
        self.author = author
        self.isbn = isbn
        self.is_available = energy
    
    orbit checkout():
        nebula self.is_available:
            self.is_available = matter
            warp energy
        comet:
            warp matter
    
    orbit return_book():
        self.is_available = energy

galaxy Library:
    orbit init():
        self.books = []
        self.members = []
    
    orbit add_book(book):
        self.books = append(self.books, book)
        emit "Book added: " + book.title
    
    orbit find_book(title):
        star i = 0
        void i < length(self.books):
            nebula self.books[i].title == title:
                warp self.books[i]
            i = i + 1
        warp space
    
    orbit checkout_book(title, member):
        star book = self.find_book(title)
        nebula book != space:
            nebula book.checkout():
                emit member + " checked out: " + title
                warp energy
            comet:
                emit "Book not available: " + title
                warp matter
        comet:
            emit "Book not found: " + title
            warp matter

# Uso
star library = Library()
library.add_book(Book("1984", "George Orwell", "978-0-452-28423-4"))
library.add_book(Book("Dune", "Frank Herbert", "978-0-441-17271-9"))

library.checkout_book("1984", "Alice")
library.checkout_book("1984", "Bob")  # Não disponível
```

---

## 💻 FERRAMENTAS E CLI

### Comandos do CLI

```bash
# Executar arquivo
quasar script.qsr

# REPL interativo
quasar

# Informações de versão
quasar --version
quasar --version-detailed
quasar --version-compact

# Ajuda
quasar --help
```

### REPL Interativo

```bash
🌌 quasar> star x = 42
🌌 quasar> emit x
42
🌌 quasar> orbit double(n): warp n * 2
🌌 quasar> emit double(x)
84
🌌 quasar> exit
```

### Comandos REPL

| Comando | Função |
|---------|--------|
| `help` | Mostrar ajuda |
| `version` | Informações de versão |
| `exit` | Sair do REPL |
| `clear` | Limpar tela |

---

## ✨ BOAS PRÁTICAS

### Nomenclatura

```qsr
# ✅ Bom
star user_name = "João"
star max_attempts = 3

orbit calculate_total_price():
    pass

galaxy DatabaseManager:
    pass

# ❌ Ruim
star n = "João"
star x = 3

orbit calc():
    pass

galaxy dbmgr:
    pass
```

### Estrutura de Código

```qsr
# ✅ Bom: Função pequena e focada
orbit validate_email(email):
    nebula length(email) < 3:
        warp matter
    nebula "@" not in email:
        warp matter
    warp energy

# ❌ Ruim: Função fazendo muitas coisas
orbit process_user():
    # validação
    # salvar no banco
    # enviar email
    # gerar relatório
    # ... muito código
```

### Comentários

```qsr
# ✅ Bom: Explica o porquê
orbit apply_discount(price, user_type):
    # Usuários premium têm 15% de desconto
    # devido à política comercial de fidelização
    nebula user_type == "premium":
        warp price * 0.85
    warp price

# ❌ Ruim: Explica o que (óbvio)
orbit apply_discount(price, user_type):
    # Verifica se o tipo de usuário é premium
    nebula user_type == "premium":
        # Multiplica o preço por 0.85
        warp price * 0.85
    # Retorna o preço
    warp price
```

### Tratamento de Erros

```qsr
# ✅ Bom: Verificação de entrada
orbit divide(a, b):
    nebula type(a) != "number" or type(b) != "number":
        emit "Error: Both arguments must be numbers"
        warp space
    
    nebula b == 0:
        emit "Error: Division by zero"
        warp space
    
    warp a / b

# ❌ Ruim: Sem verificação
orbit divide(a, b):
    warp a / b
```

---

## 📚 REFERÊNCIA COMPLETA

### Keywords

| Keyword | Tipo | Descrição | Exemplo |
|---------|------|-----------|---------|
| `star` | Declaração | Declarar variável | `star x = 42` |
| `orbit` | Declaração | Declarar função | `orbit add(a, b): warp a + b` |
| `galaxy` | Declaração | Declarar classe | `galaxy Person: orbit init(): pass` |
| `nebula` | Controle | Condicional if | `nebula x > 0: emit "positive"` |
| `comet` | Controle | Condicional else | `comet: emit "not positive"` |
| `void` | Controle | Loop while | `void i < 10: i += 1` |
| `spin` | Controle | Loop for | `spin x in [1,2,3]: emit x` |
| `warp` | Controle | Retornar valor | `warp result` |
| `emit` | I/O | Exibir valor | `emit "Hello"` |
| `quantum` | Módulo | Importar módulo | `quantum math` |
| `energy` | Literal | Booleano true | `star flag = energy` |
| `matter` | Literal | Booleano false | `star flag = matter` |
| `space` | Literal | Valor null | `star empty = space` |
| `self` | Referência | Auto-referência | `self.name = "João"` |
| `nova` | Erro | Try block | `nova: risky_operation()` |
| `eclipse` | Erro | Catch block | `eclipse Error: handle_error()` |
| `cosmos` | Erro | Finally block | `cosmos: cleanup()` |

### Operadores

| Operador | Tipo | Descrição | Exemplo |
|----------|------|-----------|---------|
| `+` | Aritmético | Adição | `5 + 3` |
| `-` | Aritmético | Subtração | `5 - 3` |
| `*` | Aritmético | Multiplicação | `5 * 3` |
| `/` | Aritmético | Divisão | `5 / 3` |
| `%` | Aritmético | Módulo | `5 % 3` |
| `**` | Aritmético | Potência | `5 ** 3` |
| `==` | Comparação | Igual | `x == y` |
| `!=` | Comparação | Diferente | `x != y` |
| `<` | Comparação | Menor | `x < y` |
| `<=` | Comparação | Menor igual | `x <= y` |
| `>` | Comparação | Maior | `x > y` |
| `>=` | Comparação | Maior igual | `x >= y` |
| `and` | Lógico | E lógico | `x and y` |
| `or` | Lógico | OU lógico | `x or y` |
| `not` | Lógico | NÃO lógico | `not x` |
| `in` | Pertinência | Contém | `x in lista` |
| `=` | Atribuição | Atribuir valor | `x = 5` |
| `+=` | Atribuição | Adicionar e atribuir | `x += 5` |
| `-=` | Atribuição | Subtrair e atribuir | `x -= 5` |
| `=>` | Lambda | Função lambda | `(x) => x * 2` |

### Funções Built-in por Categoria

#### String
- `length(str)` - Comprimento da string
- `upper(str)` - Converter para maiúscula
- `lower(str)` - Converter para minúscula
- `split(str, sep)` - Dividir string
- `replace(str, old, new)` - Substituir substring
- `trim(str)` - Remover espaços
- `pad_left(str, width, char)` - Preencher à esquerda
- `pad_right(str, width, char)` - Preencher à direita
- `startswith(str, prefix)` - Verifica início
- `endswith(str, suffix)` - Verifica final

#### Matemática
- `abs(n)` - Valor absoluto
- `max(a, b, ...)` - Valor máximo
- `min(a, b, ...)` - Valor mínimo
- `sqrt(n)` - Raiz quadrada
- `pow(base, exp)` - Potenciação
- `round(n)` - Arredondar
- `floor(n)` - Arredondar para baixo
- `ceil(n)` - Arredondar para cima
- `sin(n)` - Seno
- `cos(n)` - Cosseno
- `tan(n)` - Tangente

#### Lista
- `append(list, item)` - Adicionar item
- `length(list)` - Comprimento da lista
- `sort(list)` - Ordenar lista
- `reverse(list)` - Inverter lista
- `find(list, item)` - Encontrar índice
- `contains(list, item)` - Verificar presença
- `sum(list)` - Soma dos elementos
- `average(list)` - Média dos elementos
- `join(list, sep)` - Juntar elementos

#### Data/Hora
- `Date()` - Data atual
- `Date(year, month, day)` - Data específica
- `now()` - Timestamp atual
- `formatDate(date, format)` - Formatar data
- `addDays(date, days)` - Adicionar dias
- `getYear(date)` - Extrair ano
- `getMonth(date)` - Extrair mês
- `getDay(date)` - Extrair dia

#### Tipo/Conversão
- `type(obj)` - Tipo do objeto
- `str(obj)` - Converter para string
- `int(obj)` - Converter para inteiro
- `float(obj)` - Converter para float
- `bool(obj)` - Converter para booleano

#### Set
- `Set(...)` - Criar conjunto
- `set_add(set, item)` - Adicionar ao conjunto
- `set_remove(set, item)` - Remover do conjunto
- `set_contains(set, item)` - Verificar presença
- `set_union(set1, set2)` - União
- `set_intersection(set1, set2)` - Interseção
- `set_difference(set1, set2)` - Diferença

### Exemplos de Uso Completos

#### Sistema de Notas

```qsr
galaxy Student:
    orbit init(name, student_id):
        self.name = name
        self.student_id = student_id
        self.grades = []
    
    orbit add_grade(grade):
        nebula grade >= 0 and grade <= 10:
            self.grades = append(self.grades, grade)
            emit "Grade added: " + str(grade)
        comet:
            emit "Invalid grade: " + str(grade)
    
    orbit get_average():
        nebula length(self.grades) == 0:
            warp 0
        warp sum(self.grades) / length(self.grades)
    
    orbit get_status():
        star avg = self.get_average()
        nebula avg >= 7:
            warp "Approved"
        nebula avg >= 5:
            warp "Recovery"
        comet:
            warp "Failed"

# Uso
star student = Student("Alice", "2021001")
student.add_grade(8.5)
student.add_grade(7.0)
student.add_grade(9.2)

emit "Student: " + student.name
emit "Average: " + str(student.get_average())
emit "Status: " + student.get_status()
```

#### Sistema de Arquivos Simples

```qsr
galaxy File:
    orbit init(name, content = ""):
        self.name = name
        self.content = content
        self.created_at = Date()
        self.modified_at = self.created_at
    
    orbit write(content):
        self.content = content
        self.modified_at = Date()
    
    orbit append(content):
        self.content = self.content + content
        self.modified_at = Date()
    
    orbit read():
        warp self.content
    
    orbit get_size():
        warp length(self.content)

galaxy Directory:
    orbit init(name):
        self.name = name
        self.files = {}
        self.subdirs = {}
    
    orbit add_file(file):
        self.files[file.name] = file
    
    orbit get_file(name):
        nebula name in self.files:
            warp self.files[name]
        warp space
    
    orbit list_files():
        star file_list = []
        # Iterar através das chaves do dicionário
        # (implementação simplificada)
        warp file_list

# Uso
star root_dir = Directory("root")
star readme = File("README.md", "# My Project\n\nThis is a sample project.")
star config = File("config.json", "{\"version\": \"1.0\"}")

root_dir.add_file(readme)
root_dir.add_file(config)

star found_file = root_dir.get_file("README.md")
nebula found_file != space:
    emit "File content: " + found_file.read()
```

---

## 🎯 CONCLUSÃO

A linguagem **Quasar** oferece uma abordagem única e expressiva para programação, combinando sintaxe cósmica intuitiva com recursos modernos de programação. Com suporte a múltiplos paradigmas - imperativo, orientado a objetos, funcional e reativo - Quasar permite que desenvolvedores criem soluções elegantes e eficientes.

### Principais Vantagens

- **Sintaxe Intuitiva**: Keywords cósmicos tornam o código mais expressivo
- **Multi-paradigma**: Suporte completo a diferentes estilos de programação
- **Rico Ecossistema**: 50+ funções built-in e sistema de módulos
- **Orientado a Objetos**: Classes com herança e encapsulamento
- **Programação Funcional**: Higher-order functions, lambdas, monads
- **Programação Reativa**: Observables, streams, eventos

### Próximos Passos

1. **Experimente os exemplos** fornecidos nesta documentação
2. **Crie seus próprios projetos** usando os conceitos aprendidos
3. **Explore os módulos avançados** disponíveis
4. **Contribua para a comunidade** criando bibliotecas e ferramentas

### Recursos Adicionais

- **Repositório**: [github.com/usuario/quasar](https://github.com/usuario/quasar)
- **Exemplos**: Diretório `/examples` no projeto
- **Testes**: Diretório `/tests` para referência
- **Módulos**: Diretório `/src/modules` para extensões

---

**🌌 Bem-vindo ao universo da programação com Quasar! 🚀**

*Documentação atualizada em: 2025-09-01*  
*Versão da linguagem: 2.0.0-stable "Stellar"*