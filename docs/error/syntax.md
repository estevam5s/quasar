# 🌌 Quasar Language Syntax Reference

## Overview
Quasar is a modern programming language with Python-like indentation and cosmic-themed keywords. It features object-oriented programming, dynamic typing, and expressive syntax.

## Keywords

### Core Keywords (Cosmic Theme)
- `star` - Variable declaration (like `let`/`var`)
- `orbit` - Function definition (like `def`/`function`)
- `galaxy` - Class definition (like `class`)
- `nebula` - If statement (like `if`)
- `comet` - Else statement (like `else`)
- `void` - While loop (like `while`)
- `spin` - For loop (like `for`)
- `warp` - Return statement (like `return`)
- `emit` - Print/output (like `print`)

### Exception Handling
- `nova` - Try block (like `try`)
- `eclipse` - Except/catch block (like `except`)
- `cosmos` - Finally block (like `finally`)

### Import System
- `quantum` - Import statement (like `import`)
- `dimension` - From clause (like `from`)

### Literals
- `energy` - True boolean (like `true`)
- `matter` - False boolean (like `false`)
- `space` - Null/None value (like `null`/`None`)
- `self` - Self reference in classes (like `this`/`self`)
- `super` - Super class reference (like `super`)

## Data Types

### Numbers
```quasar
star integer = 42
star float_num = 3.14159
star negative = -17
star scientific = 1.5e10
```

### Strings
```quasar
star single_quote = 'Hello'
star double_quote = "World"
star multiline = "This is a
multiline string"
```

### Booleans
```quasar
star is_active = energy    # True
star is_closed = matter    # False
```

### Lists
```quasar
star numbers = [1, 2, 3, 4, 5]
star mixed = [1, "hello", energy, space]
star empty = []
```

### Dictionaries
```quasar
star person = {"name": "Alice", "age": 30}
star config = {
    "debug": energy,
    "max_connections": 100
}
```

## Variables

### Declaration
```quasar
star name = "Quasar"
star age = 25
star height = 1.75
```

### Assignment Operators
```quasar
star x = 10
x = x + 5      # Regular assignment
x += 5         # Addition assignment
x -= 3         # Subtraction assignment
```

## Functions

### Basic Function
```quasar
orbit greet(name):
    emit "Hello, " + name + "!"

greet("Universe")
```

### Function with Return
```quasar
orbit add(a, b):
    warp a + b

star result = add(10, 20)
emit result    # Outputs: 30
```

### Multiple Parameters
```quasar
orbit calculate_area(length, width, height):
    star area = length * width
    star volume = area * height
    warp {"area": area, "volume": volume}

star result = calculate_area(5, 3, 2)
emit result["volume"]
```

## Classes (Galaxies)

### Basic Class
```quasar
galaxy Person:
    orbit init(name, age):
        self.name = name
        self.age = age
    
    orbit introduce():
        emit "Hi, I'm " + self.name
        emit "I'm " + str(self.age) + " years old"

star person = Person("Alice", 25)
person.introduce()
```

### Inheritance
```quasar
galaxy Animal:
    orbit init(name):
        self.name = name
    
    orbit speak():
        emit self.name + " makes a sound"

galaxy Dog(Animal):
    orbit init(name, breed):
        super.init(name)
        self.breed = breed
    
    orbit speak():
        emit self.name + " barks!"
    
    orbit get_info():
        warp self.name + " is a " + self.breed

star dog = Dog("Rex", "Golden Retriever")
dog.speak()          # Rex barks!
emit dog.get_info()  # Rex is a Golden Retriever
```

### Method Override
```quasar
galaxy Vehicle:
    orbit init(brand):
        self.brand = brand
        self.speed = 0
    
    orbit accelerate():
        self.speed = self.speed + 10
        emit "Accelerating..."

galaxy Spacecraft(Vehicle):
    orbit init(brand, fuel_type):
        super.init(brand)
        self.fuel_type = fuel_type
        self.altitude = 0
    
    orbit accelerate():
        super.accelerate()
        self.altitude = self.altitude + 1000
        emit "Rising to " + str(self.altitude) + "m altitude"
    
    orbit warp_drive():
        emit "Engaging warp drive!"
        self.speed = self.speed * 100

star ship = Spacecraft("Enterprise", "antimatter")
ship.accelerate()    # Accelerating... Rising to 1000m altitude
ship.warp_drive()    # Engaging warp drive!
```

## Control Flow

### Conditional Statements
```quasar
star temperature = 25

nebula temperature > 30:
    emit "It's hot!"
comet temperature > 20:
    emit "It's warm"
comet temperature > 10:
    emit "It's cool"
comet:
    emit "It's cold!"
```

### Nested Conditionals
```quasar
star weather = "sunny"
star temperature = 25

nebula weather == "sunny":
    nebula temperature > 20:
        emit "Perfect weather for outdoor activities!"
    comet:
        emit "Sunny but a bit cold"
comet weather == "rainy":
    emit "Better stay inside"
comet:
    emit "Unknown weather condition"
```

### While Loops
```quasar
star count = 0
void count < 5:
    emit "Count: " + str(count)
    star count = count + 1
```

### For Loops (Simplified Implementation)
```quasar
# Using while loop to simulate for loop
star items = ["apple", "banana", "cherry"]
star i = 0
void i < length(items):
    emit "Item " + str(i) + ": " + items[i]
    star i = i + 1
```

## Operators

### Arithmetic Operators
```quasar
star a = 10
star b = 3

emit a + b    # Addition: 13
emit a - b    # Subtraction: 7
emit a * b    # Multiplication: 30
emit a / b    # Division: 3.333...
emit a ** b   # Exponentiation: 1000
emit a % b    # Modulo: 1
```

### Comparison Operators
```quasar
star x = 5
star y = 10

emit x == y   # Equal: matter (false)
emit x != y   # Not equal: energy (true)
emit x < y    # Less than: energy (true)
emit x <= y   # Less than or equal: energy (true)
emit x > y    # Greater than: matter (false)
emit x >= y   # Greater than or equal: matter (false)
```

### Logical Operators
```quasar
star p = energy
star q = matter

emit p and q   # Logical AND: matter
emit p or q    # Logical OR: energy
emit not p     # Logical NOT: matter
```

## Built-in Functions

### Type Functions
```quasar
star value = 42
emit type(value)      # "number"

star text = "hello"
emit type(text)       # "string"

star flag = energy
emit type(flag)       # "energy"
```

### Conversion Functions
```quasar
star num_str = "123"
star number = int(num_str)    # Convert to integer
emit number + 10              # 133

star float_str = "3.14"
star decimal = float(float_str)  # Convert to float
emit decimal * 2                 # 6.28

star value = 42
star text = str(value)        # Convert to string
emit "The answer is " + text  # "The answer is 42"
```

### Collection Functions
```quasar
star numbers = [1, 2, 3, 4, 5]
emit length(numbers)          # 5

star text = "Hello"
emit length(text)             # 5

star data = {"a": 1, "b": 2}
emit length(data)             # 2
```

### Utility Functions
```quasar
star sequence = range(5)      # [0, 1, 2, 3, 4]
emit sequence

star negative = -42
emit abs(negative)            # 42

star a = 10
star b = 20
emit max(a, b)               # 20
emit min(a, b)               # 10
```

## Exception Handling

### Basic Try-Except
```quasar
nova:
    star result = 10 / 0
    emit result
eclipse error:
    emit "Error occurred: " + str(error)
cosmos:
    emit "This always runs"
```

### Multiple Exception Types
```quasar
nova:
    star user_input = input()
    star number = int(user_input)
    star result = 100 / number
    emit "Result: " + str(result)
eclipse error:
    emit "Something went wrong: " + str(error)
cosmos:
    emit "Cleanup completed"
```

## List Operations

### List Creation and Access
```quasar
star fruits = ["apple", "banana", "cherry"]
emit fruits[0]        # "apple"
emit fruits[1]        # "banana"

star fruits[0] = "orange"
emit fruits           # ["orange", "banana", "cherry"]
```

### List Methods (Built-in)
```quasar
star numbers = [1, 2, 3]
numbers.append(4)     # Add element (if implemented)
emit length(numbers)  # 4

star mixed = [1, "hello", energy]
emit type(mixed)      # "list"
```

## Dictionary Operations

### Dictionary Creation and Access
```quasar
star person = {"name": "Alice", "age": 30}
emit person["name"]   # "Alice"
emit person["age"]    # 30

star person["city"] = "New York"
emit person           # {"name": "Alice", "age": 30, "city": "New York"}
```

### Dictionary Methods
```quasar
star config = {"debug": energy, "port": 8080}
emit length(config)   # 2

# Check if key exists (if implemented)
nebula "debug" in config:
    emit "Debug mode is enabled"
```

## Advanced Features

### Lambda Functions (Planned)
```quasar
# Future feature - not yet implemented
star square = lambda x: x * x
emit square(5)        # 25
```

### List Comprehensions (Planned)
```quasar
# Future feature - not yet implemented  
star squares = [x * x for x in range(10)]
emit squares          # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]
```

### Modules and Imports (Planned)
```quasar
# Future feature - not yet implemented
quantum math_utils
dimension math_utils quantum sqrt, pow

star result = sqrt(16)
emit result           # 4.0
```

## Comments

### Single Line Comments
```quasar
# This is a single line comment
star value = 42  # Comment at end of line
```

### Multi-line Comments
```quasar
# This is a multi-line comment
# that spans several lines
# to document complex logic

star complex_calculation = 0
# Add more comments as needed
```

## Style Guidelines

### Indentation
- Use 4 spaces for indentation
- Be consistent throughout your code
- Indentation is syntactically significant (like Python)

```quasar
orbit example():
    star x = 10
    nebula x > 5:
        emit "x is greater than 5"
        nebula x > 8:
            emit "x is also greater than 8"
```

### Naming Conventions
- Use snake_case for variables and functions
- Use PascalCase for classes (galaxies)
- Use descriptive names

```quasar
star user_name = "alice"
star total_count = 0

orbit calculate_average(numbers):
    # Function logic here
    pass

galaxy SpaceshipEngine:
    # Class definition here
    pass
```

### Code Organization
```quasar
# Imports at the top (when implemented)
# quantum standard_library

# Constants
star MAX_CONNECTIONS = 100
star DEFAULT_TIMEOUT = 30

# Classes
galaxy DatabaseConnection:
    orbit init(host, port):
        self.host = host
        self.port = port

# Functions
orbit connect_to_database():
    warp DatabaseConnection("localhost", 5432)

# Main code
star db = connect_to_database()
emit "Connected to database"
```

## Common Patterns

### Factory Pattern
```quasar
galaxy ShapeFactory:
    orbit create_shape(shape_type, size):
        nebula shape_type == "circle":
            warp Circle(size)
        comet shape_type == "square":
            warp Square(size)
        comet:
            warp space

galaxy Circle:
    orbit init(radius):
        self.radius = radius
    
    orbit area():
        warp 3.14159 * self.radius ** 2

galaxy Square:
    orbit init(side):
        self.side = side
    
    orbit area():
        warp self.side ** 2

star factory = ShapeFactory()
star circle = factory.create_shape("circle", 5)
emit "Circle area: " + str(circle.area())
```

### Observer Pattern
```quasar
galaxy Observable:
    orbit init():
        self.observers = []
    
    orbit add_observer(observer):
        self.observers.append(observer)
    
    orbit notify_observers(data):
        star i = 0
        void i < length(self.observers):
            self.observers[i].update(data)
            star i = i + 1

galaxy Observer:
    orbit init(name):
        self.name = name
    
    orbit update(data):
        emit self.name + " received: " + str(data)

star subject = Observable()
star obs1 = Observer("Observer1")
star obs2 = Observer("Observer2")

subject.add_observer(obs1)
subject.add_observer(obs2)
subject.notify_observers("Hello Observers!")
```

### Singleton Pattern
```quasar
galaxy DatabaseManager:
    orbit init():
        nebula hasattr(DatabaseManager, "instance"):
            warp DatabaseManager.instance
        comet:
            self.connection = space
            DatabaseManager.instance = self
    
    orbit connect():
        nebula self.connection == space:
            self.connection = "Connected"
            emit "Database connected"
        comet:
            emit "Already connected"
    
    orbit get_connection():
        warp self.connection

star db1 = DatabaseManager()
star db2 = DatabaseManager()
db1.connect()
emit "Same instance: " + str(db1 == db2)  # Should be energy (true)
```

## Performance Tips

### Efficient List Operations
```quasar
# Pre-allocate lists when possible
star large_list = []
star i = 0
void i < 1000:
    large_list.append(i)
    star i = i + 1

# Use built-in functions
star numbers = range(1000)  # More efficient than manual loop
```

### Memory Management
```quasar
# Clear references when done with large objects
star big_data = [range(10000), range(10000), range(10000)]
# Use the data...
star big_data = space  # Clear reference to help garbage collection
```

### Function Optimization
```quasar
# Avoid repeated calculations in loops
star values = [1, 2, 3, 4, 5]
star length_values = length(values)  # Calculate once
star i = 0
void i < length_values:              # Use cached value
    emit values[i]
    star i = i + 1
```

This completes the comprehensive Quasar language syntax reference. The language combines the expressiveness of Python with cosmic-themed keywords and maintains strong object-oriented programming capabilities.
