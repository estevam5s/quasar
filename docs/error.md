star simple_string = "Hello Universe"
star with_quotes = 'Single quotes work too'
star multiline = "Line 1\nLine 2\nLine 3"
star escaped = "Quote: \"Hello\""

node index.js main.qsr
[Error] Unexpected character: \ at line 4

---

# Numbers
star integer = 42
star decimal = 3.14159
star negative = -17
star scientific = 1.5e10

# Strings
star simple = 'Hello'
star double_quotes = "World"
star multiline = "Line 1
Line 2
Line 3"

# Booleans
star is_true = energy    # true
star is_false = matter   # false
star nothing = space     # null

node index.js test_corrections.qsr
Error: Undefined variable 'e10'.
[Error] Undefined variable 'e10'.

---

# Sets (using standard library)
star unique_numbers = create_set([1, 2, 2, 3, 3, 4])
unique_numbers = set_add(unique_numbers, 5)
emit set_contains(unique_numbers, 3)  # energy

# Tuples (immutable lists)
star coordinates = tuple(10, 20, 30)
emit tuple_get(coordinates, 0)  # 10

node index.js test_corrections.qsr
Error: Undefined variable 'create_set'.
[Error] Undefined variable 'create_set'.

---

star temperature = 25

nebula temperature > 30:
    emit "It's hot! 🔥"
nebula temperature > 20:
    emit "It's warm ☀️"
nebula temperature > 10:
    emit "It's cool 🌤️"
nebula temperature <= 10:
    emit "It's cold ❄️"

# Using comet (else)
star score = 85
nebula score >= 90:
    emit "A grade"
comet score >= 80:
    emit "B grade"
comet score >= 70:
    emit "C grade"
comet:
    emit "Need improvement"

node index.js test_corrections.qsr
[Error] Expected ':' after else. Got: IDENTIFIER "score"

---

# For básico
spin i in range(5):
    emit "Número: " + str(i)

# For com lista
star planets = ["Mercury", "Venus", "Earth", "Mars"]
spin planet in planets:
    emit "Planeta: " + planet

node index.js main.qsr
Error: Undefined variable 'i'.
[Error] Undefined variable 'i'.

---

spin i in range(10):
    nebula i == 5:
        break        # Sai do loop
    nebula i % 2 == 0:
        continue     # Pula iteração
    emit "Ímpar: " + str(i)

node index.js main.qsr
Error: Undefined variable 'i'.
[Error] Undefined variable 'i'.

---

orbit power(base, exponent = 2):
  warp base ** exponent

emit power(3)      # 9 (3²)
emit power(3, 3)   # 27 (3³)

node index.js main.qsr
[Error] Expected ')' after parameters. Got: ASSIGN "="

---

galaxy BankAccount:
    orbit init(owner, initial_balance = 0):
        self.owner = owner
        self._balance = initial_balance  # "Privado"
    
    orbit deposit(amount):
        nebula amount > 0:
            self._balance = self._balance + amount
            emit "Deposited: $" + str(amount)
        comet:
            emit "Invalid deposit amount"
    
    orbit withdraw(amount):
        nebula amount > 0 and amount <= self._balance:
            self._balance = self._balance - amount
            emit "Withdrawn: $" + str(amount)
        comet:
            emit "Invalid withdrawal"
    
    orbit get_balance():
        warp self._balance

star account = BankAccount("Alice", 1000)
account.deposit(500)
account.withdraw(200)
emit "Balance: $" + str(account.get_balance())

node index.js main.qsr
[Error] Expected ')' after parameters. Got: ASSIGN "="

---

# Criação
star empty_list = []
star numbers = [1, 2, 3, 4, 5]
star mixed = [1, "hello", energy, 3.14]

# Acesso
emit numbers[0]        # 1 (primeiro elemento)
emit numbers[-1]       # 5 (último elemento)

# Modificação
numbers[2] = 999       # Muda terceiro elemento
emit numbers           # [1, 2, 999, 4, 5]

# Métodos úteis
star fruits = ["apple", "banana"]
fruits = append(fruits, "orange")    # Adiciona elemento
emit length(fruits)                  # 3

# Concatenação
star lista1 = [1, 2, 3]
star lista2 = [4, 5, 6]
star combined = lista1 + lista2      # [1, 2, 3, 4, 5, 6]

node index.js main.qsr
1
Error: List index -1 out of range
[Error] List index -1 out of range

---

# Criação
star empty_set = Set()
star numbers = Set(1, 2, 3, 4, 5)
star colors = Set("red", "green", "blue")

# Operações
numbers = set_add(numbers, 6)        # Adiciona elemento
star has_three = set_contains(numbers, 3)  # energy

# Operações de conjunto
star set1 = Set(1, 2, 3)
star set2 = Set(3, 4, 5)

star union = set_union(set1, set2)           # {1, 2, 3, 4, 5}
star intersection = set_intersection(set1, set2)  # {3}
star difference = set_difference(set1, set2)      # {1, 2}

node index.js main.qsr
Error: Undefined variable 'set_contains'.
[Error] Undefined variable 'set_contains'.

---

star text = "Hello World"

# Manipulação básica
emit upper(text)           # "HELLO WORLD"
emit lower(text)           # "hello world"
emit length(text)          # 11

# Busca e substituição
star words = split(text, " ")     # ["Hello", "World"]
star replaced = replace(text, "World", "Universe")  # "Hello Universe"

# Formatação
star padded = pad_left(text, 20, "*")   # "*********Hello World"
star trimmed = trim("  spaced  ")       # "spaced"

node index.js main.qsr
HELLO WORLD
hello world
11
Error: Undefined variable 'pad_left'.
[Error] Undefined variable 'pad_left'.

---

# Funções básicas
emit abs(-5)              # 5
emit max(1, 5, 3)         # 5
emit min(1, 5, 3)         # 1
emit sqrt(16)             # 4

# Arredondamento
emit round(3.7)           # 4
emit floor(3.7)           # 3
emit ceil(3.2)            # 4

# Trigonometria
emit sin(1.57)            # ~1 (seno de π/2)
emit cos(0)               # 1
emit tan(0.785)           # ~1 (tangente de π/4)

node index.js main.qsr
5
Runtime Error: Expected 2 arguments but got 3
  at line undefined
[Error] Expected 2 arguments but got 3

---

star numbers = [3, 1, 4, 1, 5, 9]

# Ordenação
star sorted_asc = sort(numbers)         # [1, 1, 3, 4, 5, 9]
star sorted_desc = reverse(sort(numbers))  # [9, 5, 4, 3, 1, 1]

# Busca
star position = find(numbers, 4)        # 2 (índice)
star has_value = contains(numbers, 5)   # energy

# Estatísticas
emit sum(numbers)                       # 23
emit average(numbers)                   # 3.83

node index.js main.qsr
Error: Find requires a string as first argument
[Error] Find requires a string as first argument

---

# Importar módulo completo
quantum math_utils

emit math_utils.factorial(5)     # 120
emit math_utils.PI               # 3.14159

# Usar funções do módulo
star numbers = [2, 3, 4, 5, 6, 7, 8, 9, 10]
spin num in numbers:
    nebula math_utils.is_prime(num):
        emit str(num) + " é primo"

node index.js main.qsr
Runtime Error: Cannot import module: ENOENT: no such file or directory, open '/Users/cliente/Desktop/Quasar/examples/math_utils.qsr'
  at line 2
[Error] Cannot import module: ENOENT: no such file or directory, open '/Users/cliente/Desktop/Quasar/examples/math_utils.qsr'

---

# Módulo JSON
quantum json
star data = {"name": "Quasar", "version": "2.0"}
star json_string = json.stringify(data)
star parsed = json.parse(json_string)

# Módulo de Validação
quantum validation
star email = "user@example.com"
nebula validation.is_email(email):
    emit "Email válido"

# Módulo de Logging
quantum logging
logging.info("Aplicação iniciada")
logging.error("Erro encontrado")

node index.js main.qsr
Runtime Error: Cannot import module: ENOENT: no such file or directory, open '/Users/cliente/Desktop/Quasar/examples/json.qsr'
  at line 2
[Error] Cannot import module: ENOENT: no such file or directory, open '/Users/cliente/Desktop/Quasar/examples/json.qsr'

---

galaxy Option:
    orbit init(value):
        self.value = value
        self.hasValue = value != space
    
    orbit map(transformer):
        nebula self.hasValue:
            star newValue = transformer.transform(self.value)
            warp Option(newValue)
        comet:
            warp Option(space)
    
    orbit getOrElse(defaultValue):
        nebula self.hasValue:
            warp self.value
        comet:
            warp defaultValue

# Uso seguro
galaxy SafeDivider:
    orbit divide(a, b):
        nebula b != 0:
            warp Option(a / b)
        comet:
            warp Option(space)

star divider = SafeDivider()
star result = divider.divide(10, 2)
    .map(DoubleTransformer())

emit result.getOrElse("erro")         # 10.0

node index.js main.qsr
[Error] Unexpected token: '    ' at line 29

---

galaxy DatabaseConnection:
    orbit init():
        nebula hasattr(DatabaseConnection, "_instance"):
            warp DatabaseConnection._instance
        
        self.connection_string = "db://localhost:5432"
        self.is_connected = matter
        DatabaseConnection._instance = self
    
    orbit connect():
        self.is_connected = energy
        emit "Connected to database"
    
    orbit query(sql):
        nebula not self.is_connected:
            self.connect()
        emit "Executing: " + sql

# Uso
star db1 = DatabaseConnection()
star db2 = DatabaseConnection()
# db1 e db2 são a mesma instância

node index.js main.qsr
Error: Undefined variable 'hasattr'.
[Error] Undefined variable 'hasattr'.

---

galaxy Calculator:
    orbit add(a, b):
        warp a + b
    
    orbit subtract(a, b):
        warp a - b
    
    orbit multiply(a, b):
        warp a * b
    
    orbit divide(a, b):
        nebula b == 0:
            emit "Error: Division by zero"
            warp space
        warp a / b
    
    orbit power(base, exp):
        warp base ** exp

orbit main():
    star calc = Calculator()
    
    emit "🔢 CALCULADORA QUASAR"
    emit "=================="
    emit "Operações disponíveis: +, -, *, /, **"
    emit "Digite 'quit' para sair"
    emit ""
    
    void energy:
        # Simulação de input (na prática usaria função de input)
        star operation = "+"  # Exemplo
        star num1 = 10
        star num2 = 5
        
        nebula operation == "+":
            emit calc.add(num1, num2)
        nebula operation == "-":
            emit calc.subtract(num1, num2)
        nebula operation == "*":
            emit calc.multiply(num1, num2)
        nebula operation == "/":
            emit calc.divide(num1, num2)
        nebula operation == "**":
            emit calc.power(num1, num2)
        nebula operation == "quit":
            break
        
        break  # Para o exemplo

main()

node index.js main.qsr
🔢 CALCULADORA QUASAR
==================
Operações disponíveis: +, -, *, /, **
Digite 'quit' para sair

15
Error: Undefined variable 'break'.
[Error] Undefined variable 'break'.

---

galaxy Student:
    orbit init(name, student_id):
        self.name = name
        self.student_id = student_id
        self.grades = []
    
    orbit add_grade(grade):
        nebula grade >= 0 and grade <= 10:
            self.grades = append(self.grades, grade)
            emit "Grade added: " + str(grade)
        comet:
            emit "Invalid grade: " + str(grade)
    
    orbit get_average():
        nebula length(self.grades) == 0:
            warp 0
        warp sum(self.grades) / length(self.grades)
    
    orbit get_status():
        star avg = self.get_average()
        nebula avg >= 7:
            warp "Approved"
        nebula avg >= 5:
            warp "Recovery"
        comet:
            warp "Failed"

# Uso
star student = Student("Alice", "2021001")
student.add_grade(8.5)
student.add_grade(7.0)
student.add_grade(9.2)

emit "Student: " + student.name
emit "Average: " + str(student.get_average())
emit "Status: " + student.get_status()

node index.js main.qsr
Grade added: 8.5
Grade added: 7
Grade added: 9.2
Student: Alice
Error: Undefined variable 'sum'.
[Error] Undefined variable 'sum'.

---

galaxy File:
    orbit init(name, content = ""):
        self.name = name
        self.content = content
        self.created_at = Date()
        self.modified_at = self.created_at
    
    orbit write(content):
        self.content = content
        self.modified_at = Date()
    
    orbit append(content):
        self.content = self.content + content
        self.modified_at = Date()
    
    orbit read():
        warp self.content
    
    orbit get_size():
        warp length(self.content)

galaxy Directory:
    orbit init(name):
        self.name = name
        self.files = {}
        self.subdirs = {}
    
    orbit add_file(file):
        self.files[file.name] = file
    
    orbit get_file(name):
        nebula name in self.files:
            warp self.files[name]
        warp space
    
    orbit list_files():
        star file_list = []
        # Iterar através das chaves do dicionário
        # (implementação simplificada)
        warp file_list

# Uso
star root_dir = Directory("root")
star readme = File("README.md", "# My Project\n\nThis is a sample project.")
star config = File("config.json", "{\"version\": \"1.0\"}")

root_dir.add_file(readme)
root_dir.add_file(config)

star found_file = root_dir.get_file("README.md")
nebula found_file != space:
    emit "File content: " + found_file.read()

node index.js main.qsr
[Error] Unexpected character: \ at line 45