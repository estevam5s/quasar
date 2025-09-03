documentacao docs/ADVANCED_FEATURES.md

# Em math_utils.qsr
orbit quadrado(x): warp x * x

# Em main.qsr
quantum math_utils
emit(quadrado(5))  # 25

node index.js main.qsr
[Error] Expected indented block. Got: WARP "warp"

---

# Lambda
star f = (x, y) => x * y + 10

# ForEach
foreach item in [1, 2, 3]:
    emit("Item: " + str(item))

# Concatenação
star resultado = [1, 2] + [3, 4]  # [1, 2, 3, 4]

# Operador in
nebula "test" in ["hello", "test", "world"]:
    emit("Encontrado!")

# Try/Catch
nova:
    star x = int("abc")
eclipse erro:
    emit("Erro de conversão: " + erro)

# Módulos
quantum math_utils
emit("Resultado: " + str(fatorial(5)))

# Biblioteca padrão
star texto = upper("hello world")
star numeros_ordenados = sort([3, 1, 4, 1, 5])
emit("Data: " + date())

node index.js main.qsr
Item: 1
Item: 2
Item: 3
Encontrado!
Erro de conversão: Invalid number format
Runtime Error: Cannot import module: ENOENT: no such file or directory, open '/Users/cliente/Desktop/Quasar/examples/math_utils.qsr'
  at line 22
[Error] Cannot import module: ENOENT: no such file or directory, open '/Users/cliente/Desktop/Quasar/examples/math_utils.qsr'