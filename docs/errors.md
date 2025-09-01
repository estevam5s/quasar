node index.js examples/exemplos/abstract_instantiation.qsr 
Tentando instanciar classe abstrata...
Error: Cannot instantiate abstract class 'TestAbstract'.
[Error] Cannot instantiate abstract class 'TestAbstract'.

---

node index.js examples/exemplos/features_advanced.qsr
🚀 INICIANDO TESTE ABRANGENTE DE FUNCIONALIDADES
================================================

📋 1. TESTANDO TIPOS DE DADOS PRIMITIVOS
=======================================
String: Hello Quasar | Single quotes
Números: 42, 3.14159, -10
Booleans: energy, matter
Null: space
✅ Tipos primitivos testados

📋 2. TESTANDO LISTAS E ARRAYS
=============================
Lista números: [1, 2, 3, 4, 5]
Lista strings: [um, dois, três]
Lista mista: [1, dois, true, space]
Tamanho da lista: 5
✅ Listas testadas

📋 3. TESTANDO DICIONÁRIOS/MAPAS
===============================
Dicionário: {nome: João, idade: 30, ativo: true, endereco: {rua: Rua das Flores, numero: 123}}
Nome: João
Idade: 30
Endereco: Rua das Flores, 123
✅ Dicionários testados

📋 4. TESTANDO ESTRUTURAS DE DADOS AVANÇADAS
===========================================
Runtime Error: Only galaxy instances and modules have properties
  at line 80
[Error] Only galaxy instances and modules have properties

---

node index.js examples/exemplos/reactive_programming.qsr
[Error] Expected function name. Got: EMIT "emit"

---

node index.js examples/exemplos/reactive_programming_simple.qsr
[Error] Expected function name. Got: EMIT "emit"

---

node index.js examples/exemplos/functional_programming.qsr
[Error] Unexpected token: 'emit' at line 92

---

node index.js examples/exemplos/algoritmos_busca.qsr
=== 🔍 ALGORITMOS DE BUSCA ===
\n--- 🔄 BUSCA LINEAR O(n) ---
\n--- ⚡ BUSCA BINÁRIA O(log n) ---
\n=== 🧪 TESTES COMPARATIVOS ===
\n--- 📋 TESTE 1: Lista Pequena (10 elementos) ---
Buscando elemento 25...
\n🔄 BUSCA LINEAR:
Buscando 25 na lista: [3, 7, 12, 18, 25, 30, 45, 67, 89, 95]
❌ Posição 0: 3 ≠ 25
❌ Posição 1: 7 ≠ 25
❌ Posição 2: 12 ≠ 25
❌ Posição 3: 18 ≠ 25
✅ Encontrado na posição 4
📊 Operações: 5
🔍 Comparações: 5
\n⚡ BUSCA BINÁRIA:
Buscando 25 na lista ordenada: [3, 7, 12, 18, 25, 30, 45, 67, 89, 95]
Intervalo inicial: [0, 9]
🔍 Iteração 1:
  Intervalo: [0, 9]
  Meio: posição 4 = 25
✅ Encontrado na posição 4
📊 Operações: 1
🔍 Comparações: 1
\n--- 📋 TESTE 2: Elemento Inexistente ---
Buscando elemento 99...
\n🔄 BUSCA LINEAR:
Buscando 99 na lista: [3, 7, 12, 18, 25, 30, 45, 67, 89, 95]
❌ Posição 0: 3 ≠ 99
❌ Posição 1: 7 ≠ 99
❌ Posição 2: 12 ≠ 99
❌ Posição 3: 18 ≠ 99
❌ Posição 4: 25 ≠ 99
❌ Posição 5: 30 ≠ 99
❌ Posição 6: 45 ≠ 99
❌ Posição 7: 67 ≠ 99
❌ Posição 8: 89 ≠ 99
❌ Posição 9: 95 ≠ 99
❌ Elemento não encontrado
📊 Operações totais: 10
🔍 Comparações totais: 10
\n⚡ BUSCA BINÁRIA:
Buscando 99 na lista ordenada: [3, 7, 12, 18, 25, 30, 45, 67, 89, 95]
Intervalo inicial: [0, 9]
🔍 Iteração 1:
  Intervalo: [0, 9]
  Meio: posição 4 = 25
  25 < 99 → buscar à direita
🔍 Iteração 2:
  Intervalo: [5, 9]
  Meio: posição 7 = 67
  67 < 99 → buscar à direita
🔍 Iteração 3:
  Intervalo: [8, 9]
  Meio: posição 8 = 89
  89 < 99 → buscar à direita
🔍 Iteração 4:
  Intervalo: [9, 9]
  Meio: posição 9 = 95
  95 < 99 → buscar à direita
❌ Elemento não encontrado
📊 Operações totais: 4
🔍 Comparações totais: 8
\n--- 📋 TESTE 3: Lista Grande (20 elementos) ---
Buscando elemento 42...
\n🔄 BUSCA LINEAR:
Buscando 42 na lista: [1, 5, 8, 12, 15, 18, 22, 25, 28, 30, 33, 36, 39, 42, 45, 48, 52, 55, 58, 62]
❌ Posição 0: 1 ≠ 42
❌ Posição 1: 5 ≠ 42
❌ Posição 2: 8 ≠ 42
❌ Posição 3: 12 ≠ 42
❌ Posição 4: 15 ≠ 42
❌ Posição 5: 18 ≠ 42
❌ Posição 6: 22 ≠ 42
❌ Posição 7: 25 ≠ 42
❌ Posição 8: 28 ≠ 42
❌ Posição 9: 30 ≠ 42
❌ Posição 10: 33 ≠ 42
❌ Posição 11: 36 ≠ 42
❌ Posição 12: 39 ≠ 42
✅ Encontrado na posição 13
📊 Operações: 14
🔍 Comparações: 14
\n⚡ BUSCA BINÁRIA:
Buscando 42 na lista ordenada: [1, 5, 8, 12, 15, 18, 22, 25, 28, 30, 33, 36, 39, 42, 45, 48, 52, 55, 58, 62]
Intervalo inicial: [0, 19]
🔍 Iteração 1:
  Intervalo: [0, 19]
  Meio: posição 9 = 30
  30 < 42 → buscar à direita
🔍 Iteração 2:
  Intervalo: [10, 19]
  Meio: posição 14 = 45
  45 > 42 → buscar à esquerda
🔍 Iteração 3:
  Intervalo: [10, 13]
  Meio: posição 11 = 36
  36 < 42 → buscar à direita
🔍 Iteração 4:
  Intervalo: [12, 13]
  Meio: posição 12 = 39
  39 < 42 → buscar à direita
🔍 Iteração 5:
  Intervalo: [13, 13]
  Meio: posição 13 = 42
✅ Encontrado na posição 13
📊 Operações: 5
🔍 Comparações: 9
\n=== 📈 ANÁLISE DE PERFORMANCE ===
\n--- Lista com 100 elementos ---
Error: Undefined variable 'log'.
[Error] Undefined variable 'log'.

---

node index.js examples/exemplos/functional_simple.qsr
[Error] Unexpected token: '    ' at line 262

---

node index.js examples/exemplos/reactive_basic.qsr
[Error] Expected function name. Got: EMIT "emit"

---

node index.js examples/exemplos/modulos.qsr
=== Testando Sistema de Módulos ===
--- Testando funções importadas ---
Error: Undefined variable 'quadrado'.
[Error] Undefined variable 'quadrado'.

---

node index.js examples/exemplos/algoritmos_ordenacao.qsr

=== 📊 ALGORITMOS DE ORDENAÇÃO COMPLETOS ===
\n--- 🫧 BUBBLE SORT O(n²) ---
\n--- 🎯 SELECTION SORT O(n²) ---
\n--- 📝 INSERTION SORT O(n²) ---
\n--- 🐚 SHELL SORT O(n^(3/2)) ---
\n--- ⚡ MERGE SORT O(n log n) ---
\n--- 🚀 QUICK SORT O(n log n) ---
\n--- 🏔️ HEAP SORT O(n log n) ---
\n=== 🧪 TESTES COMPARATIVOS AVANÇADOS ===
\n--- 📊 Teste com dados pequenos ---
🔄 Executando Bubble Sort...
Lista inicial: [64, 34, 25, 12, 22, 11, 90, 5]
  Trocou 64 ↔ 34
  Trocou 64 ↔ 25
  Trocou 64 ↔ 12
  Trocou 64 ↔ 22
  Trocou 64 ↔ 11
  Trocou 90 ↔ 5
Iteração 1: [34, 25, 12, 22, 11, 64, 5, 90]
  Trocou 34 ↔ 25
  Trocou 34 ↔ 12
  Trocou 34 ↔ 22
  Trocou 34 ↔ 11
  Trocou 64 ↔ 5
Iteração 2: [25, 12, 22, 11, 34, 5, 64, 90]
  Trocou 25 ↔ 12
  Trocou 25 ↔ 22
  Trocou 25 ↔ 11
  Trocou 34 ↔ 5
Iteração 3: [12, 22, 11, 25, 5, 34, 64, 90]
  Trocou 22 ↔ 11
  Trocou 25 ↔ 5
Iteração 4: [12, 11, 22, 5, 25, 34, 64, 90]
  Trocou 12 ↔ 11
  Trocou 22 ↔ 5
Iteração 5: [11, 12, 5, 22, 25, 34, 64, 90]
  Trocou 12 ↔ 5
Iteração 6: [11, 5, 12, 22, 25, 34, 64, 90]
  Trocou 11 ↔ 5
Iteração 7: [5, 11, 12, 22, 25, 34, 64, 90]
Lista final: [5, 11, 12, 22, 25, 34, 64, 90]
📊 Estatísticas:
  Comparações: 28
  Trocas: 21
  Operações totais: 28
\n--- 🐚 Teste Shell Sort ---
🔄 Executando Shell Sort...
Lista inicial: [64, 34, 25, 12, 22, 11, 90, 5]
🔢 Sequência de gaps iniciando em: 4
\n📏 Processando gap = 4
Error: List index -4 out of range
[Error] List index -4 out of range

---

index.js examples/exemplos/algoritmos_grafos_avancados.qsr
=== 🛣️ ALGORITMOS DE GRAFOS AVANÇADOS COMPLETOS ===
\n--- 🎯 ALGORITMO DE DIJKSTRA (MENOR CAMINHO) ---
\n--- 🌐 ALGORITMO DE FLOYD-WARSHALL (TODOS OS CAMINHOS) ---
\n--- ⚡ ALGORITMO DE BELLMAN-FORD (DETECÇÃO DE CICLOS NEGATIVOS) ---
\n=== 🧪 TESTES PRÁTICOS ===
🔨 Construindo grafo de exemplo...
📋 Grafo Ponderado:
  A → [B(4), C(2)]
  B → [C(1), D(5)]
  C → [D(8), E(10)]
  D → [E(2)]
  E → []
\n--- 🎯 TESTE DIJKSTRA ---
🚀 Executando Dijkstra a partir do vértice A
📍 Visitando vértice A (distância: 0)
  ↗️ Atualizando distância para B: 4
  ↗️ Atualizando distância para C: 2
📍 Visitando vértice C (distância: 2)
  ↗️ Atualizando distância para D: 10
  ↗️ Atualizando distância para E: 12
📍 Visitando vértice B (distância: 4)
  ↗️ Atualizando distância para D: 9
📍 Visitando vértice D (distância: 9)
  ↗️ Atualizando distância para E: 11
📍 Visitando vértice E (distância: 11)
\n📊 Distâncias mínimas de A:
  A → A: 0
  A → B: 4
  A → C: 2
  A → D: 9
  A → E: 11
\n🛤️ Caminhos mínimos de A:
  A → B: [A, B] (custo: 4)
  A → C: [A, C] (custo: 2)
  A → D: [A, B, D] (custo: 9)
  A → E: [A, B, D, E] (custo: 11)
\n--- 🌐 TESTE FLOYD-WARSHALL ---
🌐 Executando Floyd-Warshall...
📊 Matriz inicial de distâncias:
     A   B   C   D   E   
A |  0   4   2   ∞   ∞   
B |  ∞   0   1   5   ∞   
C |  ∞   ∞   0   8   10   
D |  ∞   ∞   ∞   0   2   
E |  ∞   ∞   ∞   ∞   0   
\n🔄 Iteração k = 0 (via vértice A):
     A   B   C   D   E   
A |  0   4   2   ∞   ∞   
B |  ∞   0   1   5   ∞   
C |  ∞   ∞   0   8   10   
D |  ∞   ∞   ∞   0   2   
E |  ∞   ∞   ∞   ∞   0   
\n🔄 Iteração k = 1 (via vértice B):
  📉 A → D: 999999 → 9
     A   B   C   D   E   
A |  0   4   2   9   ∞   
B |  ∞   0   1   5   ∞   
C |  ∞   ∞   0   8   10   
D |  ∞   ∞   ∞   0   2   
E |  ∞   ∞   ∞   ∞   0   
\n🔄 Iteração k = 2 (via vértice C):
  📉 A → E: 999999 → 12
  📉 B → E: 999999 → 11
     A   B   C   D   E   
A |  0   4   2   9   12   
B |  ∞   0   1   5   11   
C |  ∞   ∞   0   8   10   
D |  ∞   ∞   ∞   0   2   
E |  ∞   ∞   ∞   ∞   0   
\n🔄 Iteração k = 3 (via vértice D):
  📉 A → E: 12 → 11
  📉 B → E: 11 → 7
     A   B   C   D   E   
A |  0   4   2   9   11   
B |  ∞   0   1   5   7   
C |  ∞   ∞   0   8   10   
D |  ∞   ∞   ∞   0   2   
E |  ∞   ∞   ∞   ∞   0   
\n🔄 Iteração k = 4 (via vértice E):
     A   B   C   D   E   
A |  0   4   2   9   11   
B |  ∞   0   1   5   7   
C |  ∞   ∞   0   8   10   
D |  ∞   ∞   ∞   0   2   
E |  ∞   ∞   ∞   ∞   0   
\n📊 Matriz final de menores distâncias:
     A   B   C   D   E   
A |  0   4   2   9   11   
B |  ∞   0   1   5   7   
C |  ∞   ∞   0   8   10   
D |  ∞   ∞   ∞   0   2   
E |  ∞   ∞   ∞   ∞   0   
\n--- ⚡ TESTE BELLMAN-FORD ---
⚡ Executando Bellman-Ford a partir do vértice A
🔄 Relaxando arestas 4 vezes...
  Iteração 1:
    Relaxou A → B: 4
    Relaxou A → C: 2
    Relaxou B → D: 9
    Relaxou C → E: 12
    Relaxou D → E: 11
  Iteração 2:
  🎉 Convergiu na iteração 2
Error: Undefined variable 'break'.
[Error] Undefined variable 'break'.

---

node index.js examples/exemplos/final_completo.qsr
=== 🌟 TESTE FINAL COMPLETO QUASAR ===
--- 1. Funções Lambda ---
Lambda ops: {soma: <lambda>, mult: <lambda>, quad: <lambda>}
--- 2. For-Each Loops ---
Total calculado: 100
Dados da pessoa:
  nome presente
  idade presente
  profissao presente
--- 3. Match/Case ---
Nota 10: Excelente!
Nota 7: Pode melhorar
--- 4. Concatenação + Operador IN ---
Números concatenados: [2, 4, 6, 8, 1, 3, 5, 7]
5 está na lista: energy
10 está na lista: matter
--- 5. Try/Catch ---
10 / 2 = Erro: Error
10 / 0 = Erro: Division by zero
--- 6. Biblioteca Padrão ---
Transformação: QUASAR-PROGRAMMING-LANGUAGE
Ordenação: [1, 3, 5, 7, 9]
Error: Undefined variable 'date'.
[Error] Undefined variable 'date'.

---

node index.js examples/exemplos/biblioteca_padrao.qsr
=== 📚 TESTANDO BIBLIOTECA PADRÃO RICA ===
--- Funções Matemáticas ---
abs(-10) = 10
max(5, 8) = 8
min(5, 8) = 5
sqrt(16) = 4
--- Funções de String ---
Original: Quasar Programming
Upper: QUASAR PROGRAMMING
Lower: quasar programming
Split result:
[Hello, World, Programming]
Join result: Hello | World | Programming
--- Funções de Lista ---
Lista original: [3, 1, 4, 1, 5, 9, 2, 6]
Ordenada: [1, 1, 2, 3, 4, 5, 6, 9]
Reversa: [6, 2, 9, 5, 1, 4, 1, 3]
Após push(4): [1, 2, 3, 4]
Pop result: 4
Lista após pop: [1, 2, 3]
--- Funções de Data/Hora ---
Error: Undefined variable 'date'.
[Error] Undefined variable 'date'.

---

node index.js examples/exemplos/oop_encapsulation.qsr
🌌 TESTE DE ENCAPSULAMENTO E MODIFICADORES DE ACESSO
====================================================

📋 1. MÉTODOS PÚBLICOS (padrão)
===============================
Titular: João
Saldo inicial: R$1000
Depósito de R$500 realizado. Saldo: R$1500

📋 2. MÉTODOS PRIVADOS
=====================
Error: Cannot access private method 'validarSenha' from outside the class.
[Error] Cannot access private method 'validarSenha' from outside the class.

---

node index.js examples/exemplos/algoritmos_estruturas_dados.qsr
=== 🌳 ESTRUTURAS DE DADOS AVANÇADAS COMPLETAS ===
\n--- 🌲 ÁRVORE BINÁRIA DE BUSCA ---
\n--- ⚖️ ÁRVORE AVL (BALANCEADA) ---
\n🧪 Testando Árvore Binária de Busca:
  Criando novo nó com valor 50
  30 < 50 → inserindo à esquerda
  Criando novo nó com valor 30
  70 > 50 → inserindo à direita
  Criando novo nó com valor 70
  20 < 50 → inserindo à esquerda
  20 < 30 → inserindo à esquerda
  Criando novo nó com valor 20
  40 < 50 → inserindo à esquerda
  40 > 30 → inserindo à direita
  Criando novo nó com valor 40
  60 > 50 → inserindo à direita
  60 < 70 → inserindo à esquerda
  Criando novo nó com valor 60
  80 > 50 → inserindo à direita
  80 > 70 → inserindo à direita
  Criando novo nó com valor 80
\n🔍 Testando buscas na BST:
Buscar 40: energy
Buscar 90: matter
\n🚶 Percursos da BST:
In-order: [20, 30, 40, 50, 60, 70, 80]
Pre-order: [50, 30, 20, 40, 70, 60, 80]
Post-order: [20, 40, 30, 60, 80, 70, 50]
\n🧪 Testando Árvore AVL:
\n🔄 Inserindo 10 na AVL:
  Inserindo 10 como novo nó
📊 Estado atual da árvore AVL:
📍 10 (h:1, b:0)
\n🔄 Inserindo 20 na AVL:
  Inserindo 20 como novo nó
  Nó 10 - Fator de balanceamento: -1
Runtime Error: Operands must be numbers
  at line 145
[Error] Operands must be numbers