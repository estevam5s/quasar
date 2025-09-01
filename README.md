<div align="center">
  <img src="public/assets/quasar.png" alt="🌌 Linguagem de Programação Quasar" width="300" height="300">
  
  <h1>🌌 Linguagem de Programação Quasar</h1>
  <h3><em>"Programar deve ser como explorar o universo"</em></h3>
  
  [![Release](https://img.shields.io/github/v/release/your-username/quasar-lang?style=for-the-badge&color=gold)](https://github.com/your-username/quasar-lang/releases)
  [![License](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)](LICENSE)
  [![Platform](https://img.shields.io/badge/platform-Linux%20%7C%20macOS%20%7C%20Windows-lightgrey.svg?style=for-the-badge)](https://github.com/your-username/quasar-lang/releases)
  
  <br>
  
  [![Stars](https://img.shields.io/github/stars/your-username/quasar-lang?style=social)](https://github.com/your-username/quasar-lang/stargazers)
  [![Forks](https://img.shields.io/github/forks/your-username/quasar-lang?style=social)](https://github.com/your-username/quasar-lang/network/members)
  [![Issues](https://img.shields.io/github/issues/your-username/quasar-lang?style=social)](https://github.com/your-username/quasar-lang/issues)

</div>

---

## 📖 Índice

- [🚀 O que é Quasar?](#-o-que-é-quasar)
- [⚡ Início Rápido](#-início-rápido)
- [📦 Instalação](#-instalação)
- [🌟 Características da Linguagem](#-características-da-linguagem)
- [🎯 Sintaxe Básica](#-sintaxe-básica)
- [🏗️ Tipos de Dados e Coleções](#%EF%B8%8F-tipos-de-dados-e-coleções)
- [🎛️ Controle de Fluxo](#%EF%B8%8F-controle-de-fluxo)
- [🔧 Funções (Orbits)](#-funções-orbits)
- [🌌 Classes e POO (Galaxies)](#-classes-e-poo-galaxies)
- [🧮 Funções Integradas](#-funções-integradas)
- [🧬 Algoritmos e Estruturas de Dados](#-algoritmos-e-estruturas-de-dados)
- [💡 Exemplos Funcionais](#-exemplos-funcionais)
- [⚠️ Limitações Atuais](#%EF%B8%8F-limitações-atuais)
- [🗺️ Roteiro de Desenvolvimento](#%EF%B8%8F-roteiro-de-desenvolvimento)
- [🛠️ Configuração de Desenvolvimento](#%EF%B8%8F-configuração-de-desenvolvimento)
- [🤝 Contribuindo](#-contribuindo)
- [📄 Licença](#-licença)

---

## 🚀 O que é Quasar?

**Quasar** é uma linguagem de programação moderna e expressiva que transforma conceitos tradicionais de programação em uma experiência intuitiva e inspirada no universo. Combinando a elegância do Python com palavras-chave temáticas cósmicas, Quasar faz a programação parecer uma exploração espacial.

### ✨ Por que Escolher Quasar?

- **🌌 Sintaxe Cósmica**: Palavras-chave como `star`, `orbit`, `galaxy`, `nebula` tornam o código expressivo e memorável
- **🐍 Estrutura Similar ao Python**: Sintaxe familiar baseada em indentação que é limpa e legível
- **🎓 Foco Educacional**: Perfeita para aprender programação com convenções de nomenclatura intuitivas
- **🏗️ Orientada a Objetos**: Suporte completo para classes, herança e métodos
- **⚡ Linguagem Interpretada**: Feedback instantâneo com suporte REPL
- **🌐 Multiplataforma**: Roda em Linux, macOS e Windows

---

## ⚡ Início Rápido

### 1. Olá Universo
```quasar
star mensagem = "Olá, Universo! 🌌"
emit mensagem

orbit saudacao_cosmica(nome):
    warp "Saudações do cosmos, " + nome + "! ✨"

star saudacao = saudacao_cosmica("Terra")
emit saudacao
```

### 2. REPL Interativo
```bash
$ node index.js
🌌 Linguagem de Programação Quasar REPL
🌌 quasar> star x = 42
🌌 quasar> emit x * 2
84
```

### 3. Exemplo Simples de Classe
```quasar
galaxy NaveCosmica:
    orbit init(nome, combustivel):
        self.nome = nome
        self.combustivel = combustivel
    
    orbit lancar():
        nebula self.combustivel > 50:
            emit self.nome + " lançando! 🚀"
            self.combustivel = self.combustivel - 50
        nebula self.combustivel <= 50:
            emit "Combustível insuficiente!"

star enterprise = NaveCosmica("USS Enterprise", 100)
enterprise.lancar()
```

---

## 📦 Instalação

### 🚀 Do Código Fonte (Método Atual)

```bash
# Clone o repositório
git clone https://github.com/your-username/quasar-lang.git
cd quasar-lang

# Instale as dependências
npm install

# Execute arquivos Quasar
node index.js examples/exemplos/basic.qsr

# Inicie o REPL interativo
node index.js
```

---

## 🌟 Características da Linguagem

### 🔤 Palavras-Chave Cósmicas (Atualmente Funcionando)

| Quasar | Tradicional | Status | Descrição |
|--------|------------|--------|-----------|
| `star` | `var`/`let` | ✅ Funcionando | Declaração de variável |
| `orbit` | `function`/`def` | ✅ Funcionando | Definição de função |
| `galaxy` | `class` | ✅ Funcionando | Definição de classe |
| `nebula` | `if` | ✅ Funcionando | Declaração condicional |
| `void` | `while` | ✅ Funcionando | Loop while |
| `warp` | `return` | ✅ Funcionando | Declaração de retorno |
| `emit` | `print` | ✅ Funcionando | Declaração de saída |
| `energy` | `true` | ✅ Funcionando | Booleano verdadeiro |
| `matter` | `false` | ✅ Funcionando | Booleano falso |
| `space` | `null` | ✅ Funcionando | Valor nulo |
| `self` | `this` | ✅ Funcionando | Referência própria |

### 🚧 Recursos em Desenvolvimento

| Quasar | Tradicional | Status | Observações |
|--------|------------|--------|-------------|
| `comet` | `else` | 🚧 Parcial | Funcionalidade else básica |
| `foreach` | `for` | 🚧 Planejado | Loops for-each |
| `nova` | `try` | 🚧 Planejado | Tratamento de exceções |
| `eclipse` | `catch` | 🚧 Planejado | Captura de exceções |
| `super` | `super` | 🚧 Planejado | Referência à classe pai |

---

## 🎯 Sintaxe Básica

### Variáveis e Operações Básicas
```quasar
# Declarações de variáveis (use 'star' na primeira declaração)
star nome = "Universo"
star idade = 13800000000
star ativo = energy  # verdadeiro
star vazio = space   # nulo

# Atribuições (sem 'star' após a primeira declaração)
idade = idade + 1
ativo = matter

# Operações com strings
star saudacao = "Olá, " + nome + "!"
emit saudacao
```

### Comentários
```quasar
# Comentário de linha única

# Conceitos multi-linha
# podem ser expressos com
# múltiplos comentários de linha única
```

### Operações Matemáticas
```quasar
star a = 10
star b = 3

emit "Adição: " + str(a + b)          # 13
emit "Subtração: " + str(a - b)       # 7
emit "Multiplicação: " + str(a * b)   # 30
emit "Divisão: " + str(a / b)         # 3.333...
emit "Potência: " + str(a ** b)       # 1000
emit "Módulo: " + str(a % b)          # 1
```

---

## 🏗️ Tipos de Dados e Coleções

### Tipos Primitivos
```quasar
# Números
star inteiro = 42
star decimal = 3.14159
star negativo = -17
star cientifico = 1.5e10

# Strings
star simples = 'Olá'
star aspas_duplas = "Mundo"
star multilinha = "Linha 1
Linha 2
Linha 3"

# Booleanos e nulo
star verdadeiro = energy    # verdadeiro
star falso = matter         # falso
star nada = space           # nulo
```

### Coleções

#### Listas (Arrays)
```quasar
# Listas básicas
star numeros = [1, 2, 3, 4, 5]
star misto = [42, "olá", energy, space]
star aninhado = [[1, 2], [3, 4], [5, 6]]

# Operações com listas
star frutas = ["maçã", "banana"]
frutas = append(frutas, "cereja")
emit "Comprimento: " + str(length(frutas))  # 3

# Acessando elementos
emit "Primeiro: " + frutas[0]                      # "maçã"
emit "Último: " + frutas[length(frutas) - 1]       # "cereja"
```

#### Dicionários (Objetos)
```quasar
# Dicionários básicos
star pessoa = {
    "nome": "Alice",
    "idade": 30,
    "ativo": energy
}

star config = {
    "debug": energy,
    "max_conexoes": 100,
    "timeout": 30.0
}

# Acessando valores
emit "Nome: " + pessoa["nome"]           # "Alice"
emit "Debug: " + str(config["debug"])    # energy
```

---

## 🎛️ Controle de Fluxo

### Declarações Condicionais
```quasar
star temperatura = 25

# Múltiplas condições (ainda sem else)
nebula temperatura > 30:
    emit "Está quente! 🔥"
nebula temperatura > 20:
    emit "Está morno ☀️"  
nebula temperatura > 10:
    emit "Está fresco 🌤️"
nebula temperatura <= 10:
    emit "Está frio ❄️"

# Condições aninhadas
star nota = 85
nebula nota >= 70:
    nebula nota >= 90:
        emit "Excelente!"
    nebula nota >= 80:
        emit "Bom trabalho!"
    nebula nota < 80:
        emit "Nota suficiente"
```

### Loops

#### Loops While
```quasar
# Loop while básico
star contador = 0
void contador < 5:
    emit "Contador: " + str(contador)
    contador = contador + 1

# Loop while com condição complexa
star x = 10
star executando = energy
void (x > 0) and executando:
    emit "X = " + str(x)
    x = x - 1
    nebula x == 5:
        executando = matter  # Para o loop
```

#### Iteração Manual em Listas
```quasar
# Como foreach não está implementado, use while com índice
star planetas = ["Mercúrio", "Vênus", "Terra", "Marte"]
star i = 0
void i < length(planetas):
    emit "Planeta " + str(i + 1) + ": " + planetas[i]
    i = i + 1

# Iteração em dicionário (manual)
star astronauta = {"nome": "Neil", "missao": "Apollo 11", "ano": "1969"}
star chaves = ["nome", "missao", "ano"]  # Lista manual de chaves
star j = 0
void j < length(chaves):
    star chave = chaves[j]
    emit chave + ": " + str(astronauta[chave])
    j = j + 1
```

---

## 🔧 Funções (Orbits)

### Funções Básicas
```quasar
# Função simples
orbit cumprimentar(nome):
    warp "Olá, " + nome + "!"

# Função com múltiplos parâmetros
orbit calcular_area(largura, altura):
    star area = largura * altura
    warp area

# Função com lógica condicional
orbit obter_conceito(nota):
    nebula nota >= 90:
        warp "A"
    nebula nota >= 80:
        warp "B"
    nebula nota >= 70:
        warp "C"
    nebula nota >= 60:
        warp "D"
    warp "F"

# Usando funções
star mensagem = cumprimentar("Alice")
star area = calcular_area(10, 5)
star conceito = obter_conceito(85)

emit mensagem  # "Olá, Alice!"
emit "Área: " + str(area)         # "Área: 50"
emit "Conceito: " + conceito      # "Conceito: B"
```

### Funções Recursivas
```quasar
# Sequência de Fibonacci
orbit fibonacci(n):
    nebula n <= 1:
        warp n
    nebula n > 1:
        warp fibonacci(n - 1) + fibonacci(n - 2)

# Fatorial
orbit fatorial(n):
    nebula n <= 1:
        warp 1
    nebula n > 1:
        warp n * fatorial(n - 1)

# Testando funções recursivas
star fib_10 = fibonacci(10)
star fat_5 = fatorial(5)

emit "Fibonacci(10) = " + str(fib_10)  # 55
emit "Fatorial(5) = " + str(fat_5)     # 120
```

---

## 🌌 Classes e POO (Galaxies)

### Classes Básicas
```quasar
galaxy Veiculo:
    orbit init(nome, velocidade):
        self.nome = nome
        self.velocidade = velocidade
        self.ativo = matter
    
    orbit ligar():
        self.ativo = energy
        emit self.nome + " ligado!"
    
    orbit desligar():
        self.ativo = matter
        emit self.nome + " desligado!"
    
    orbit acelerar(quantidade):
        nebula self.ativo:
            self.velocidade = self.velocidade + quantidade
            emit "Acelerando para " + str(self.velocidade) + " km/h"
        nebula not self.ativo:
            emit "Veículo não está funcionando!"
    
    orbit obter_info():
        emit "Veículo: " + self.nome + " (Velocidade: " + str(self.velocidade) + ")"

# Criando e usando objetos
star carro = Veiculo("Tesla Model S", 0)
carro.obter_info()
carro.ligar()
carro.acelerar(50)
carro.desligar()
```

### Herança
```quasar
galaxy Animal:
    orbit init(nome, especie):
        self.nome = nome
        self.especie = especie
        self.nivel_energia = 100
    
    orbit comer():
        self.nivel_energia = self.nivel_energia + 10
        emit self.nome + " está comendo. Energia: " + str(self.nivel_energia)
    
    orbit dormir():
        self.nivel_energia = self.nivel_energia + 20
        emit self.nome + " está dormindo. Energia: " + str(self.nivel_energia)

galaxy Cachorro(Animal):
    orbit init(nome, raca):
        # Nota: super() ainda não implementado, então inicializamos manualmente
        self.nome = nome
        self.especie = "Cachorro"
        self.raca = raca
        self.nivel_energia = 100
    
    orbit latir():
        self.nivel_energia = self.nivel_energia - 5
        emit self.nome + " diz: Au au! Energia: " + str(self.nivel_energia)
    
    orbit buscar():
        self.nivel_energia = self.nivel_energia - 15
        emit self.nome + " buscou a bola! Energia: " + str(self.nivel_energia)

galaxy Gato(Animal):
    orbit init(nome, cor):
        self.nome = nome
        self.especie = "Gato"
        self.cor = cor
        self.nivel_energia = 100
    
    orbit miar():
        self.nivel_energia = self.nivel_energia - 3
        emit self.nome + " diz: Miau! Energia: " + str(self.nivel_energia)
    
    orbit cacar():
        self.nivel_energia = self.nivel_energia - 20
        emit self.nome + " está caçando! Energia: " + str(self.nivel_energia)

# Usando herança
star cachorro = Cachorro("Rex", "Golden Retriever")
star gato = Gato("Whiskers", "Laranja")

cachorro.latir()
cachorro.buscar()
cachorro.comer()

gato.miar()
gato.cacar()
gato.dormir()
```

### Exemplo de Classe Complexa
```quasar
galaxy ContaBancaria:
    orbit init(proprietario, saldo_inicial):
        self.proprietario = proprietario
        self.saldo = saldo_inicial
        self.contador_transacoes = 0
    
    orbit depositar(valor):
        nebula valor > 0:
            self.saldo = self.saldo + valor
            self.contador_transacoes = self.contador_transacoes + 1
            emit "Depositado R$" + str(valor) + ". Novo saldo: R$" + str(self.saldo)
            warp energy
        nebula valor <= 0:
            emit "Valor de depósito inválido!"
            warp matter
    
    orbit sacar(valor):
        nebula valor > 0:
            nebula valor <= self.saldo:
                self.saldo = self.saldo - valor
                self.contador_transacoes = self.contador_transacoes + 1
                emit "Sacado R$" + str(valor) + ". Novo saldo: R$" + str(self.saldo)
                warp energy
            nebula valor > self.saldo:
                emit "Saldo insuficiente!"
                warp matter
        nebula valor <= 0:
            emit "Valor de saque inválido!"
            warp matter
    
    orbit obter_extrato():
        emit "=== Extrato da Conta ==="
        emit "Proprietário: " + self.proprietario
        emit "Saldo: R$" + str(self.saldo)
        emit "Total de Transações: " + str(self.contador_transacoes)
        emit "========================"

# Exemplo de uso
star conta = ContaBancaria("Alice", 1000)
conta.obter_extrato()
conta.depositar(500)
conta.sacar(200)
conta.sacar(2000)  # Isso falhará
conta.obter_extrato()
```

---

## 🧮 Funções Integradas

### Funções Atualmente Funcionando
```quasar
# Conversão de tipos
star numero_str = str(42)           # "42"
star decimal_str = str(3.14)        # "3.14"
star bool_str = str(energy)         # "energy"

# Funções de coleção
star itens = [1, 2, 3, 4, 5]
emit "Comprimento: " + str(length(itens))       # 5

star texto = "Olá"
emit "Comprimento do texto: " + str(length(texto))  # 3

star dados = {"a": 1, "b": 2}
emit "Tamanho do dict: " + str(length(dados))       # 2

# Operações com listas
star frutas = ["maçã", "banana"]
frutas = append(frutas, "cereja")
emit "Frutas atualizadas: " + str(frutas)    # [maçã, banana, cereja]
```

### Operações Matemáticas (Operadores integrados)
```quasar
# Operações matemáticas básicas funcionam com operadores
orbit valor_absoluto(x):
    nebula x < 0:
        warp -x
    warp x

orbit valor_maximo(a, b):
    nebula a > b:
        warp a
    warp b

orbit valor_minimo(a, b):
    nebula a < b:
        warp a
    warp b

# Testando funções matemáticas personalizadas
emit "Valor absoluto de -10: " + str(valor_absoluto(-10))  # 10
emit "Máximo de 5 e 8: " + str(valor_maximo(5, 8))         # 8
emit "Mínimo de 5 e 8: " + str(valor_minimo(5, 8))         # 5
```

---

## 🧬 Algoritmos e Estruturas de Dados

### Estruturas de Dados

#### Implementação de Pilha
```quasar
galaxy Pilha:
    orbit init():
        self.itens = []
        self.tamanho = 0
    
    orbit empilhar(item):
        self.itens = append(self.itens, item)
        self.tamanho = self.tamanho + 1
        emit "Empilhado: " + str(item)
    
    orbit desempilhar():
        nebula self.tamanho > 0:
            star item = self.itens[self.tamanho - 1]
            # Corte manual da lista já que slice() pode não estar disponível
            star novos_itens = []
            star i = 0
            void i < self.tamanho - 1:
                novos_itens = append(novos_itens, self.itens[i])
                i = i + 1
            self.itens = novos_itens
            self.tamanho = self.tamanho - 1
            emit "Desempilhado: " + str(item)
            warp item
        nebula self.tamanho <= 0:
            emit "Pilha está vazia!"
            warp space
    
    orbit topo():
        nebula self.tamanho > 0:
            warp self.itens[self.tamanho - 1]
        warp space
    
    orbit esta_vazia():
        warp self.tamanho == 0

# Testando pilha
star pilha = Pilha()
pilha.empilhar(10)
pilha.empilhar(20)
pilha.empilhar(30)
emit "Topo: " + str(pilha.topo())     # 30
star removido = pilha.desempilhar()   # 30
emit "Após remoção, topo: " + str(pilha.topo())  # 20
```

#### Implementação de Fila
```quasar
galaxy Fila:
    orbit init():
        self.itens = []
        self.tamanho = 0
    
    orbit enfileirar(item):
        self.itens = append(self.itens, item)
        self.tamanho = self.tamanho + 1
        emit "Enfileirado: " + str(item)
    
    orbit desenfileirar():
        nebula self.tamanho > 0:
            star item = self.itens[0]
            # Remoção manual do primeiro elemento
            star novos_itens = []
            star i = 1
            void i < self.tamanho:
                novos_itens = append(novos_itens, self.itens[i])
                i = i + 1
            self.itens = novos_itens
            self.tamanho = self.tamanho - 1
            emit "Desenfileirado: " + str(item)
            warp item
        nebula self.tamanho <= 0:
            emit "Fila está vazia!"
            warp space
    
    orbit frente():
        nebula self.tamanho > 0:
            warp self.itens[0]
        warp space

# Testando fila
star fila = Fila()
fila.enfileirar(1)
fila.enfileirar(2)
fila.enfileirar(3)
emit "Frente: " + str(fila.frente())  # 1
star removido = fila.desenfileirar()  # 1
emit "Nova frente: " + str(fila.frente())  # 2
```

### Algoritmos de Ordenação

#### Bubble Sort
```quasar
orbit bubble_sort(arr):
    star n = length(arr)
    star i = 0
    void i < n - 1:
        star j = 0
        void j < n - i - 1:
            nebula arr[j] > arr[j + 1]:
                # Trocar elementos
                star temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
                emit "Trocou " + str(temp) + " e " + str(arr[j])
            j = j + 1
        i = i + 1
    warp arr

# Testando bubble sort
star desordenado = [64, 34, 25, 12, 22, 11, 90]
emit "Original: " + str(desordenado)
star array_ordenado = bubble_sort(desordenado)
emit "Ordenado: " + str(array_ordenado)
```

#### Selection Sort
```quasar
orbit selection_sort(arr):
    star n = length(arr)
    star i = 0
    void i < n - 1:
        star min_idx = i
        star j = i + 1
        void j < n:
            nebula arr[j] < arr[min_idx]:
                min_idx = j
            j = j + 1
        
        # Trocar se necessário
        nebula min_idx != i:
            star temp = arr[i]
            arr[i] = arr[min_idx]
            arr[min_idx] = temp
            emit "Trocou posições " + str(i) + " e " + str(min_idx)
        
        i = i + 1
    warp arr

# Testando selection sort
star array_teste = [64, 25, 12, 22, 11]
emit "Antes do selection sort: " + str(array_teste)
star resultado = selection_sort(array_teste)
emit "Após selection sort: " + str(resultado)
```

---

## 💡 Exemplos Funcionais

### 🎮 Jogo de Texto Simples
```quasar
galaxy Jogador:
    orbit init(nome):
        self.nome = nome
        self.vida = 100
        self.pontuacao = 0
        self.nivel = 1
    
    orbit receber_dano(dano):
        self.vida = self.vida - dano
        nebula self.vida < 0:
            self.vida = 0
        emit self.nome + " recebe " + str(dano) + " de dano. Vida: " + str(self.vida)
    
    orbit curar(quantidade):
        self.vida = self.vida + quantidade
        nebula self.vida > 100:
            self.vida = 100
        emit self.nome + " cura " + str(quantidade) + " HP. Vida: " + str(self.vida)
    
    orbit adicionar_pontos(pontos):
        self.pontuacao = self.pontuacao + pontos
        emit "Pontuação aumentou em " + str(pontos) + ". Total: " + str(self.pontuacao)
        # Subir de nível a cada 100 pontos
        nebula self.pontuacao >= (self.nivel * 100):
            self.nivel = self.nivel + 1
            emit "Subiu de nível! Agora nível " + str(self.nivel)

galaxy Inimigo:
    orbit init(nome, vida, ataque):
        self.nome = nome
        self.vida = vida
        self.ataque = ataque
    
    orbit atacar_jogador(jogador):
        emit self.nome + " ataca " + jogador.nome + "!"
        jogador.receber_dano(self.ataque)
        warp jogador.vida > 0

# Simulação do jogo
star heroi = Jogador("Herói")
star goblin = Inimigo("Goblin", 30, 15)
star orc = Inimigo("Orc", 50, 20)

emit "=== A Aventura Começa ==="
heroi.adicionar_pontos(50)

emit "\n=== Batalha com " + goblin.nome + " ==="
star goblin_vivo = goblin.atacar_jogador(heroi)
nebula goblin_vivo:
    heroi.adicionar_pontos(25)
    heroi.curar(20)

emit "\n=== Batalha com " + orc.nome + " ==="
star orc_vivo = orc.atacar_jogador(heroi)
nebula orc_vivo:
    heroi.adicionar_pontos(50)
    
emit "\n=== Estatísticas Finais ==="
emit "Jogador: " + heroi.nome
emit "Vida: " + str(heroi.vida)
emit "Pontuação: " + str(heroi.pontuacao)
emit "Nível: " + str(heroi.nivel)
```

### 🧮 Calculadora Científica
```quasar
galaxy Calculadora:
    orbit init():
        self.ultimo_resultado = 0
        self.historico = []
    
    orbit somar(a, b):
        star resultado = a + b
        self.ultimo_resultado = resultado
        self.registrar_operacao("adição", a, b, resultado)
        warp resultado
    
    orbit subtrair(a, b):
        star resultado = a - b
        self.ultimo_resultado = resultado
        self.registrar_operacao("subtração", a, b, resultado)
        warp resultado
    
    orbit multiplicar(a, b):
        star resultado = a * b
        self.ultimo_resultado = resultado
        self.registrar_operacao("multiplicação", a, b, resultado)
        warp resultado
    
    orbit dividir(a, b):
        nebula b == 0:
            emit "Erro: Divisão por zero!"
            warp space
        star resultado = a / b
        self.ultimo_resultado = resultado
        self.registrar_operacao("divisão", a, b, resultado)
        warp resultado
    
    orbit potencia(base, expoente):
        star resultado = base ** expoente
        self.ultimo_resultado = resultado
        self.registrar_operacao("potência", base, expoente, resultado)
        warp resultado
    
    orbit registrar_operacao(op, a, b, resultado):
        star operacao_str = str(a) + " " + op + " " + str(b) + " = " + str(resultado)
        self.historico = append(self.historico, operacao_str)
        emit "Calculado: " + operacao_str
    
    orbit mostrar_historico():
        emit "=== Histórico da Calculadora ==="
        star i = 0
        void i < length(self.historico):
            emit str(i + 1) + ". " + self.historico[i]
            i = i + 1
        emit "Último resultado: " + str(self.ultimo_resultado)

# Demo da calculadora
star calc = Calculadora()

emit "🧮 Demo da Calculadora Quasar"
emit "=============================="

star soma = calc.somar(15, 27)
star produto = calc.multiplicar(8, 7)
star quociente = calc.dividir(100, 4)
star resultado_potencia = calc.potencia(2, 8)

# Tentar divisão por zero
star invalido = calc.dividir(10, 0)

calc.mostrar_historico()
```

### 🏦 Sistema Bancário
```quasar
galaxy ContaPoupanca:
    orbit init(proprietario, saldo_inicial, taxa_juros):
        self.proprietario = proprietario
        self.saldo = saldo_inicial
        self.taxa_juros = taxa_juros
        self.transacoes = []
        self.numero_conta = self.gerar_numero_conta()
    
    orbit gerar_numero_conta():
        # Geração simples de número de conta
        warp "CONTA" + str(length(self.proprietario) * 1000 + 123)
    
    orbit depositar(valor):
        nebula valor > 0:
            self.saldo = self.saldo + valor
            star transacao = "Depósito: R$" + str(valor)
            self.transacoes = append(self.transacoes, transacao)
            emit "✅ " + transacao + " - Novo Saldo: R$" + str(self.saldo)
            warp energy
        emit "❌ Valor de depósito inválido"
        warp matter
    
    orbit sacar(valor):
        nebula valor > 0:
            nebula valor <= self.saldo:
                self.saldo = self.saldo - valor
                star transacao = "Saque: R$" + str(valor)
                self.transacoes = append(self.transacoes, transacao)
                emit "✅ " + transacao + " - Novo Saldo: R$" + str(self.saldo)
                warp energy
            emit "❌ Saldo insuficiente"
            warp matter
        emit "❌ Valor de saque inválido"
        warp matter
    
    orbit aplicar_juros():
        star juros = self.saldo * self.taxa_juros
        self.saldo = self.saldo + juros
        star transacao = "Juros Aplicados: R$" + str(juros)
        self.transacoes = append(self.transacoes, transacao)
        emit "💰 Juros de R$" + str(juros) + " aplicados. Novo Saldo: R$" + str(self.saldo)
    
    orbit obter_extrato():
        emit "═══ EXTRATO DA CONTA ═══"
        emit "Número da Conta: " + self.numero_conta
        emit "Proprietário: " + self.proprietario
        emit "Saldo Atual: R$" + str(self.saldo)
        emit "Taxa de Juros: " + str(self.taxa_juros * 100) + "%"
        emit ""
        emit "Transações Recentes:"
        
        star i = 0
        void i < length(self.transacoes):
            emit "  " + str(i + 1) + ". " + self.transacoes[i]
            i = i + 1
        
        emit "═════════════════════════"

# Demo bancário
emit "🏦 Demo do Sistema Bancário Quasar"
emit "=================================="

star conta_alice = ContaPoupanca("Alice Johnson", 1000, 0.05)
star conta_bob = ContaPoupanca("Bob Smith", 500, 0.03)

# Transações da Alice
emit "\n👤 Atividade da Conta da Alice:"
conta_alice.depositar(500)
conta_alice.sacar(200)
conta_alice.aplicar_juros()
conta_alice.obter_extrato()

# Transações do Bob  
emit "\n👤 Atividade da Conta do Bob:"
conta_bob.depositar(300)
conta_bob.sacar(1000)  # Isso deve falhar
conta_bob.aplicar_juros()
conta_bob.obter_extrato()
```

---

## ⚠️ Limitações Atuais

### 🚧 Recursos NÃO Implementados Ainda

Os seguintes recursos aparecem nas definições de tokens mas **não estão totalmente funcionais**:

#### ❌ **Recursos de Linguagem Ausentes:**
- **Funções Lambda**: `lambda x: x * 2` - Parser existe mas não funciona
- **Loops For-Each**: `foreach item in list:` - Tokens existem mas implementação incompleta
- **Declarações Else**: `comet` - Parsing básico mas não totalmente funcional
- **Tratamento de Exceções**: `nova`/`eclipse`/`cosmos` (try/catch/finally)
- **Sistema de Módulos**: `import`/`from` - Estrutura básica mas não funcional
- **Chamadas Super**: `super.init()` na herança
- **Sobrecarga de Métodos**: Múltiplos métodos com mesmo nome
- **Métodos Estáticos**: Métodos de classe sem instância

#### ❌ **Funções Integradas Ausentes:**
- **Conversão de Tipos**: `int()`, `float()`, `bool()`
- **Funções Matemáticas**: `abs()`, `max()`, `min()`, `round()`
- **Funções de String**: `upper()`, `lower()`, `split()`, `join()`
- **Operações Avançadas de Lista**: `slice()`, `reverse()`, `sort()`
- **Função Range**: `range(start, end, step)`

#### ❌ **Operadores Ausentes:**
- **Operadores de Atribuição**: `+=`, `-=`, `*=`, `/=`
- **Operadores Lógicos**: `and`, `or`, `not` (parcialmente funcionando)
- **Operador de Pertencimento**: `in` para coleções
- **Operador Ternário**: `condition ? true_val : false_val`

### ✅ O que Atualmente Funciona de Forma Confiável

#### **Núcleo da Linguagem:**
- ✅ Declaração de variável com `star`
- ✅ Atribuição de variável (sem `star`)
- ✅ Tipos de dados básicos (números, strings, booleanos, nulo)
- ✅ Listas e dicionários
- ✅ Definições de função com `orbit` e `warp`
- ✅ Definições de classe com `galaxy`
- ✅ Herança básica
- ✅ Chamadas de método e referência `self`
- ✅ Declarações condicionais com `nebula`
- ✅ Loops while com `void`
- ✅ Operadores aritméticos e de comparação básicos

#### **Funções Integradas:**
- ✅ `emit()` - Saída/impressão
- ✅ `str()` - Converter para string
- ✅ `length()` - Obter tamanho da coleção
- ✅ `append()` - Adicionar à lista

### 📝 Escrevendo Código Quasar Confiável

Para escrever código que funciona consistentemente, siga estes padrões:

```quasar
# ✅ FAÇA: Use estes padrões
star variavel = valor            # Primeira declaração
variavel = novo_valor           # Atribuições subsequentes

orbit nome_funcao(params):      # Funções
    # corpo da função
    warp resultado              # Valores de retorno

galaxy NomeClasse:              # Classes
    orbit init(params):         # Construtor
        self.propriedade = valor # Propriedades
    
    orbit nome_metodo():        # Métodos
        # corpo do método

nebula condicao:                # Condicionais
    # corpo do if
nebula outra_condicao:          # Encadear condições ao invés de else
    # corpo alternativo

void condicao:                  # Loops
    # corpo do loop
    contador = contador + 1     # Incremento manual

# ✅ Coleções
star lista = [item1, item2, item3]
star dict = {"chave": "valor", "numero": 42}

# ❌ EVITE: Estes não funcionam ainda
# lambda x: x * 2              # Funções lambda
# foreach item in list:        # Loops foreach  
# import module               # Importações de módulo
# super.init()                # Chamadas super
# variable += 1               # Atribuição composta
```

---

## 🗺️ Roteiro de Desenvolvimento

### 🎯 **Fase 1: Estabilidade do Núcleo (Foco Atual)**
- [x] **Núcleo Básico da Linguagem** - Variáveis, funções, classes
- [x] **Programação Orientada a Objetos** - Herança, métodos
- [x] **Controle de Fluxo** - Condicionais, loops
- [x] **Coleções** - Listas, dicionários
- [x] **Funções Integradas** - Funções essenciais
- [ ] **Tratamento de Erros** - Melhores mensagens de erro
- [ ] **Documentação** - Exemplos abrangentes

### 🚀 **Fase 2: Completude da Linguagem (Próximo)**
- [ ] **Declarações Else** - Implementação completa do `comet`
- [ ] **Loops For-Each** - Loops `foreach` funcionais
- [ ] **Funções Lambda** - Funções anônimas
- [ ] **Sistema de Módulos** - `import`/`from` funcionando
- [ ] **Tratamento de Exceções** - `nova`/`eclipse`/`cosmos`
- [ ] **Chamadas Super** - Chamadas de métodos da classe pai
- [ ] **Biblioteca Padrão** - Operações matemáticas, string, arquivo

### 🌟 **Fase 3: Recursos Avançados (Futuro)**
- [ ] **Correspondência de Padrões** - Declarações `match` avançadas
- [ ] **Geradores** - Funções `yield` e gerador
- [ ] **Decoradores** - Decoradores de função e classe
- [ ] **Dicas de Tipo** - Sistema de tipagem estática opcional
- [ ] **Async/Await** - Programação assíncrona
- [ ] **Gerenciador de Pacotes** - Gerenciamento de dependências

### 🔧 **Ferramentas de Desenvolvimento**
- [ ] **Debugger** - Depuração passo a passo
- [ ] **Melhorias no REPL** - Shell interativo melhor
- [ ] **Suporte IDE** - Destaque de sintaxe, autocompletar
- [ ] **Framework de Testes** - Testes unitários integrados
- [ ] **Ferramentas de Performance** - Profiling e otimização

---

## 🛠️ Configuração de Desenvolvimento

### Requisitos
- **Node.js** 14+ (para executar o interpretador)
- **Git** (para clonar o repositório)

### Começando
```bash
# Clone o repositório
git clone https://github.com/your-username/quasar-lang.git
cd quasar-lang

# Instale as dependências
npm install

# Teste a linguagem com exemplos
node index.js examples/exemplos/basic.qsr
node index.js examples/exemplos/classes_objetos.qsr
node index.js examples/exemplos/algoritmos_ordenacao.qsr

# Inicie o REPL interativo
node index.js

# Execute um teste específico
echo 'star x = 42; emit "Resultado: " + str(x * 2)' > teste.qsr
node index.js teste.qsr
```

### Estrutura do Projeto
```
quasar-lang/
├── src/                    # Código fonte do interpretador
│   ├── lexer/             # Tokenização
│   ├── parser/            # Análise sintática  
│   ├── interpreter/       # Execução de código
│   ├── runtime/           # Suporte de runtime
│   └── stdlib/            # Funções integradas
├── examples/              # Programas de exemplo
│   ├── exemplos/          # Exemplos básicos
│   └── projetos/          # Projetos completos
├── tests/                 # Suíte de testes
├── docs/                  # Documentação
└── index.js              # Ponto de entrada principal
```

### Executando Testes
```bash
# Execute exemplos funcionais
node index.js examples/exemplos/tipos_primitivos.qsr
node index.js examples/exemplos/funcoes.qsr  
node index.js examples/exemplos/classes_objetos.qsr

# Teste algoritmos matemáticos
node index.js examples/exemplos/algoritmos_estruturas_dados.qsr
node index.js examples/exemplos/algoritmos_ordenacao.qsr

# Teste interativo
node index.js
# Então no REPL:
# star fatorial = orbit(n): nebula n <= 1: warp 1; nebula n > 1: warp n * fatorial(n-1)
# emit str(fatorial(5))
```

---

## 🤝 Contribuindo

### 🐛 **Relatórios de Bug**
Encontrou um bug? Por favor, relate-o com:
- Descrição clara do problema
- Código que reproduz o problema  
- Comportamento esperado vs. atual
- Informações do sistema (OS, versão do Node.js)

### 💡 **Solicitações de Recursos**
Tem uma ideia? Adoraríamos ouvir sobre:
- Caso de uso para o recurso
- Sintaxe proposta (se aplicável)
- Como se encaixa com recursos existentes

### 🔧 **Contribuições de Código**
1. **Fork** o repositório
2. **Crie** branch de recurso: `git checkout -b feature/melhoria-cosmica`
3. **Teste** suas alterações completamente
4. **Commit** com mensagens claras
5. **Push** e crie um Pull Request

### 🎯 **Áreas de Alta Prioridade**
- **Núcleo da Linguagem**: Corrigir recursos incompletos (comet, foreach, lambda)
- **Biblioteca Padrão**: Implementar funções integradas ausentes
- **Tratamento de Erros**: Melhores mensagens de erro e depuração
- **Documentação**: Mais exemplos e tutoriais
- **Testes**: Cobertura de teste abrangente

---

## 📄 Licença

**Linguagem de Programação Quasar** é software de código aberto licenciado sob a [Licença MIT](LICENSE).

---

<div align="center">

### 🌟 Junte-se à Jornada Cósmica

**Feito com ❤️ e ☕ pela comunidade Quasar**

**🌌 Feliz Codificação no Cosmos! ✨**

---

<sub>
  <em>
    "No vasto universo das linguagens de programação,
    <br>
    Quasar brilha como um farol para mentes curiosas explorando o cosmos do código."
  </em>
</sub>

</div>