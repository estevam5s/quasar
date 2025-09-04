# 🧮 BIBLIOTECA DE MATEMÁTICA AVANÇADA

## Visão Geral
A biblioteca `AdvancedMath` fornece funções matemáticas de nível superior para cálculo, álgebra linear, geometria analítica e análise estatística.

## Como Usar
```quasar
import AdvancedMath from "src/libraries/advanced_math.qsr"

star math = new AdvancedMath()
star resultado = math.derivada_numerica(funcao, x, h)
```

## Módulos Disponíveis

### 📊 Cálculo Diferencial

#### `derivada_numerica(funcao, x, h)`
Calcula a derivada numérica de uma função usando diferenças centrais.

**Parâmetros:**
- `funcao`: Função a ser derivada
- `x`: Ponto onde calcular a derivada
- `h`: Passo (padrão: 0.0001)

**Fórmula:** f'(x) ≈ (f(x+h) - f(x-h)) / (2h)

**Exemplo:**
```quasar
orbit f(x):
    return x * x  # f(x) = x²

star derivada = math.derivada_numerica(f, 3, 0.001)
# Resultado esperado: 6 (derivada de x² é 2x)
```

#### `integral_numerica(funcao, a, b, n)`
Calcula a integral definida usando a regra do trapézio.

**Parâmetros:**
- `funcao`: Função a ser integrada
- `a`: Limite inferior
- `b`: Limite superior  
- `n`: Número de subdivisões (padrão: 1000)

**Exemplo:**
```quasar
orbit f(x):
    return x * x

star area = math.integral_numerica(f, 0, 2, 1000)
# Calcula ∫₀² x² dx
```

#### `limite_numerico(funcao, x, aproximacao)`
Calcula o limite de uma função conforme x se aproxima de um valor.

### 🔢 Álgebra Linear

#### `determinante_2x2(matriz)`
Calcula o determinante de uma matriz 2x2.

**Exemplo:**
```quasar
star matriz = [[3, 2], [1, 4]]
star det = math.determinante_2x2(matriz)
# Resultado: 10 (3*4 - 2*1)
```

#### `multiplicar_matrizes(A, B)`
Multiplica duas matrizes A × B.

**Exemplo:**
```quasar
star A = [[1, 2], [3, 4]]
star B = [[5, 6], [7, 8]]
star resultado = math.multiplicar_matrizes(A, B)
# Resultado: [[19, 22], [43, 50]]
```

#### `transpor_matriz(matriz)`
Calcula a transposta de uma matriz.

**Exemplo:**
```quasar
star matriz = [[1, 2, 3], [4, 5, 6]]
star transposta = math.transpor_matriz(matriz)
# Resultado: [[1, 4], [2, 5], [3, 6]]
```

### 📐 Geometria Analítica

#### `distancia_pontos(p1, p2)`
Calcula a distância entre dois pontos.

**Exemplo:**
```quasar
star p1 = [0, 0]
star p2 = [3, 4]
star dist = math.distancia_pontos(p1, p2)
# Resultado: 5.0
```

#### `area_triangulo(p1, p2, p3)`
Calcula a área de um triângulo dados três pontos.

**Exemplo:**
```quasar
star p1 = [0, 0]
star p2 = [4, 0]
star p3 = [0, 3]
star area = math.area_triangulo(p1, p2, p3)
# Resultado: 6.0
```

#### `ponto_medio(p1, p2)`
Calcula o ponto médio entre dois pontos.

### ⚡ Trigonometria Avançada

#### `graus_para_radianos(graus)`
Converte graus em radianos.

#### `radianos_para_graus(radianos)`
Converte radianos em graus.

#### `lei_dos_cossenos(a, b, angulo_C)`
Calcula o terceiro lado usando a lei dos cossenos.

**Fórmula:** c² = a² + b² - 2ab·cos(C)

### 🔄 Sequências e Séries

#### `progressao_aritmetica(primeiro_termo, razao, n)`
Calcula o n-ésimo termo de uma PA.

**Fórmula:** aₙ = a₁ + (n-1)·r

#### `soma_pa(primeiro_termo, ultimo_termo, n)`
Calcula a soma dos n primeiros termos de uma PA.

#### `progressao_geometrica(primeiro_termo, razao, n)`
Calcula o n-ésimo termo de uma PG.

**Fórmula:** aₙ = a₁ · r^(n-1)

#### `soma_pg_finita(primeiro_termo, razao, n)`
Calcula a soma dos n primeiros termos de uma PG.

### 📈 Estatística Matemática

#### `combinacao(n, r)`
Calcula o número de combinações C(n,r).

**Fórmula:** C(n,r) = n! / (r! · (n-r)!)

#### `permutacao(n, r)`
Calcula o número de permutações P(n,r).

**Fórmula:** P(n,r) = n! / (n-r)!

#### `media_geometrica(valores)`
Calcula a média geométrica de um conjunto de valores.

#### `media_harmonica(valores)`
Calcula a média harmônica de um conjunto de valores.

## Funções Auxiliares Globais

### `potencia(base, expoente)`
Calcula base elevado a expoente.

### `fatorial(n)`
Calcula o fatorial de n (n!).

### `cos(x)`
Calcula o cosseno usando aproximação de Taylor.

## Exemplos de Uso Completos

### Exemplo 1: Análise de Função
```quasar
import AdvancedMath from "src/libraries/advanced_math.qsr"

star math = new AdvancedMath()

# Definir função quadrática
orbit f(x):
    return x * x - 4 * x + 3

# Análise completa
star derivada_em_2 = math.derivada_numerica(f, 2, 0.001)
star area_0_a_4 = math.integral_numerica(f, 0, 4, 1000)

emit "Derivada em x=2: " + str(derivada_em_2)
emit "Área de 0 a 4: " + str(area_0_a_4)
```

### Exemplo 2: Operações com Matrizes
```quasar
star A = [[2, 1], [3, 4]]
star B = [[1, 0], [2, 1]]

star produto = math.multiplicar_matrizes(A, B)
star det_A = math.determinante_2x2(A)
star transposta_A = math.transpor_matriz(A)

emit "A × B = " + str(produto)
emit "det(A) = " + str(det_A)
```

### Exemplo 3: Geometria
```quasar
# Triângulo com vértices
star A = [0, 0]
star B = [5, 0]
star C = [2, 4]

star lado_AB = math.distancia_pontos(A, B)
star area_triangulo = math.area_triangulo(A, B, C)
star centro = math.ponto_medio(A, C)

emit "Lado AB: " + str(lado_AB)
emit "Área: " + str(area_triangulo)
emit "Ponto médio AC: " + str(centro)
```

## Complexidade Computacional

| Função | Complexidade | Observações |
|--------|-------------|-------------|
| `derivada_numerica` | O(1) | Duas avaliações da função |
| `integral_numerica` | O(n) | n subdivisões |
| `multiplicar_matrizes` | O(n³) | Para matrizes n×n |
| `determinante_2x2` | O(1) | Apenas para 2×2 |
| `distancia_pontos` | O(1) | Fórmula direta |
| `fatorial` | O(n) | Recursivo |
| `potencia` | O(n) | Para expoentes inteiros |

## Limitações e Considerações

1. **Precisão Numérica**: Derivadas e integrais são aproximações
2. **Matrizes**: Implementação atual limitada a operações básicas
3. **Trigonometria**: Função cos() usa aproximação de Taylor (10 termos)
4. **Performance**: Funções recursivas podem ter limitações para valores grandes

## Desenvolvimento Futuro

- [ ] Implementar determinante para matrizes n×n
- [ ] Adicionar mais funções trigonométricas (sin, tan)
- [ ] Melhorar precisão das aproximações numéricas
- [ ] Implementar decomposição LU para sistemas lineares
- [ ] Adicionar funções de otimização numérica