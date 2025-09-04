# Testes de Strings - Linguagem Quasar

# Declaração de strings
simple_string = "Olá Mundo"
single_quoted = 'Texto em aspas simples'
empty_string = ""

emit simple_string
emit single_quoted
emit empty_string

# Concatenação de strings
greeting = "Olá" + " " + "Mundo"
name = "Quasar"
welcome_msg = "Bem-vindo ao " + name
emit greeting
emit welcome_msg

# Interpolação de strings
user_name = "João"
age = 25
city = "São Paulo"
interpolated = "Olá, {user_name}! Você tem {age} anos e mora em {city}."
emit interpolated

# Interpolação com expressões
num1 = 10
num2 = 20
math_result = "A soma de {num1} e {num2} é {num1 + num2}."
emit math_result

# Interpolação com propriedades de objeto
user = {"nome": "Maria", "profissao": "Desenvolvedora"}
profile = "Nome: {user.nome}, Profissão: {user.profissao}"
emit profile

# Métodos básicos de string
text = "  HELLO world  "
emit "Original:", text
emit "Comprimento:", length(text)
emit "Maiúsculas:", upper(text)
emit "Minúsculas:", lower(text)
emit "Sem espaços:", trim(text)

# Replace (substituir)
phrase = "O gato subiu no telhado"
replaced = replace(phrase, "gato", "cachorro")
emit "Original:", phrase
emit "Substituído:", replaced

# Split (dividir em lista)
csv_data = "maçã,banana,laranja,uva"
fruits = split(csv_data, ",")
emit "CSV:", csv_data
emit "Lista de frutas:", fruits

# Strings multilinha
multiline_text = """
Esta é uma string multilinha
que pode conter várias linhas
e preserva a formatação.
Útil para documentação e templates.
"""
emit multiline_text

# Strings multilinha com interpolação
title = "Relatório Mensal"
month = "Janeiro"
year = 2024
report = """
========================================
{title}
========================================

Mês: {month}
Ano: {year}

Este relatório contém informações
importantes sobre o período.
========================================
"""
emit report

# Caracteres especiais
special_chars = "Linha 1\nLinha 2\tTabulação\nAspas: \"Texto entre aspas\""
emit special_chars

# Testes de métodos avançados
sentence = "O Quasar é uma linguagem incrível"
emit "Substring:", substring(sentence, 2, 8)
emit "Caractere na posição 5:", charAt(sentence, 5)
emit "Índice de 'uma':", indexOf(sentence, "uma")

# Teste de startsWith e endsWith
text_check = "Programação em Quasar"
emit "Começa com 'Prog':", startsWith(text_check, "Prog")
emit "Termina com 'sar':", endsWith(text_check, "sar")

# Padding
short_text = "123"
emit "PadStart:", padStart(short_text, 6, "0")
emit "PadEnd:", padEnd(short_text, 6, "*")

# Teste de busca
search_text = "Quasar é fantástico e Quasar é rápido"
emit "Primeira ocorrência de 'Quasar':", find(search_text, "Quasar")

# Teste de caracteres
char_test = "A"
emit "Código do caractere 'A':", charCode(char_test)
emit "Caractere do código 66:", charFromCode(66)
emit "'A' é letra?", isAlpha(char_test)
emit "'5' é dígito?", isDigit("5")
emit "'A' é alfanumérico?", isAlphaNum(char_test)
emit "' ' é espaço em branco?", isWhitespace(" ")
emit "'A' é maiúscula?", isUpper(char_test)
emit "'a' é minúscula?", isLower("a")

emit "=== Testes de String Concluídos ==="