# 📚 DOCUMENTAÇÃO DAS BIBLIOTECAS QUASAR

## Visão Geral
Este diretório contém a documentação completa das bibliotecas avançadas implementadas para a linguagem Quasar, fornecendo funcionalidades de matemática, algoritmos e análise de dados de nível profissional.

## 🗂️ Índice de Bibliotecas

### 🧮 [Matemática Avançada](advanced_math.md)
**Arquivo:** `src/libraries/advanced_math.qsr`

Funções matemáticas de nível superior incluindo:
- **Cálculo Diferencial**: Derivadas e integrais numéricas
- **Álgebra Linear**: Operações com matrizes, determinantes  
- **Geometria Analítica**: Distâncias, áreas, pontos médios
- **Trigonometria**: Conversões e lei dos cossenos
- **Sequências e Séries**: PA, PG e suas somas
- **Estatística Matemática**: Combinações, permutações, médias

### 🔢 [Algoritmos](algorithms.md)
**Arquivo:** `src/libraries/algorithms.qsr`

Implementações clássicas de algoritmos com análise de complexidade:
- **Ordenação**: Bubble Sort, Quick Sort, Merge Sort
- **Busca**: Linear e Binária com contadores
- **Grafos**: BFS, DFS para análise de conectividade
- **Clássicos**: Fibonacci, Torre de Hanói
- **Análise**: Medição de performance e comparação

### 📊 [Análise de Dados](data_analysis.md) 
**Arquivo:** `src/libraries/data_analysis.qsr`

Ferramentas completas para análise estatística:
- **Estatística Descritiva**: Média, mediana, moda, desvios
- **Correlação**: Pearson com interpretação automática
- **Regressão**: Linear simples com R²
- **Séries Temporais**: Tendência, sazonalidade, médias móveis
- **Testes**: Normalidade, detecção de outliers
- **Relatórios**: Análise automatizada completa

## 🚀 Instalação e Uso

### Estrutura de Diretórios
```
Quasar/
├── src/
│   ├── libraries/           # Bibliotecas principais
│   │   ├── advanced_math.qsr
│   │   ├── algorithms.qsr
│   │   └── data_analysis.qsr
│   └── modules/            # Módulos auxiliares
├── examples/
│   └── math_utils.qsr      # Utilitários matemáticos
└── docs/
    └── libraries/          # Esta documentação
```

### Como Importar
```quasar
# Importar bibliotecas (sintaxe conceitual)
import AdvancedMath from "src/libraries/advanced_math.qsr"
import Algorithms from "src/libraries/algorithms.qsr"  
import DataAnalysis from "src/libraries/data_analysis.qsr"

# Instanciar classes
star math = new AdvancedMath()
star alg = new Algorithms()
star analise = new DataAnalysis()
```

### Exemplo de Uso Integrado
```quasar
# Análise matemática completa de dataset
star dados = [12, 15, 18, 20, 22, 25, 28, 30, 33, 35]

# 1. Análise estatística descritiva
star relatorio = analise.gerar_relatorio_completo(dados, "Vendas")

# 2. Regressão para encontrar tendência
star x = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]  # Períodos
star regressao = analise.regressao_linear(x, dados)

# 3. Análise de algoritmos para otimização
star algoritmos = [
    {"nome": "bubble", "funcao": alg.bubble_sort},
    {"nome": "quick", "funcao": alg.quick_sort}
]
star comparacao = alg.comparar_algoritmos(algoritmos, 100)

# 4. Cálculos matemáticos avançados
orbit vendas_func(x):
    return regressao["a"] + regressao["b"] * x

star taxa_crescimento = math.derivada_numerica(vendas_func, 5, 0.001)
star area_total = math.integral_numerica(vendas_func, 1, 10, 1000)

emit "Taxa de crescimento no período 5: " + str(taxa_crescimento)
emit "Área sob a curva: " + str(area_total)
```

## 📊 Comparação de Funcionalidades

| Recurso | Math | Algorithms | DataAnalysis |
|---------|------|------------|--------------|
| **Complexidade** | Alta | Média-Alta | Média |
| **Casos de Uso** | Cálculo científico | Otimização | Análise estatística |
| **Performance** | O(1) - O(n) | O(1) - O(2ⁿ) | O(n) - O(n²) |
| **Dependências** | Nenhuma | Nenhuma | Nenhuma |
| **Visualização** | ❌ | Textual | Relatórios |
| **Precisão** | Aproximada | Exata | Estatística |

## 🎯 Casos de Uso por Setor

### 🏦 Financeiro
```quasar
# Análise de portfolio de investimentos
star retornos = [0.05, 0.08, -0.02, 0.12, 0.06]

star media_retorno = analise.media(retornos)
star risco = analise.desvio_padrao(retornos)
star sharpe_ratio = media_retorno / risco

emit "Retorno médio: " + str(media_retorno * 100) + "%"
emit "Risco (volatilidade): " + str(risco * 100) + "%"
emit "Sharpe Ratio: " + str(sharpe_ratio)
```

### 🏭 Industrial
```quasar
# Controle de qualidade de processo
star medicoes = [99.8, 100.1, 99.9, 100.3, 99.7]

star controle = analise.gerar_relatorio_completo(medicoes, "Processo A")
star outliers = analise.outliers_iqr(medicoes)

nebula length(outliers["outliers"]) > 0:
    emit "ALERTA: Processo fora de controle!"
    emit "Valores anômalos: " + str(outliers["outliers"])
```

### 📈 Marketing  
```quasar
# Otimização de campanhas publicitárias
star gastos = [1000, 2000, 3000, 4000, 5000]
star conversoes = [50, 85, 110, 130, 155]

star correlacao = analise.correlacao_pearson(gastos, conversoes)
star modelo = analise.regressao_linear(gastos, conversoes)

emit "Correlação: " + correlacao["interpretacao"] 
emit "ROI previsto: " + modelo["equacao"]

# Previsão para novo gasto
star novo_gasto = 3500
star previsao = modelo["a"] + modelo["b"] * novo_gasto
emit "Conversões esperadas: " + str(previsao)
```

### 🔬 Pesquisa Científica
```quasar
# Análise de experimento com regressão polinomial simulada
star temperatura = [10, 15, 20, 25, 30]
star velocidade = [2.3, 4.1, 6.8, 9.2, 12.1]

# Função quadrática estimada
orbit modelo_temp(t):
    return 0.1 * t * t + 0.05 * t - 0.8

# Análise matemática do modelo
star derivada_25C = math.derivada_numerica(modelo_temp, 25, 0.1)
star area_10_30 = math.integral_numerica(modelo_temp, 10, 30, 100)

emit "Taxa de variação a 25°C: " + str(derivada_25C)
emit "Velocidade média (integral): " + str(area_10_30 / 20)
```

## 🔧 Funcionalidades Avançadas

### Análise de Complexidade Algorítmica
```quasar
# Benchmark de algoritmos com diferentes tamanhos
star tamanhos = [100, 500, 1000, 2000]
star bubble_analise = alg.analisar_complexidade(alg.bubble_sort, tamanhos)
star quick_analise = alg.analisar_complexidade(alg.quick_sort, tamanhos)

# Comparação de crescimento
emit "COMPARAÇÃO DE CRESCIMENTO:"
emit "Tamanho\tBubble\tQuick\tRatio"

star i = 0
void i < length(tamanhos):
    star n = tamanhos[i]
    star bubble_ops = bubble_analise[i]["operacoes"]
    star quick_ops = quick_analise[i]["operacoes"]
    star ratio = bubble_ops / quick_ops
    
    emit str(n) + "\t" + str(bubble_ops) + "\t" + str(quick_ops) + "\t" + str(ratio)
    i = i + 1
```

### Análise Multidimensional
```quasar
# Análise de correlação múltipla (conceitual)
star vendas = [100, 120, 110, 140, 130]
star propaganda = [10, 15, 12, 18, 16] 
star preco = [50, 45, 52, 42, 48]

star corr_vendas_prop = analise.correlacao_pearson(vendas, propaganda)
star corr_vendas_preco = analise.correlacao_pearson(vendas, preco)
star corr_prop_preco = analise.correlacao_pearson(propaganda, preco)

emit "Vendas x Propaganda: " + str(corr_vendas_prop["correlacao"])
emit "Vendas x Preço: " + str(corr_vendas_preco["correlacao"])
emit "Propaganda x Preço: " + str(corr_prop_preco["correlacao"])
```

### Otimização Numérica
```quasar
# Encontrar mínimo de função usando derivadas
orbit funcao_custo(x):
    return x * x - 4 * x + 5  # Parábola com mínimo em x = 2

# Método da bissecção simplificado
star x = 0
void abs(math.derivada_numerica(funcao_custo, x, 0.001)) > 0.01:
    star derivada = math.derivada_numerica(funcao_custo, x, 0.001)
    x = x - derivada * 0.1  # Passo fixo (não é Newton-Raphson real)

emit "Mínimo encontrado em x = " + str(x)
emit "Valor mínimo = " + str(funcao_custo(x))
```

## 📚 Recursos Educacionais

### Complexidade Algorítmica na Prática
```quasar
# Demonstrar diferença entre O(n) e O(n²)
star dados_pequenos = alg.gerar_array_aleatorio(10)
star dados_grandes = alg.gerar_array_aleatorio(100)

emit "📊 ANÁLISE DE COMPLEXIDADE:"
emit "Array 10 elementos:"
star resultado_10 = alg.bubble_sort(dados_pequenos)
emit "  Bubble Sort: " + str(resultado_10["comparacoes"]) + " comparações"

emit "Array 100 elementos:"  
star resultado_100 = alg.bubble_sort(dados_grandes)
emit "  Bubble Sort: " + str(resultado_100["comparacoes"]) + " comparações"

star fator = resultado_100["comparacoes"] / resultado_10["comparacoes"]
emit "Fator de crescimento: " + str(fator) + "x"
emit "Teórico O(n²): " + str((100/10) * (100/10)) + "x"
```

### Visualização de Estatísticas
```quasar
# Criar "histograma" textual simples
orbit histograma_textual(dados, bins):
    star min_val = analise.amplitude(dados)["min"] 
    star max_val = analise.amplitude(dados)["max"]
    star bin_size = (max_val - min_val) / bins
    
    star i = 0
    void i < bins:
        star inicio = min_val + i * bin_size
        star fim = inicio + bin_size
        star count = 0
        
        star j = 0
        void j < length(dados):
            nebula dados[j] >= inicio and dados[j] < fim:
                count = count + 1
            j = j + 1
        
        star barra = ""
        star k = 0
        void k < count:
            barra = barra + "█"
            k = k + 1
            
        emit str(inicio) + "-" + str(fim) + ": " + barra
        i = i + 1

# Usar histograma
star dados_dist = [1, 1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 5]
emit "DISTRIBUIÇÃO DOS DADOS:"
histograma_textual(dados_dist, 5)
```

## ⚡ Performance e Otimização

### Medição de Performance
```quasar
# Benchmark de diferentes implementações
orbit benchmark(funcao, dados, nome):
    star inicio = now()
    star resultado = funcao(dados)
    star tempo = now() - inicio
    
    emit nome + ": " + str(tempo) + "ms"
    return {"tempo": tempo, "resultado": resultado}

star dados_teste = alg.gerar_array_aleatorio(1000)

star bench_bubble = benchmark(alg.bubble_sort, dados_teste, "Bubble Sort")
star bench_quick = benchmark(alg.quick_sort, dados_teste, "Quick Sort") 
star bench_merge = benchmark(alg.merge_sort, dados_teste, "Merge Sort")

emit "Speedup Quick vs Bubble: " + str(bench_bubble["tempo"] / bench_quick["tempo"]) + "x"
```

### Otimização de Memória
```quasar
# Comparar uso de memória conceitual
star dados_grande = alg.gerar_array_aleatorio(10000)

emit "📊 ANÁLISE DE USO DE MEMÓRIA:"
emit "Bubble Sort: O(1) - ordena no local"
emit "Quick Sort: O(log n) - pilha de recursão"  
emit "Merge Sort: O(n) - arrays temporários"

# Simular limite de memória
star limite_elementos = 50000
nebula length(dados_grande) > limite_elementos:
    emit "⚠️  Dataset muito grande para Merge Sort"
    emit "Recomendado: Quick Sort ou Heap Sort"
```

## 🛠️ Debugging e Diagnóstico

### Validação de Dados
```quasar
orbit validar_dados(dados, nome):
    nebula length(dados) == 0:
        emit "❌ ERRO: " + nome + " está vazio"
        return matter
    
    star possui_nan = matter
    star i = 0
    void i < length(dados):
        nebula type(dados[i]) != "number":
            emit "⚠️  AVISO: " + nome + " contém dados não numéricos"
            return matter
        i = i + 1
    
    emit "✅ " + nome + " validado - " + str(length(dados)) + " elementos"
    return energy

# Usar validação
star dados_suspeitos = [1, 2, "três", 4, 5]
nebula validar_dados(dados_suspeitos, "Dataset1"):
    star resultado = analise.media(dados_suspeitos)
comet:
    emit "Limpeza de dados necessária"
```

### Análise de Qualidade de Dados
```quasar
orbit avaliar_qualidade_dados(dados, nome):
    star n = length(dados)
    star completude = (n / n) * 100  # Simplificado - assumindo sem NaN
    
    star outliers = analise.outliers_iqr(dados)
    star pct_outliers = (length(outliers["outliers"]) / n) * 100
    
    star normalidade = analise.teste_normalidade(dados)
    
    emit "📋 RELATÓRIO DE QUALIDADE: " + nome
    emit "Completude: " + str(completude) + "%"
    emit "Outliers: " + str(pct_outliers) + "%"
    emit "Normalidade: " + normalidade["interpretacao"]
    
    star qualidade = "Alta"
    nebula pct_outliers > 10:
        qualidade = "Média"
    nebula pct_outliers > 20:
        qualidade = "Baixa"
        
    emit "Qualidade geral: " + qualidade
    return qualidade

# Avaliar qualidade
star dados_reais = [23, 25, 27, 24, 26, 100, 25, 24, 26, 25]  # Contém outlier
avaliar_qualidade_dados(dados_reais, "Medições Laboratoriais")
```

## 📖 Links para Documentação Detalhada

- **[📊 Análise de Dados](data_analysis.md)** - Estatística, correlação, regressão
- **[🔢 Algoritmos](algorithms.md)** - Ordenação, busca, grafos e complexidade  
- **[🧮 Matemática Avançada](advanced_math.md)** - Cálculo, álgebra, geometria

## 🤝 Contribuição

Para contribuir com novas funcionalidades:

1. Siga os padrões de nomenclatura Quasar (`orbit`, `star`, `nebula`)
2. Inclua análise de complexidade quando aplicável
3. Adicione exemplos de uso na documentação
4. Implemente testes de validação
5. Considere casos extremos (arrays vazios, valores negativos)

## 📝 Changelog

### v1.0.0 (Atual)
- ✅ Implementação completa das três bibliotecas principais
- ✅ Documentação detalhada com exemplos
- ✅ Análise de complexidade para algoritmos
- ✅ Validação e tratamento de erros básico
- ✅ Integração entre bibliotecas

### Próximas Versões
- 📋 Testes automatizados
- 📋 Visualização gráfica
- 📋 Otimizações de performance
- 📋 Integração com banco de dados
- 📋 APIs REST para acesso remoto

## 📞 Suporte

Para dúvidas, problemas ou sugestões sobre as bibliotecas, consulte:
- Esta documentação para referência das APIs
- Os arquivos de exemplo em `examples/`
- Os comentários no código fonte em `src/libraries/`

---

**Desenvolvido para a Linguagem Quasar** 🌟  
*Análise de dados e computação científica de alto nível*