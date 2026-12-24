# 🌟 Strings e Números em Quasar

## 📊 Notação Científica

A linguagem Quasar agora suporta notação científica para números:

### Sintaxe
```
número[e|E][+|-]expoente
```

### Exemplos
```quasar
star pequeno = 1.5e-10      # 0.00000000015
star grande = 2.5E6         # 2500000
star negativo = -3.14e2     # -314
star positivo = 1e+5        # 100000
star decimal = 4.2e3        # 4200
```

### Casos Válidos
- `1e5` → 100000
- `1.5e10` → 15000000000
- `2E-3` → 0.002
- `-1.23e+4` → -12300
- `5.67E-2` → 0.0567

## 🔤 Escape Sequences em Strings

As strings em Quasar suportam sequências de escape completas para caracteres especiais:

### Escape Sequences Básicas
| Sequence | Descrição | Resultado |
|----------|-----------|-----------|
| `\n` | Nova linha (Line Feed) | ↵ |
| `\t` | Tab horizontal | → |
| `\r` | Retorno de carro (Carriage Return) | ← |
| `\\` | Barra invertida literal | \ |
| `\'` | Aspas simples | ' |
| `\"` | Aspas duplas | " |

### Escape Sequences Avançadas
| Sequence | Descrição | Resultado |
|----------|-----------|-----------|
| `\b` | Backspace | ← |
| `\f` | Form Feed | ⏏ |
| `\v` | Tab vertical | ↕ |
| `\0` | Caractere nulo | NULL |
| `\a` | Bell/Beep | 🔔 |

### Escape Sequences Hexadecimais
| Sequence | Descrição | Exemplo |
|----------|-----------|---------|
| `\xNN` | Caractere hexadecimal (2 dígitos) | `\x41` → 'A' |
| `\uNNNN` | Unicode (4 dígitos) | `\u0041` → 'A' |
| `\U00NNNNNN` | Unicode estendido (8 dígitos) | `\U00000041` → 'A' |

## 📝 Exemplos Práticos

### Strings com Quebras de Linha
```quasar
star poema = "Rosas são vermelhas\nVioletas são azuis\nQuasar é incrível\nE você também!"
emit poema
```

### Formatação com Tabs
```quasar
star tabela = "Nome\tIdade\tCidade\nJoão\t25\tSP\nMaria\t30\tRJ"
emit tabela
```

### Caminhos de Arquivo
```quasar
star caminho_windows = "C:\\Users\\usuario\\Documents\\arquivo.txt"
star caminho_unix = "/home/usuario/documents/arquivo.txt"
emit caminho_windows
emit caminho_unix
```

### Caracteres Especiais
```quasar
star aspas_mistas = "Ele disse: \"Olá, como você está?\""
star codigo_hex = "Letra A em hex: \x41"
star emoji_unicode = "Estrela: \u2B50"
emit aspas_mistas
emit codigo_hex
emit emoji_unicode
```

### Combinando Notação Científica e Strings
```quasar
star velocidade_luz = 3e8
star mensagem = "A velocidade da luz é: " + velocidade_luz + " m/s"
emit mensagem
```

## ⚠️ Observações Importantes

### Notação Científica
- O expoente deve conter pelo menos um dígito após 'e' ou 'E'
- Os sinais '+' e '-' são opcionais no expoente
- Tanto 'e' quanto 'E' são aceitos (case-insensitive)
- Números em notação científica são automaticamente convertidos para float

### Escape Sequences
- Sequências inválidas são tratadas literalmente
- Sequences hexadecimais devem ter exatamente 2 dígitos
- Unicode básico deve ter exatamente 4 dígitos
- Unicode estendido deve ter exatamente 8 dígitos
- Códigos Unicode inválidos geram erro

## 🚀 Casos de Uso Avançados

### Processamento de Dados Científicos
```quasar
star constante_planck = 6.626e-34
star massa_eletron = 9.109e-31
star energia = constante_planck * velocidade_luz
emit "Energia: " + energia + " J"
```

### Formatação de Texto
```quasar
star relatorio = "RELATÓRIO MENSAL\n" +
                "================\n\n" +
                "Vendas:\t\t$1.5e5\n" +
                "Lucro:\t\t$3.2e4\n" +
                "Crescimento:\t15%"
emit relatorio
```

### Manipulação de Caracteres
```quasar
star ascii_A = "\x41"
star unicode_smile = "\u263A"
star extended_emoji = "\U0001F600"
emit "ASCII: " + ascii_A
emit "Unicode: " + unicode_smile  
emit "Emoji: " + extended_emoji
```

---
*Documentação gerada para Quasar Language - Sistema de strings e números avançados*