# 🔢 BIBLIOTECA DE ALGORITMOS AVANÇADOS

## Visão Geral
A biblioteca `Algorithms` implementa algoritmos clássicos de ciência da computação com análise de complexidade, incluindo algoritmos de ordenação, busca, grafos e análise de performance.

## Como Usar
```quasar
import Algorithms from "src/libraries/algorithms.qsr"

star alg = new Algorithms()
star resultado = alg.quick_sort([5, 2, 8, 1, 9])
```

## Módulos Disponíveis

### 🔄 Algoritmos de Ordenação

#### `bubble_sort(array)`
Implementa o algoritmo Bubble Sort com contadores de operações.

**Complexidade:** O(n²)
**Uso:** Educacional, arrays pequenos

**Retorna:**
- `array`: Array ordenado
- `trocas`: Número de trocas realizadas
- `comparacoes`: Número de comparações
- `complexidade`: String "O(n²)"

**Exemplo:**
```quasar
star dados = [64, 34, 25, 12, 22, 11, 90]
star resultado = alg.bubble_sort(dados)

emit "Array ordenado: " + str(resultado["array"])
emit "Trocas: " + str(resultado["trocas"])
emit "Comparações: " + str(resultado["comparacoes"])
```

#### `quick_sort(array)`
Implementa o algoritmo Quick Sort recursivo.

**Complexidade:** O(n log n) médio, O(n²) pior caso
**Uso:** Ordenação geral, arrays grandes

**Exemplo:**
```quasar
star dados = [3, 6, 8, 10, 1, 2, 1]
star resultado = alg.quick_sort(dados)

emit "Resultado: " + str(resultado["array"])
emit "Comparações: " + str(resultado["comparacoes"])
```

#### `merge_sort(array)`
Implementa o algoritmo Merge Sort recursivo.

**Complexidade:** O(n log n) garantido
**Uso:** Quando estabilidade é importante

**Exemplo:**
```quasar
star dados = [12, 11, 13, 5, 6, 7]
star resultado = alg.merge_sort(dados)
```

### 🔍 Algoritmos de Busca

#### `busca_linear(array, valor)`
Busca sequencial em array não ordenado.

**Complexidade:** O(n)
**Uso:** Arrays pequenos ou não ordenados

**Retorna:**
- `encontrado`: true/false
- `indice`: Posição do elemento (-1 se não encontrado)
- `comparacoes`: Número de comparações
- `complexidade`: String "O(n)"

**Exemplo:**
```quasar
star dados = [2, 3, 4, 10, 40]
star resultado = alg.busca_linear(dados, 10)

nebula resultado["encontrado"]:
    emit "Encontrado na posição: " + str(resultado["indice"])
comet:
    emit "Elemento não encontrado"
```

#### `busca_binaria(array_ordenado, valor)`
Busca binária em array ordenado.

**Complexidade:** O(log n)
**Uso:** Arrays ordenados, busca eficiente

**Pré-condição:** Array deve estar ordenado

**Exemplo:**
```quasar
star dados_ordenados = [2, 3, 4, 10, 40]
star resultado = alg.busca_binaria(dados_ordenados, 10)

emit "Encontrado: " + str(resultado["encontrado"])
emit "Comparações: " + str(resultado["comparacoes"])
```

### 📊 Algoritmos de Grafos

#### `busca_em_largura(grafo, inicio)`
Implementa BFS (Breadth-First Search).

**Complexidade:** O(V + E) onde V=vértices, E=arestas
**Uso:** Menor caminho, árvore geradora

**Formato do Grafo:**
```quasar
star grafo = {
    "A": ["B", "C"],
    "B": ["A", "D", "E"],
    "C": ["A", "F"],
    "D": ["B"],
    "E": ["B", "F"],
    "F": ["C", "E"]
}
```

**Exemplo:**
```quasar
star resultado = alg.busca_em_largura(grafo, "A")
emit "Ordem de visita: " + str(resultado["ordem"])
```

#### `busca_em_profundidade(grafo, inicio, visitados)`
Implementa DFS (Depth-First Search) recursivo.

**Complexidade:** O(V + E)
**Uso:** Detecção de ciclos, componentes conectados

**Exemplo:**
```quasar
star visitados = alg.busca_em_profundidade(grafo, "A", [])
emit "Vértices visitados: " + str(visitados)
```

### 🧮 Algoritmos Clássicos

#### `fibonacci_memoization(n, memo)`
Fibonacci com memoização para otimização.

**Complexidade:** O(n) com memoização vs O(2ⁿ) recursivo
**Uso:** Demonstrar otimização dinâmica

**Exemplo:**
```quasar
star resultado = alg.fibonacci_memoization(10, {})
emit "Fibonacci(10) = " + str(resultado)
```

#### `fibonacci_iterativo(n)`
Fibonacci iterativo com contador de operações.

**Complexidade:** O(n)
**Uso:** Versão eficiente do Fibonacci

**Retorna:**
- `resultado`: Valor de F(n)
- `operacoes`: Número de operações
- `complexidade`: String "O(n)"

#### `fibonacci_recursivo_analise(n, nivel)`
Fibonacci recursivo com visualização das chamadas.

**Complexidade:** O(2ⁿ)
**Uso:** Demonstrar ineficiência da recursão simples

#### `torre_de_hanoi(n, origem, destino, auxiliar, movimentos)`
Resolve o problema clássico da Torre de Hanói.

**Complexidade:** O(2ⁿ)
**Uso:** Demonstrar recursão e análise exponencial

**Exemplo:**
```quasar
star resultado = alg.torre_de_hanoi(3, "A", "C", "B", [])
emit "Movimentos necessários: " + str(resultado["total"])
```

### 📈 Análise de Complexidade

#### `analisar_complexidade(algoritmo, tamanhos)`
Executa análise empírica de performance.

**Parâmetros:**
- `algoritmo`: Função a ser analisada
- `tamanhos`: Array com tamanhos de entrada para teste

**Exemplo:**
```quasar
star tamanhos = [100, 500, 1000, 2000]
star analise = alg.analisar_complexidade(alg.bubble_sort, tamanhos)

star i = 0
void i < length(analise):
    star resultado = analise[i]
    emit "n=" + str(resultado["n"]) + 
         ", tempo=" + str(resultado["tempo"]) + 
         ", operações=" + str(resultado["operacoes"])
    i = i + 1
```

#### `comparar_algoritmos(algoritmos, tamanho)`
Compara performance de múltiplos algoritmos.

**Exemplo:**
```quasar
star algoritmos = [
    {"nome": "bubble", "funcao": alg.bubble_sort},
    {"nome": "quick", "funcao": alg.quick_sort},
    {"nome": "merge", "funcao": alg.merge_sort}
]

star comparacao = alg.comparar_algoritmos(algoritmos, 1000)
```

## Tabela de Complexidade

| Algoritmo | Melhor Caso | Caso Médio | Pior Caso | Espaço | Estável |
|-----------|-------------|------------|-----------|--------|---------|
| **Bubble Sort** | O(n) | O(n²) | O(n²) | O(1) | ✅ |
| **Quick Sort** | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ |
| **Merge Sort** | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ |
| **Busca Linear** | O(1) | O(n) | O(n) | O(1) | - |
| **Busca Binária** | O(1) | O(log n) | O(log n) | O(1) | - |
| **BFS** | O(V + E) | O(V + E) | O(V + E) | O(V) | - |
| **DFS** | O(V + E) | O(V + E) | O(V + E) | O(V) | - |

## Exemplos de Uso Completos

### Exemplo 1: Comparação de Algoritmos de Ordenação
```quasar
import Algorithms from "src/libraries/algorithms.qsr"

star alg = new Algorithms()
star dados = [64, 34, 25, 12, 22, 11, 90]

# Testar diferentes algoritmos
emit "🔄 COMPARAÇÃO DE ALGORITMOS DE ORDENAÇÃO"
emit "Dados originais: " + str(dados)

# Bubble Sort
star dados1 = [64, 34, 25, 12, 22, 11, 90]  # Cópia
star resultado1 = alg.bubble_sort(dados1)
emit "Bubble Sort: " + str(resultado1["comparacoes"]) + " comparações"

# Quick Sort
star dados2 = [64, 34, 25, 12, 22, 11, 90]  # Cópia
star resultado2 = alg.quick_sort(dados2)
emit "Quick Sort: " + str(resultado2["comparacoes"]) + " comparações"

# Merge Sort
star dados3 = [64, 34, 25, 12, 22, 11, 90]  # Cópia
star resultado3 = alg.merge_sort(dados3)
emit "Merge Sort: " + str(resultado3["comparacoes"]) + " comparações"
```

### Exemplo 2: Análise de Fibonacci
```quasar
emit "🧮 ANÁLISE DE FIBONACCI"

# Comparar implementações
star n = 10

# Recursivo com análise
emit "Fibonacci Recursivo (visualização):"
alg.fibonacci_recursivo_analise(n, 0)

# Iterativo otimizado
star resultado_iter = alg.fibonacci_iterativo(n)
emit "Fibonacci Iterativo: " + str(resultado_iter["resultado"]) + 
     " (operações: " + str(resultado_iter["operacoes"]) + ")"

# Com memoização
star resultado_memo = alg.fibonacci_memoization(n, {})
emit "Fibonacci Memoizado: " + str(resultado_memo)
```

### Exemplo 3: Análise de Grafos
```quasar
emit "📊 ANÁLISE DE GRAFOS"

# Definir grafo
star grafo = {
    "A": ["B", "C"],
    "B": ["A", "D", "E"], 
    "C": ["A", "F"],
    "D": ["B"],
    "E": ["B", "F"],
    "F": ["C", "E"]
}

# BFS
star bfs = alg.busca_em_largura(grafo, "A")
emit "BFS a partir de A: " + str(bfs["ordem"])

# DFS
star dfs = alg.busca_em_profundidade(grafo, "A", [])
emit "DFS a partir de A: " + str(dfs)
```

### Exemplo 4: Torre de Hanói
```quasar
emit "🗼 TORRE DE HANÓI"

star n = 3
star resultado = alg.torre_de_hanoi(n, "A", "C", "B", [])

emit "Para " + str(n) + " discos:"
emit "Total de movimentos: " + str(resultado["total"])
emit "Complexidade: " + str(resultado["complexidade"])
```

## Funções Auxiliares

### `gerar_array_aleatorio(tamanho)`
Gera array com números aleatórios para testes.

### `has(obj, key)`
Verifica se objeto possui determinada propriedade.

### `random()`
Gera número pseudo-aleatório (placeholder).

## Análise de Performance

### Medição de Tempo
```quasar
star inicio = now()
star resultado = algoritmo(dados)
star tempo_execucao = now() - inicio
```

### Contadores de Operações
Todos os algoritmos implementados incluem contadores para:
- **Comparações**: Quantas vezes elementos foram comparados
- **Trocas**: Quantas vezes elementos foram trocados
- **Operações**: Total de operações básicas

### Visualização de Complexidade
```quasar
# Testar com diferentes tamanhos
star tamanhos = [10, 50, 100, 500, 1000]
star resultados = alg.analisar_complexidade(alg.bubble_sort, tamanhos)

# Plotar crescimento (conceitual)
emit "n\tTempo\tOperações"
star i = 0
void i < length(resultados):
    star r = resultados[i]
    emit str(r["n"]) + "\t" + str(r["tempo"]) + "\t" + str(r["operacoes"])
    i = i + 1
```

## Limitações e Considerações

1. **Recursão**: Profundidade limitada pela stack
2. **Memória**: Arrays grandes podem causar problemas
3. **Precisão**: Medição de tempo pode variar
4. **Random**: Implementação simplificada
5. **Grafos**: Representação por dicionário de adjacências

## Aplicações Práticas

### Quando Usar Cada Algoritmo

**Bubble Sort:**
- Arrays muito pequenos (< 10 elementos)
- Fins educacionais
- Quando simplicidade é mais importante que eficiência

**Quick Sort:**
- Arrays grandes em geral
- Quando memória é limitada
- Performance média é mais importante que pior caso

**Merge Sort:**
- Quando estabilidade é necessária
- Pior caso deve ser O(n log n)
- Arrays muito grandes

**Busca Linear:**
- Arrays não ordenados
- Arrays pequenos
- Quando não vale a pena ordenar primeiro

**Busca Binária:**
- Arrays já ordenados
- Buscas frequentes no mesmo dataset
- Performance O(log n) é crucial

**BFS:**
- Encontrar menor caminho (não ponderado)
- Árvore de spanning mínima
- Análise de conectividade

**DFS:**
- Detecção de ciclos
- Classificação topológica
- Busca exaustiva

## Desenvolvimento Futuro

- [ ] Implementar Heap Sort
- [ ] Adicionar algoritmos de grafos (Dijkstra, A*)
- [ ] Melhorar gerador de números aleatórios
- [ ] Implementar estruturas de dados avançadas
- [ ] Adicionar visualização gráfica dos algoritmos
- [ ] Otimizar para arrays muito grandes