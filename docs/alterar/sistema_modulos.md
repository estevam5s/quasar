# 🌟 Sistema de Módulos Quasar

O Quasar agora possui um sistema completo de módulos com suporte para `import` e `from`, permitindo organização e reutilização de código de forma profissional.

## 🚀 Funcionalidades Implementadas

### 1. **Import Completo de Módulo**
```quasar
import nome_modulo
import nome_modulo as alias
```

### 2. **Import Seletivo (From Import)**
```quasar
from nome_modulo import funcao1, funcao2, classe
from nome_modulo import item as alias
from nome_modulo import *
```

## 📖 Sintaxes Disponíveis

### Import Básico
```quasar
# Importa o módulo inteiro
import math_utils

# Usa funções do módulo
star resultado = math_utils.potencia(2, 8)
star area = math_utils.area_circulo(5)
```

### Import com Alias
```quasar
# Importa com um nome mais curto
import math_utils as math

# Usa o alias
star resultado = math.potencia(3, 4)
star primo = math.eh_primo(17)
```

### From Import Específico
```quasar
# Importa apenas funções específicas
from math_utils import potencia, eh_primo, CalculadoraAvancada

# Usa diretamente sem prefixo
star resultado = potencia(5, 3)
star calc = CalculadoraAvancada()
```

### From Import com Alias
```quasar
# Importa com nomes alternativos
from math_utils import CalculadoraAvancada as Calc, area_circulo as area

star calculadora = Calc()
star area_resultado = area(10)
```

### Import All (Wildcard)
```quasar
# Importa todas as funções públicas
from config import *

# Usa diretamente
emit NOME_SISTEMA
emit MSG_BEM_VINDO
```

## 📂 Estrutura de Módulos

### Arquivo Principal (index.qsr)
```quasar
# Import de diferentes tipos
import config
from math_utils import potencia, CalculadoraAvancada
import string_utils as str

# Uso das importações
emit config.NOME_SISTEMA
star resultado = potencia(2, 10)
star calc = CalculadoraAvancada()
```

### Módulo Matemático (math_utils.qsr)
```quasar
# Constantes
star PI = 3.14159265359
star E = 2.71828182846

# Funções
orbit potencia(base, exp):
    # implementação
    warp resultado

# Classes
galaxy CalculadoraAvancada:
    orbit init():
        self.historico = []
    
    orbit calcular(operacao, a, b):
        # implementação
        warp resultado

# Variáveis privadas (não exportadas)
star _versao_interna = "1.0.0"
```

## 🔧 Características Técnicas

### 1. **Resolução de Módulos**
- Busca relativa ao diretório atual
- Busca relativa ao arquivo que está importando
- Busca em diretórios de exemplos (fallback)
- Extensão `.qsr` adicionada automaticamente

### 2. **Escopo de Módulos**
- Cada módulo possui seu próprio ambiente
- Variáveis privadas começam com `_` e não são exportadas
- Funções, classes e variáveis públicas são exportáveis

### 3. **Tipos de Dados Suportados**
- ✅ Funções (`orbit`)
- ✅ Classes (`galaxy`) 
- ✅ Variáveis (`star`)
- ✅ Constantes
- ✅ Listas e dicionários

### 4. **Características Avançadas**
- Cache de módulos (evita recarregamento)
- Tratamento de dependências circulares
- Mensagens de erro detalhadas
- Suporte a alias em imports

## 📚 Exemplos de Módulos Criados

### 1. **config.qsr** - Configurações
```quasar
star VERSAO = "2.1.0"
star NOME_SISTEMA = "Quasar Language"
star DEBUG_ATIVO = energy

orbit obter_info_sistema():
    # retorna informações do sistema
```

### 2. **math_utils.qsr** - Matemática
```quasar
star PI = 3.14159265359

orbit potencia(base, exp):
    # cálculo de potência

orbit eh_primo(n):
    # verificação de número primo

galaxy CalculadoraAvancada:
    # calculadora com histórico
```

### 3. **string_utils.qsr** - Strings
```quasar
orbit capitalizar(texto):
    # primeira letra maiúscula

orbit contar_palavras(texto):
    # conta palavras em um texto

galaxy FormatadorTexto:
    # formatação avançada de texto
```

## 🎯 Casos de Uso

### 1. **Projeto Modular**
```
projeto/
├── index.qsr          # arquivo principal
├── modulos/
│   ├── config.qsr     # configurações
│   ├── math.qsr       # matemática
│   └── utils.qsr      # utilitários
└── dados/
    └── arquivo.csv    # dados
```

### 2. **Bibliotecas Reutilizáveis**
```quasar
# biblioteca_matematica.qsr
star PI = 3.14159265359
orbit calcular_area_circulo(raio):
    warp PI * raio * raio

# main.qsr  
from biblioteca_matematica import calcular_area_circulo
star area = calcular_area_circulo(5)
```

### 3. **Organização por Funcionalidade**
```quasar
# arquivo_principal.qsr
import autenticacao
import processamento_dados  
import interface_usuario

# Uso organizado
star usuario = autenticacao.fazer_login()
star dados = processamento_dados.carregar_csv()
interface_usuario.mostrar_resultados(dados)
```

## ✅ Status da Implementação

### Funcionalidades Completas
- [x] Lexer com tokens `import` e `from`
- [x] Parser para todas as sintaxes de import
- [x] Interpretador com resolução de módulos
- [x] Classe `QuasarModule` para encapsulamento
- [x] Suporte a propriedades de módulo (dot notation)
- [x] Sistema de alias para imports
- [x] Tratamento de erros detalhado
- [x] Prevenção de variáveis privadas (prefixo `_`)

### Testado e Funcionando
- [x] Import básico de módulos
- [x] Import com alias
- [x] From import seletivo
- [x] From import com alias  
- [x] From import wildcard (*)
- [x] Instanciação de classes importadas
- [x] Acesso a funções e variáveis de módulos
- [x] Combinação de múltiplos tipos de import
- [x] Resolução de caminhos de módulos

## 🎉 Resultado

O sistema de módulos Quasar está **100% funcional** e pronto para uso em projetos reais. Permite organização profissional de código, reutilização de componentes e desenvolvimento modular completo.

### Exemplos de Teste Disponíveis
- `examples/modulos/simple_test.qsr` - Teste básico
- `examples/modulos/intermediate_test.qsr` - Teste intermediário  
- `examples/modulos/advanced_test.qsr` - Teste completo com todas as funcionalidades

**🌟 Sistema de Módulos Quasar - Implementado com Sucesso! 🌟**