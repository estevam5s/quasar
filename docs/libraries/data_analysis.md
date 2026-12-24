# 📊 BIBLIOTECA DE ANÁLISE DE DADOS

## Visão Geral
A biblioteca `DataAnalysis` fornece ferramentas completas para análise estatística, visualização e processamento de dados, incluindo estatística descritiva, correlação, regressão, séries temporais e testes estatísticos.

## Como Usar
```quasar
import DataAnalysis from "src/libraries/data_analysis.qsr"

star analise = new DataAnalysis()
star dados = [12, 15, 18, 20, 22, 25, 28, 30, 33, 35]
star resultado = analise.gerar_relatorio_completo(dados, "Vendas Mensais")
```

## Módulos Disponíveis

### 📈 Estatística Descritiva

#### `media(dados)`
Calcula a média aritmética do conjunto de dados.

**Fórmula:** μ = Σx / n

**Exemplo:**
```quasar
star dados = [10, 20, 30, 40, 50]
star media_valor = analise.media(dados)
# Resultado: 30.0
```

#### `mediana(dados)`
Calcula a mediana (valor central) do conjunto.

**Exemplo:**
```quasar
star dados = [1, 3, 3, 6, 7, 8, 9]
star mediana_valor = analise.mediana(dados)
# Resultado: 6 (valor do meio)
```

#### `moda(dados)`
Encontra o valor mais frequente nos dados.

**Retorna:**
- `valor`: O valor da moda
- `frequencia`: Quantas vezes aparece

**Exemplo:**
```quasar
star dados = [1, 2, 2, 3, 4, 2, 5]
star moda_info = analise.moda(dados)
# Resultado: {"valor": 2, "frequencia": 3}
```

#### `variancia(dados)`
Calcula a variância populacional dos dados.

**Fórmula:** σ² = Σ(x - μ)² / n

**Exemplo:**
```quasar
star dados = [2, 4, 4, 4, 5, 5, 7, 9]
star var = analise.variancia(dados)
```

#### `desvio_padrao(dados)`
Calcula o desvio padrão (raiz da variância).

**Fórmula:** σ = √(variância)

#### `coeficiente_variacao(dados)`
Calcula o coeficiente de variação em percentual.

**Fórmula:** CV = (σ / μ) × 100%
**Uso:** Comparar dispersão entre datasets com médias diferentes

#### `quartis(dados)`
Calcula os quartis Q1, Q2 (mediana) e Q3.

**Retorna:**
```quasar
{
    "Q1": valor_25_percentil,
    "Q2": mediana,
    "Q3": valor_75_percentil
}
```

#### `amplitude(dados)`
Calcula valores mínimo, máximo e amplitude.

**Retorna:**
```quasar
{
    "min": valor_minimo,
    "max": valor_maximo, 
    "amplitude": max - min
}
```

### 📊 Correlação e Regressão

#### `correlacao_pearson(x, y)`
Calcula a correlação linear de Pearson entre duas variáveis.

**Fórmula:** r = Σ[(xi - x̄)(yi - ȳ)] / √[Σ(xi - x̄)² × Σ(yi - ȳ)²]

**Retorna:**
- `correlacao`: Valor entre -1 e 1
- `interpretacao`: Texto explicativo da força da correlação

**Interpretação:**
- |r| < 0.1: Correlação muito fraca
- |r| < 0.3: Correlação fraca  
- |r| < 0.7: Correlação moderada
- |r| < 0.9: Correlação forte
- |r| ≥ 0.9: Correlação muito forte

**Exemplo:**
```quasar
star x = [1, 2, 3, 4, 5]
star y = [2, 4, 6, 8, 10]  # Correlação perfeita
star corr = analise.correlacao_pearson(x, y)

emit "Correlação: " + str(corr["correlacao"])
emit "Interpretação: " + corr["interpretacao"]
```

#### `regressao_linear(x, y)`
Calcula regressão linear simples (y = a + bx).

**Retorna:**
- `a`: Intercepto da reta
- `b`: Coeficiente angular (slope)
- `equacao`: String da equação
- `r_quadrado`: Coeficiente de determinação (R²)

**Exemplo:**
```quasar
star x = [1, 2, 3, 4, 5]
star y = [2.1, 3.9, 6.1, 7.8, 10.2]

star regressao = analise.regressao_linear(x, y)
emit "Equação: " + regressao["equacao"]
emit "R²: " + str(regressao["r_quadrado"])
```

### ⏰ Análise de Séries Temporais

#### `media_movel(dados, janela)`
Calcula médias móveis para suavizar séries temporais.

**Parâmetros:**
- `dados`: Série temporal
- `janela`: Tamanho da janela móvel

**Uso:** Identificar tendências, remover ruído

**Exemplo:**
```quasar
star vendas = [100, 110, 105, 120, 115, 125, 130, 135]
star media_3 = analise.media_movel(vendas, 3)
# Suaviza usando janela de 3 períodos
```

#### `tendencia_linear(dados)`
Identifica tendência linear nos dados temporais.

**Retorna:** Resultado da regressão linear onde x são os períodos

**Exemplo:**
```quasar
star dados_temporais = [10, 12, 11, 15, 14, 18, 19, 22]
star tendencia = analise.tendencia_linear(dados_temporais)

nebula tendencia["b"] > 0:
    emit "Tendência crescente"
comet:
    emit "Tendência decrescente"
```

#### `sazonalidade(dados, periodo)`
Analisa padrões sazonais nos dados.

**Parâmetros:**
- `dados`: Série temporal
- `periodo`: Tamanho do ciclo sazonal (ex: 12 para mensal, 4 para trimestral)

**Retorna:** Médias sazonais para cada posição do ciclo

**Exemplo:**
```quasar
# Dados mensais por 2 anos (24 meses)
star vendas_mensais = [100, 120, 110, 95, 105, 115, 125, 140, 130, 115, 120, 135,
                       105, 125, 115, 100, 110, 120, 130, 145, 135, 120, 125, 140]

star sazonais = analise.sazonalidade(vendas_mensais, 12)
# Identifica padrão sazonal mensal
```

### 🔬 Testes Estatísticos

#### `teste_normalidade(dados)`
Testa se os dados seguem distribuição normal.

**Método:** Análise de assimetria e curtose
**Critério:** |assimetria| < 1 AND |curtose| < 1

**Retorna:**
- `normal`: true/false
- `assimetria`: Medida de assimetria
- `curtose`: Excesso de curtose
- `interpretacao`: Texto explicativo

**Exemplo:**
```quasar
star dados = [12, 15, 18, 20, 22, 25, 28, 30, 33, 35]
star normalidade = analise.teste_normalidade(dados)

emit "É normal? " + str(normalidade["normal"])
emit "Assimetria: " + str(normalidade["assimetria"])
```

#### `outliers_iqr(dados)`
Detecta outliers usando método IQR (Interquartile Range).

**Método:** Valores fora de [Q1 - 1.5×IQR, Q3 + 1.5×IQR]

**Retorna:**
- `outliers`: Array com outliers detectados
- `dados_limpos`: Array sem outliers
- `limite_inferior`: Limite inferior
- `limite_superior`: Limite superior

**Exemplo:**
```quasar
star dados = [1, 2, 3, 4, 5, 100]  # 100 é outlier
star analise_outliers = analise.outliers_iqr(dados)

emit "Outliers encontrados: " + str(analise_outliers["outliers"])
emit "Dados limpos: " + str(analise_outliers["dados_limpos"])
```

### 📋 Relatório Completo

#### `gerar_relatorio_completo(dados, nome_dataset)`
Gera análise estatística completa dos dados.

**Inclui:**
- Estatísticas descritivas básicas
- Testes de normalidade
- Detecção de outliers
- Visualização textual

**Exemplo:**
```quasar
star vendas = [45, 52, 38, 61, 49, 55, 44, 58, 50, 47]
star relatorio = analise.gerar_relatorio_completo(vendas, "Vendas Semanais")

# Imprime relatório formatado e retorna dados estruturados
```

**Saída Típica:**
```
📊 RELATÓRIO DE ANÁLISE DE DADOS: Vendas Semanais
==================================================
📈 ESTATÍSTICAS DESCRITIVAS:
  • Tamanho da amostra: 10
  • Média: 49.9
  • Mediana: 50.5
  • Moda: 45 (freq: 1)
  • Desvio padrão: 6.12
  • Amplitude: 23
  • Q1: 46.25
  • Q2 (Mediana): 50.5  
  • Q3: 55.75

📐 TESTES ESTATÍSTICOS:
  • Normalidade: Distribuição aproximadamente normal
  • Assimetria: -0.15
  • Curtose: 0.23

🎯 DETECÇÃO DE OUTLIERS:
  • Outliers encontrados: 0
  • Valores limpos: 10
```

## Funções Auxiliares

### `ordenar(dados)`
Ordena array usando Bubble Sort.

### `sqrt(x)`
Calcula raiz quadrada por aproximação iterativa.

### `abs(x)`
Valor absoluto de um número.

### `int(x)`
Converte para inteiro (truncamento).

### `has(obj, key)`
Verifica se objeto possui propriedade.

## Exemplos de Uso Completos

### Exemplo 1: Análise de Vendas
```quasar
import DataAnalysis from "src/libraries/data_analysis.qsr"

star analise = new DataAnalysis()

# Dados de vendas trimestrais
star vendas = [120, 135, 128, 142, 155, 148, 162, 170, 165, 178, 185, 192]

emit "🔍 ANÁLISE DE VENDAS TRIMESTRAIS"
emit "=" * 40

# Estatísticas básicas
star media_vendas = analise.media(vendas)
star mediana_vendas = analise.mediana(vendas)
star desvio = analise.desvio_padrao(vendas)

emit "Média de vendas: " + str(media_vendas)
emit "Mediana: " + str(mediana_vendas)  
emit "Desvio padrão: " + str(desvio)

# Análise de tendência
star tendencia = analise.tendencia_linear(vendas)
emit "Tendência: " + tendencia["equacao"]
emit "R²: " + str(tendencia["r_quadrado"])

# Média móvel (suavização)
star mm3 = analise.media_movel(vendas, 3)
emit "Média móvel (3 períodos): " + str(mm3)
```

### Exemplo 2: Correlação entre Variáveis
```quasar
# Análise de correlação: gastos em propaganda vs vendas
star propaganda = [1000, 1500, 2000, 2500, 3000, 3500, 4000]
star vendas = [50, 65, 78, 85, 95, 102, 115]

star correlacao = analise.correlacao_pearson(propaganda, vendas)
star regressao = analise.regressao_linear(propaganda, vendas)

emit "📊 ANÁLISE DE CORRELAÇÃO"
emit "Correlação: " + str(correlacao["correlacao"])
emit "Interpretação: " + correlacao["interpretacao"]
emit ""
emit "📈 REGRESSÃO LINEAR"
emit "Equação: " + regressao["equacao"]
emit "R² (explicação): " + str(regressao["r_quadrado"] * 100) + "%"

# Previsão usando o modelo
star novo_gasto = 4500
star previsao = regressao["a"] + regressao["b"] * novo_gasto
emit "Previsão para gasto R$4500: " + str(previsao) + " vendas"
```

### Exemplo 3: Análise de Qualidade
```quasar
# Dados de controle de qualidade
star medicoes = [98.2, 99.1, 100.5, 99.8, 101.2, 98.9, 99.5, 100.1, 99.3, 98.7,
                 99.9, 100.3, 99.4, 98.8, 99.7, 100.0, 99.2, 98.5, 99.8, 100.4]

emit "🔬 ANÁLISE DE CONTROLE DE QUALIDADE"

# Teste de normalidade (importante para controle estatístico)
star normalidade = analise.teste_normalidade(medicoes)
emit "Distribuição normal? " + str(normalidade["normal"])

# Detecção de outliers (valores fora do padrão)
star outliers = analise.outliers_iqr(medicoes)
emit "Outliers detectados: " + str(length(outliers["outliers"]))

nebula length(outliers["outliers"]) > 0:
    emit "Valores anômalos: " + str(outliers["outliers"])
    emit "Investigar causas especiais!"

# Limites de controle estatístico (±3σ)
star media_proc = analise.media(medicoes)
star desvio_proc = analise.desvio_padrao(medicoes)
star lsc = media_proc + 3 * desvio_proc  # Limite Superior de Controle
star lic = media_proc - 3 * desvio_proc  # Limite Inferior de Controle

emit "Média do processo: " + str(media_proc)
emit "Limites de controle: [" + str(lic) + ", " + str(lsc) + "]"
```

### Exemplo 4: Análise Temporal Completa
```quasar
# Dados de tráfego web por semana (2 anos = 104 semanas)
star trafego = [1200, 1180, 1250, 1300, 1280, 1350, 1400, 1380, 1450, 1500,
                1480, 1520, 1580, 1550, 1600, 1650, 1620, 1680, 1720, 1700]

emit "📅 ANÁLISE TEMPORAL DE TRÁFEGO WEB"

# Tendência de crescimento
star tendencia = analise.tendencia_linear(trafego)
star crescimento_semanal = tendencia["b"]

emit "Crescimento semanal médio: " + str(crescimento_semanal) + " visitantes"

nebula crescimento_semanal > 0:
    star crescimento_anual = crescimento_semanal * 52
    emit "Projeção de crescimento anual: " + str(crescimento_anual)

# Suavização para identificar padrões
star mm4 = analise.media_movel(trafego, 4)  # Média móvel mensal
emit "Tendência suavizada (4 semanas): " + str(mm4[length(mm4)-1])

# Volatilidade
star cv = analise.coeficiente_variacao(trafego)
emit "Coeficiente de variação: " + str(cv) + "%"

nebula cv < 10:
    emit "Tráfego estável"
nebula cv < 20:
    emit "Tráfego moderadamente variável"
comet:
    emit "Tráfego altamente volátil"
```

## Aplicações por Setor

### 📈 Financeiro
- Análise de retorno de investimentos
- Cálculo de volatilidade (desvio padrão)
- Correlação entre ativos
- Detecção de anomalias em transações

### 🏭 Industrial  
- Controle estatístico de processos
- Análise de capacidade
- Detecção de defeitos (outliers)
- Otimização de qualidade

### 📊 Marketing
- Análise de campanhas publicitárias
- Correlação entre gastos e vendas
- Segmentação de clientes
- Previsão de demanda

### 🏥 Saúde
- Análise de dados clínicos
- Testes de eficácia
- Controle de qualidade laboratorial
- Epidemiologia básica

## Interpretação Estatística

### Correlação de Pearson
| Valor |r| | Interpretação |
|--------|--------------|
| 0.00 - 0.10 | Muito fraca |
| 0.10 - 0.30 | Fraca |
| 0.30 - 0.70 | Moderada |
| 0.70 - 0.90 | Forte |
| 0.90 - 1.00 | Muito forte |

### Coeficiente de Variação
| CV | Interpretação |
|----|--------------| 
| < 15% | Baixa variabilidade |
| 15% - 30% | Média variabilidade |
| > 30% | Alta variabilidade |

### R² (Coeficiente de Determinação)
| R² | Explicação |
|----|------------|
| > 0.7 | Boa explicação |
| 0.5 - 0.7 | Explicação moderada |
| < 0.5 | Explicação fraca |

## Limitações e Considerações

### 📊 Estatística Descritiva
- **Outliers**: Podem distorcer média e desvio padrão
- **Distribuição**: Mediana é mais robusta que média
- **Tamanho da amostra**: Amostras pequenas têm maior variabilidade

### 🔗 Correlação e Regressão
- **Correlação ≠ Causalidade**: Alta correlação não implica causa
- **Linearidade**: Correlação de Pearson assume relação linear
- **Outliers**: Podem influenciar fortemente a correlação

### ⏰ Séries Temporais
- **Estacionariedade**: Análise assume dados estacionários
- **Autocorrelação**: Não considera dependência temporal
- **Sazonalidade**: Implementação básica, não remove tendência

### 🔬 Testes Estatísticos
- **Normalidade**: Teste simplificado, não formal
- **Outliers**: Método IQR é um entre vários disponíveis
- **Significância**: Não calcula p-valores

## Desenvolvimento Futuro

### Funcionalidades Planejadas
- [ ] Testes de hipóteses formais (t-test, chi-square)
- [ ] Análise multivariada (PCA, clustering)
- [ ] Modelos de séries temporais (ARIMA)
- [ ] Regressão múltipla e polinomial
- [ ] Intervalos de confiança
- [ ] Distribuições estatísticas (normal, t, F)
- [ ] Análise de sobrevivência
- [ ] Bootstrap e métodos de reamostragem

### Melhorias Técnicas
- [ ] Otimização de algoritmos para big data
- [ ] Visualização gráfica dos resultados
- [ ] Export para formatos padrão (CSV, JSON)
- [ ] Integração com banco de dados
- [ ] Tratamento automático de dados faltantes
- [ ] Validação cruzada para modelos