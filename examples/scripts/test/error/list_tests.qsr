# Testes de Listas - Linguagem Quasar

# Declaração de listas
numbers = [1, 2, 3, 4, 5]
mixed_list = [1, "texto", energy, matter, 3.14]
empty_list = []

emit "Lista de números:", numbers
emit "Lista mista:", mixed_list
emit "Lista vazia:", empty_list

# Acessar elementos
emit "Primeiro elemento:", numbers[0]
emit "Último elemento:", numbers[4]
emit "Elemento na posição 2:", mixed_list[2]

# Modificar elementos
numbers[1] = 10
emit "Lista após modificar posição 1:", numbers

# Métodos básicos de lista
fruits = ["maçã", "banana", "laranja"]
emit "Lista original:", fruits
emit "Comprimento:", length(fruits)

# Push - adicionar ao final
push(fruits, "uva")
emit "Após push(uva):", fruits

push(fruits, "manga")
push(fruits, "abacaxi")
emit "Após adicionar mais frutas:", fruits

# Pop - remover último
removed = pop(fruits)
emit "Elemento removido:", removed
emit "Lista após pop:", fruits

# Insert - inserir em posição específica (simulado com append + sort)
vegetables = ["cenoura", "batata"]
emit "Vegetais originais:", vegetables
# Adiciona brócolis
push(vegetables, "brócolis")
emit "Após adicionar brócolis:", vegetables

# Remove item (simulado removendo por índice)
colors = ["vermelho", "verde", "azul", "amarelo"]
emit "Cores originais:", colors
# Remove o elemento do índice 2 (azul)
new_colors = [colors[0], colors[1], colors[3]]
colors = new_colors
emit "Após remover 'azul':", colors

# Sort - ordenar
unsorted = [3, 1, 4, 1, 5, 9, 2, 6]
emit "Lista desordenada:", unsorted
sorted_list = sort(unsorted)
emit "Lista ordenada:", sorted_list

# Ordenação de strings
words = ["zebra", "apple", "banana", "cherry"]
emit "Palavras desordenadas:", words
sorted_words = sort(words)
emit "Palavras ordenadas:", sorted_words

# Reverse - inverter
original = [1, 2, 3, 4, 5]
emit "Lista original:", original
reversed_list = reverse(original)
emit "Lista invertida:", reversed_list

# Listas multidimensionais
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
emit "Matriz 3x3:", matrix
emit "Primeira linha:", matrix[0]
emit "Elemento [1,1]:", matrix[1][1]

# Lista de listas com dados diversos
students = [
    ["João", 20, "Engenharia"],
    ["Maria", 22, "Medicina"],
    ["Pedro", 19, "Física"]
]
emit "Lista de estudantes:", students
emit "Dados de Maria:", students[1]
emit "Nome do primeiro estudante:", students[0][0]

# Iteração com for (conceitual - dependente da implementação)
# Esta seria a sintaxe desejada:
# for item in numbers {
#     emit "Item:", item
# }

# Por enquanto, simulando iteração manual
numbers_for_iteration = [10, 20, 30, 40, 50]
emit "=== Simulando iteração ==="
emit "Item 0:", numbers_for_iteration[0]
emit "Item 1:", numbers_for_iteration[1]
emit "Item 2:", numbers_for_iteration[2]
emit "Item 3:", numbers_for_iteration[3]
emit "Item 4:", numbers_for_iteration[4]

# Operações com listas usando append
list1 = [1, 2, 3]
list2 = [4, 5, 6]
emit "Lista 1:", list1
emit "Lista 2:", list2

# Concatenar listas (usando append sucessivos)
combined = list1
push(combined, list2[0])
push(combined, list2[1])
push(combined, list2[2])
emit "Listas combinadas:", combined

# List comprehensions (conceitual - sintaxe futura)
# doubled = [x * 2 for x in [1, 2, 3, 4, 5]]
# Simulando o comportamento:
original_nums = [1, 2, 3, 4, 5]
doubled = [2, 4, 6, 8, 10]
emit "Lista original:", original_nums
emit "Lista dobrada:", doubled

# Filtrar listas (conceitual)
# even_numbers = [x for x in [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] if x % 2 == 0]
# Simulando:
all_numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
even_numbers = [2, 4, 6, 8, 10]
emit "Todos os números:", all_numbers
emit "Números pares:", even_numbers

# Listas aninhadas complexas
complex_data = [
    ["produtos", ["notebook", "mouse", "teclado"]],
    ["preços", [2500.00, 50.00, 150.00]],
    ["categorias", ["hardware", "hardware", "hardware"]]
]
emit "Dados complexos:", complex_data
emit "Lista de produtos:", complex_data[0][1]
emit "Primeiro produto:", complex_data[0][1][0]

# Teste com range (se implementado)
# range_list = range(5)
# Simulando:
range_list = [0, 1, 2, 3, 4]
emit "Range de 0 a 4:", range_list

# Teste join (converter lista para string)
word_list = ["Quasar", "é", "uma", "linguagem", "poderosa"]
joined_sentence = join(word_list, " ")
emit "Lista de palavras:", word_list
emit "Frase unida:", joined_sentence

# Buscar elemento em lista (simulado)
search_list = ["apple", "banana", "cherry", "date"]
search_item = "cherry"
found_index = -1
# Simulando busca manual
if search_list[0] == search_item { found_index = 0 }
else if search_list[1] == search_item { found_index = 1 }
else if search_list[2] == search_item { found_index = 2 }
else if search_list[3] == search_item { found_index = 3 }

emit "Procurando por:", search_item
emit "Encontrado no índice:", found_index

# Estatísticas de lista
scores = [85, 92, 78, 96, 88, 79, 94]
emit "Notas:", scores
# Máximo e mínimo usando funções built-in
max_score = max(scores[0], scores[1])
max_score = max(max_score, scores[2])
max_score = max(max_score, scores[3])
max_score = max(max_score, scores[4])
max_score = max(max_score, scores[5])
max_score = max(max_score, scores[6])

min_score = min(scores[0], scores[1])
min_score = min(min_score, scores[2])
min_score = min(min_score, scores[3])
min_score = min(min_score, scores[4])
min_score = min(min_score, scores[5])
min_score = min(min_score, scores[6])

emit "Nota máxima:", max_score
emit "Nota mínima:", min_score

emit "=== Testes de Lista Concluídos ==="