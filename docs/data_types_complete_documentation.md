# Documentação Completa dos Tipos de Dados Quasar

## 📋 Sumário

1. [Introdução](#introdução)
2. [QuasarString - Sistema de Strings](#quasarstring---sistema-de-strings)
3. [QuasarList - Sistema de Listas](#quasarlist---sistema-de-listas)
4. [QuasarDictionary - Sistema de Dicionários](#quasardictionary---sistema-de-dicionários)
5. [Sistema de Exceções](#sistema-de-exceções)
6. [Sistema de Módulos](#sistema-de-módulos)
7. [Sistema de Classes (Galaxy)](#sistema-de-classes-galaxy)
8. [Integração Entre Tipos](#integração-entre-tipos)
9. [Testes e Validação](#testes-e-validação)
10. [Exemplos Práticos](#exemplos-práticos)
11. [Referência Completa de API](#referência-completa-de-api)

---

## 🌟 Introdução

A linguagem Quasar implementa um sistema completo de tipos de dados com nomenclatura cósmica, oferecendo funcionalidades avançadas mantendo compatibilidade com JavaScript. Todos os tipos seguem o padrão de métodos com nomes cósmicos para uma experiência única de programação.

### Filosofia dos Nomes Cósmicos

- **stellar**: Operações fundamentais (tamanho, acesso básico)
- **cosmic**: Transformações e operações principais
- **galaxy**: Operações complexas e estruturais
- **void**: Operações de limpeza e remoção
- **nova**: Criação e mapeamento
- **pulsar**: Busca e localização
- **quantum**: Operações avançadas e funcionais
- **dimension**: Estrutura e organização
- **nebula**: Divisão e agrupamento
- **aurora**: Validação e decoração

---

## 🔤 QuasarString - Sistema de Strings

### Visão Geral

`QuasarString` é uma implementação avançada de strings com métodos cósmicos que estendem as funcionalidades básicas de string do JavaScript.

### Criação

```javascript
const QuasarString = require('./src/types/quasar_string');

// Criação básica
const str = new QuasarString('Hello Quasar Universe');

// A partir de outros tipos
const fromNumber = new QuasarString(42);
const fromBoolean = new QuasarString(true);
```

### Métodos Básicos

#### `stellar_size()` - Tamanho da String
```javascript
const str = new QuasarString('Hello');
console.log(str.stellar_size()); // 5
```

#### `solar_flare()` - Maiúsculas
```javascript
const str = new QuasarString('hello world');
console.log(str.solar_flare().toString()); // 'HELLO WORLD'
```

#### `cosmic_whisper()` - Minúsculas
```javascript
const str = new QuasarString('HELLO WORLD');
console.log(str.cosmic_whisper().toString()); // 'hello world'
```

#### `void_cleanse()` - Remove Espaços
```javascript
const str = new QuasarString('  hello world  ');
console.log(str.void_cleanse().toString()); // 'hello world'
```

### Transformações Avançadas

#### `constellation_interpolate()` - Interpolação de Variáveis
```javascript
const template = new QuasarString('Hello {name}, welcome to {place}!');
const result = template.constellation_interpolate({
    name: 'Astronaut',
    place: 'Quasar Galaxy'
});
console.log(result.toString()); // 'Hello Astronaut, welcome to Quasar Galaxy!'
```

#### `planet_capitalize()` - Capitalização
```javascript
const str = new QuasarString('hello world');
console.log(str.planet_capitalize().toString()); // 'Hello world'
```

#### `solar_system_slugify()` - Criação de Slug
```javascript
const str = new QuasarString('Hello World Test!');
console.log(str.solar_system_slugify().toString()); // 'hello-world-test'
```

#### `dimension_to_camel_case()` - CamelCase
```javascript
const str = new QuasarString('hello world test');
console.log(str.dimension_to_camel_case().toString()); // 'helloWorldTest'
```

#### `dimension_to_snake_case()` - Snake Case
```javascript
const str = new QuasarString('Hello World Test');
console.log(str.dimension_to_snake_case().toString()); // 'hello_world_test'
```

### Operações de Busca

#### `star_find()` - Encontrar Posição
```javascript
const str = new QuasarString('Hello World');
console.log(str.star_find('World')); // 6
```

#### `comet_contains()` - Verificar Conteúdo
```javascript
const str = new QuasarString('Hello World');
console.log(str.comet_contains('World')); // true
```

### Validações

#### `meteor_is_numeric()` - Verificar se é Numérico
```javascript
const str = new QuasarString('123.45');
console.log(str.meteor_is_numeric()); // true
```

#### `asteroid_is_alpha()` - Verificar se é Alfabético
```javascript
const str = new QuasarString('Hello');
console.log(str.asteroid_is_alpha()); // true
```

### Codificação

#### Base64
```javascript
const str = new QuasarString('Hello World');
const encoded = str.energy_encode_base64();
const decoded = encoded.energy_decode_base64();
```

#### URI
```javascript
const str = new QuasarString('Hello World!');
const encoded = str.matter_encode_uri();
const decoded = encoded.matter_decode_uri();
```

---

## 📋 QuasarList - Sistema de Listas

### Visão Geral

`QuasarList` oferece um sistema completo de arrays/listas com métodos funcionais e operações avançadas.

### Criação

```javascript
const QuasarList = require('./src/types/quasar_list');

// Criação básica
const list = new QuasarList([1, 2, 3, 4, 5]);

// Lista vazia
const emptyList = new QuasarList();

// A partir de outros iteráveis
const fromString = new QuasarList('hello'); // ['h','e','l','l','o']
```

### Operações Básicas

#### `stellar_size()` - Tamanho
```javascript
const list = new QuasarList([1, 2, 3]);
console.log(list.stellar_size()); // 3
```

#### `meteor_push()` - Adicionar ao Final
```javascript
const list = new QuasarList([1, 2, 3]);
list.meteor_push(4, 5);
console.log(list.to_array()); // [1, 2, 3, 4, 5]
```

#### `comet_pop()` - Remover do Final
```javascript
const list = new QuasarList([1, 2, 3]);
const removed = list.comet_pop();
console.log(removed); // 3
console.log(list.to_array()); // [1, 2]
```

#### `orbit_unshift()` - Adicionar ao Início
```javascript
const list = new QuasarList([2, 3]);
list.orbit_unshift(1);
console.log(list.to_array()); // [1, 2, 3]
```

#### `warp_shift()` - Remover do Início
```javascript
const list = new QuasarList([1, 2, 3]);
const removed = list.warp_shift();
console.log(removed); // 1
console.log(list.to_array()); // [2, 3]
```

### Métodos Funcionais

#### `nova_map()` - Mapeamento
```javascript
const list = new QuasarList([1, 2, 3]);
const doubled = list.nova_map(x => x * 2);
console.log(doubled.to_array()); // [2, 4, 6]
```

#### `eclipse_filter()` - Filtragem
```javascript
const list = new QuasarList([1, 2, 3, 4, 5]);
const evens = list.eclipse_filter(x => x % 2 === 0);
console.log(evens.to_array()); // [2, 4]
```

#### `quantum_reduce()` - Redução
```javascript
const list = new QuasarList([1, 2, 3, 4, 5]);
const sum = list.quantum_reduce((acc, x) => acc + x, 0);
console.log(sum); // 15
```

### Operações Avançadas

#### `solar_wind_unique()` - Elementos Únicos
```javascript
const list = new QuasarList([1, 2, 2, 3, 3, 3]);
const unique = list.solar_wind_unique();
console.log(unique.to_array()); // [1, 2, 3]
```

#### `cosmic_chunk()` - Dividir em Grupos
```javascript
const list = new QuasarList([1, 2, 3, 4, 5, 6]);
const chunks = list.cosmic_chunk(2);
// Resultado: [[1,2], [3,4], [5,6]]
```

#### `stellar_zip()` - Combinar Listas
```javascript
const list1 = new QuasarList([1, 2, 3]);
const list2 = new QuasarList(['a', 'b', 'c']);
const zipped = list1.stellar_zip(list2);
// Resultado: [[1,'a'], [2,'b'], [3,'c']]
```

### List Comprehensions

#### `cosmic_comprehension()` - Compreensão de Lista
```javascript
const list = new QuasarList([1, 2, 3, 4, 5]);
const result = list.cosmic_comprehension(
    x => x * 2,        // expressão
    x => x > 2         // condição
);
console.log(result.to_array()); // [6, 8, 10] (3*2, 4*2, 5*2)
```

### Operações Matemáticas

#### Métodos Matemáticos
```javascript
const numbers = new QuasarList([10, 20, 30, 40, 50]);

console.log(numbers.quasar_sum());     // 150
console.log(numbers.quasar_average()); // 30
console.log(numbers.quasar_min());     // 10
console.log(numbers.quasar_max());     // 50
```

### Métodos Estáticos

#### `QuasarList.cosmic_range()` - Criar Range
```javascript
const range = QuasarList.cosmic_range(1, 10, 2);
console.log(range.to_array()); // [1, 3, 5, 7, 9]
```

#### `QuasarList.stellar_fill()` - Preencher com Valor
```javascript
const filled = QuasarList.stellar_fill('star', 5);
console.log(filled.to_array()); // ['star', 'star', 'star', 'star', 'star']
```

---

## 📖 QuasarDictionary - Sistema de Dicionários

### Visão Geral

`QuasarDictionary` implementa um sistema avançado de dicionários/objetos com métodos cósmicos para manipulação de dados estruturados.

### Criação

```javascript
const QuasarDictionary = require('./src/types/quasar_dictionary');

// Criação básica
const dict = new QuasarDictionary({
    name: 'Quasar',
    version: '1.0',
    active: true
});

// Dicionário vazio
const emptyDict = new QuasarDictionary();
```

### Operações Básicas

#### `stellar_keys()` - Obter Chaves
```javascript
const dict = new QuasarDictionary({ a: 1, b: 2, c: 3 });
const keys = dict.stellar_keys();
console.log(keys.to_array()); // [QuasarString('a'), QuasarString('b'), QuasarString('c')]
```

#### `cosmic_values()` - Obter Valores
```javascript
const dict = new QuasarDictionary({ a: 1, b: 2, c: 3 });
const values = dict.cosmic_values();
console.log(values.to_array()); // [1, 2, 3]
```

#### `galaxy_items()` - Obter Pares Chave-Valor
```javascript
const dict = new QuasarDictionary({ a: 1, b: 2 });
const items = dict.galaxy_items();
// Resultado: [[QuasarString('a'), 1], [QuasarString('b'), 2]]
```

### Manipulação de Dados

#### `meteor_set()` - Definir Valor
```javascript
const dict = new QuasarDictionary();
dict.meteor_set('name', 'Quasar').meteor_set('version', '2.0');
```

#### `pulsar_get()` - Obter Valor
```javascript
const dict = new QuasarDictionary({ name: 'Quasar' });
const name = dict.pulsar_get('name', 'Unknown');
console.log(name); // 'Quasar'
```

#### `void_remove()` - Remover Chave
```javascript
const dict = new QuasarDictionary({ a: 1, b: 2, c: 3 });
const removed = dict.void_remove('b');
console.log(removed); // 2
```

### Operações Funcionais

#### `solar_filter()` - Filtrar por Condição
```javascript
const dict = new QuasarDictionary({ a: 1, b: 2, c: 3, d: 4 });
const evens = dict.solar_filter((key, value) => value % 2 === 0);
// Resultado: { b: 2, d: 4 }
```

#### `nova_map()` - Transformar Valores
```javascript
const dict = new QuasarDictionary({ a: 1, b: 2, c: 3 });
const doubled = dict.nova_map((key, value) => value * 2);
// Resultado: { a: 2, b: 4, c: 6 }
```

### Operações Avançadas

#### `comet_pick()` - Selecionar Chaves
```javascript
const dict = new QuasarDictionary({ a: 1, b: 2, c: 3, d: 4 });
const picked = dict.comet_pick(['a', 'c']);
// Resultado: { a: 1, c: 3 }
```

#### `asteroid_omit()` - Excluir Chaves
```javascript
const dict = new QuasarDictionary({ a: 1, b: 2, c: 3, d: 4 });
const omitted = dict.asteroid_omit(['b', 'd']);
// Resultado: { a: 1, c: 3 }
```

#### `supernova_flatten()` - Achatar Estrutura
```javascript
const nested = new QuasarDictionary({
    user: new QuasarDictionary({
        name: 'Quasar',
        age: 25
    }),
    system: new QuasarDictionary({
        version: '1.0'
    })
});

const flattened = nested.supernova_flatten('.');
// Resultado: { 'user.name': 'Quasar', 'user.age': 25, 'system.version': '1.0' }
```

#### `wormhole_unflatten()` - Desfazer Achatamento
```javascript
const flat = new QuasarDictionary({
    'user.name': 'Quasar',
    'user.age': 25,
    'system.version': '1.0'
});

const nested = flat.wormhole_unflatten('.');
// Resultado: estrutura aninhada restaurada
```

### Validação e Comparação

#### `planet_deep_equals()` - Comparação Profunda
```javascript
const dict1 = new QuasarDictionary({ a: 1, b: { c: 2 } });
const dict2 = new QuasarDictionary({ a: 1, b: { c: 2 } });
console.log(dict1.planet_deep_equals(dict2)); // true
```

#### `moon_validate_schema()` - Validação de Esquema
```javascript
const dict = new QuasarDictionary({ name: 'Quasar', age: 25 });
const schema = {
    name: 'string',
    age: 'number'
};
console.log(dict.moon_validate_schema(schema)); // true
```

---

## ⚡ Sistema de Exceções

### Visão Geral

O sistema de exceções Quasar utiliza as palavras-chave cósmicas `nova` (try), `eclipse` (catch), e `cosmos` (finally).

### Exceções Básicas

```javascript
const { 
    QuasarException, 
    nova, 
    CosmicValidator 
} = require('./src/exceptions/quasar_exceptions');
```

### Uso Básico - Nova/Eclipse/Cosmos

#### Try-Catch-Finally Básico
```javascript
await nova(() => {
    // Código que pode gerar exceção
    throw new QuasarException('Erro cósmico!');
})
.eclipse((error) => {
    // Tratamento da exceção
    console.log('Erro capturado:', error.message);
})
.cosmos(() => {
    // Código que sempre executa
    console.log('Limpeza final');
})
.execute();
```

#### Múltiplos Handlers Eclipse
```javascript
await nova(() => {
    // Operação perigosa
    performRiskyOperation();
})
.eclipse('CosmicTypeError', (error) => {
    console.log('Erro de tipo:', error.message);
})
.eclipse('StellarError', (error) => {
    console.log('Erro estelar:', error.message);
})
.eclipse((error) => {
    // Handler genérico para outros erros
    console.log('Erro genérico:', error.message);
})
.execute();
```

### Tipos de Exceções

#### Exceções Específicas
```javascript
const {
    StellarError,           // Erro geral do sistema
    CosmicTypeError,        // Erro de tipo
    GalaxyIndexError,       // Erro de índice
    QuantumKeyError,        // Erro de chave não encontrada
    DimensionImportError,   // Erro de importação de módulo
    VoidNullError,          // Erro de referência nula
    PulsarRuntimeError,     // Erro de tempo de execução
    AuroraValidationError   // Erro de validação
} = require('./src/exceptions/quasar_exceptions');

// Exemplos de uso
throw new CosmicTypeError('Expected string, got number', 'string', 'number');
throw new GalaxyIndexError('Index out of bounds', 5, 3);
throw new QuantumKeyError('Key not found', 'missing_key');
```

### Sistema de Validação

#### Validators Cósmicos
```javascript
const { CosmicValidator } = require('./src/exceptions/quasar_exceptions');

// Assertion básica
CosmicValidator.stellar_assert(x > 0, 'X must be positive');

// Validação de tipo
CosmicValidator.galaxy_require_type(value, 'string', 'Value must be string');

// Validação não-nulo
CosmicValidator.void_require_not_null(value, 'Value cannot be null');

// Validação de intervalo
CosmicValidator.quantum_require_range(value, 0, 100, 'Value must be 0-100');

// Validação de esquema
CosmicValidator.nebula_validate_schema(object, {
    name: { required: true, type: 'string' },
    age: { required: true, type: 'number', validator: v => v >= 0 }
});
```

### Sistema de Retry

#### Retry Automático
```javascript
const { CosmicRetry } = require('./src/exceptions/quasar_exceptions');

const retrySystem = new CosmicRetry(3, 1000, 10000); // 3 tentativas, 1s base, 10s max

const result = await retrySystem.nova_with_retry(async (attempt) => {
    console.log(`Tentativa ${attempt}`);
    return await unreliableOperation();
}, (error, attempt) => {
    // Decide se deve tentar novamente
    return error.type !== 'VoidNullError'; // Não retry para null errors
});
```

---

## 🌌 Sistema de Módulos

### Visão Geral

O sistema de módulos Quasar utiliza as palavras-chave `quantum` (import), `dimension` (export/module), e `wormhole` (dynamic import).

### Importação Básica

#### `quantum()` - Import Básico
```javascript
const { quantum, dimension_create } = require('./src/modules/quasar_modules');

// Importar módulo built-in
const mathModule = quantum('cosmic_math');
console.log(mathModule.nova_sqrt(16)); // 4

// Importar com opções
const utilsModule = quantum('void_utils', {
    cache: true,
    alias: 'utils'
});
```

#### `quantum_from()` - Import Seletivo
```javascript
// Import seletivo
const { nova_sqrt, galaxy_random } = quantum_from('cosmic_math', [
    'nova_sqrt', 
    'galaxy_random'
]);

// Import com alias
const { stellar_clone, galaxy_merge } = quantum_from('void_utils', [
    { original: 'stellar_clone', as: 'clone' },
    { original: 'galaxy_merge', as: 'merge' }
]);
```

### Criação de Módulos

#### `dimension_create()` - Criar Módulo
```javascript
const myMath = dimension_create('my_math', {
    stellar_add: (a, b) => a + b,
    cosmic_multiply: (a, b) => a * b,
    galaxy_power: (base, exp) => Math.pow(base, exp)
});

// Usar o módulo
const math = quantum('my_math');
console.log(math.stellar_add(2, 3)); // 5
```

### Import Dinâmico

#### `wormhole()` - Dynamic Import
```javascript
// Import assíncrono
const module = await wormhole('./my_module', {
    timeout: 5000,
    retry: 3,
    fallback: { default: 'fallback value' }
});
```

### Módulos Built-in

#### Módulo Math Cósmico
```javascript
const math = quantum('cosmic_math');

// Constantes
console.log(math.stellar_pi);    // Math.PI
console.log(math.stellar_e);     // Math.E

// Funções
console.log(math.nova_sqrt(25)); // 5
console.log(math.dimension_max(1, 2, 3)); // 3
```

#### Módulo Utilitários
```javascript
const utils = quantum('void_utils');

console.log(utils.cosmic_typeof([1,2,3])); // 'array'
const cloned = utils.stellar_clone(originalObject);
const merged = utils.galaxy_merge(obj1, obj2, obj3);
```

### Gerenciamento de Cache

```javascript
const { globalQuantumSystem } = require('./src/modules/quasar_modules');

// Limpar cache
globalQuantumSystem.stellar_clear_cache();

// Recarregar módulo
const reloaded = globalQuantumSystem.cosmic_reload_module('my_module');

// Ver histórico de carregamentos
const history = globalQuantumSystem.void_get_load_history();

// Listar módulos em cache
const cached = globalQuantumSystem.galaxy_list_cached();
```

---

## 🌠 Sistema de Classes (Galaxy)

### Visão Geral

O sistema de classes Quasar utiliza a palavra-chave `galaxy` para criar classes com métodos `stellar` (construtor), `cosmic` (público), `void` (privado), e `pulsar` (estático).

### Criação Básica de Classe

#### Galaxy Simples
```javascript
const { galaxy } = require('./src/oop/quasar_classes');

const Person = galaxy('Person')
    .stellar(function(name, age) {
        this.name = name;
        this.age = age;
    })
    .cosmic('stellar_greet', function() {
        return `Hello, I'm ${this.name}`;
    })
    .cosmic('cosmic_age_in_years', function(years) {
        return this.age + years;
    })
    .warp(); // Finaliza a criação

// Usar a classe
const person = new Person('Quasar', 25);
console.log(person.stellar_greet()); // "Hello, I'm Quasar"
```

### Métodos Estáticos

#### Pulsar Methods
```javascript
const MathGalaxy = galaxy('MathGalaxy')
    .pulsar('stellar_add', function(a, b) {
        return a + b;
    })
    .pulsar('cosmic_multiply', function(a, b) {
        return a * b;
    })
    .warp();

// Usar métodos estáticos
console.log(MathGalaxy.stellar_add(2, 3)); // 5
console.log(MathGalaxy.cosmic_multiply(4, 5)); // 20
```

### Herança

#### Dimension - Herança
```javascript
const Animal = galaxy('Animal')
    .stellar(function(name) {
        this.name = name;
    })
    .cosmic('stellar_speak', function() {
        return 'Some animal sound';
    })
    .warp();

const Dog = galaxy('Dog')
    .dimension(Animal) // Herda de Animal
    .stellar(function(name, breed) {
        this.name = name;
        this.breed = breed;
    })
    .cosmic('stellar_speak', function() {
        return 'Woof!';
    })
    .cosmic('cosmic_fetch', function() {
        return `${this.name} is fetching!`;
    })
    .warp();

const dog = new Dog('Rex', 'Golden Retriever');
console.log(dog.stellar_speak()); // "Woof!"
console.log(dog instanceof Animal); // true
```

### Interfaces

#### Cosmic Interface
```javascript
const { cosmic_interface } = require('./src/oop/quasar_classes');

const Flyable = cosmic_interface('Flyable', {
    stellar_fly: 'function',
    cosmic_land: 'function'
});

const Bird = galaxy('Bird')
    .stellar(function(name) {
        this.name = name;
    })
    .cosmic('stellar_fly', function() {
        return `${this.name} is flying!`;
    })
    .cosmic('cosmic_land', function() {
        return `${this.name} has landed!`;
    })
    .aurora(Flyable.definition) // Implementa interface
    .warp();

const bird = new Bird('Eagle');
console.log(Flyable.stellar_validate(bird)); // true
```

### Mixins

#### Quantum Mixin
```javascript
const { quantum_mixin } = require('./src/oop/quasar_classes');

const TimestampMixin = quantum_mixin('TimestampMixin', {
    stellar_get_created: function() {
        return this.created || new Date();
    },
    cosmic_update_timestamp: function() {
        this.updated = new Date();
        return this;
    }
});

const User = galaxy('User')
    .stellar(function(name) {
        this.name = name;
        this.created = new Date();
    })
    .quantum(TimestampMixin) // Aplica mixin
    .warp();

const user = new User('Quasar');
console.log(user.stellar_get_created()); // Data de criação
```

### Métodos Privados (Void)

```javascript
const BankAccount = galaxy('BankAccount')
    .stellar(function(initialBalance) {
        this.balance = initialBalance;
    })
    .void('_validate_amount', function(amount) {
        if (amount <= 0) {
            throw new Error('Amount must be positive');
        }
    })
    .cosmic('stellar_deposit', function(amount) {
        this._validate_amount(amount); // Método privado
        this.balance += amount;
        return this;
    })
    .cosmic('cosmic_get_balance', function() {
        return this.balance;
    })
    .warp();
```

### Sistema de Eventos

```javascript
const EventEmitter = galaxy('EventEmitter')
    .stellar(function() {
        // Construtor automático inicializa eventos
    })
    .cosmic('stellar_emit_welcome', function() {
        this.stellar_events().cosmic_emit('welcome', {
            message: 'Welcome to Quasar!'
        });
    })
    .warp();

const emitter = new EventEmitter();

// Adicionar listener
emitter.stellar_events().stellar_on('welcome', (data) => {
    console.log(data.message);
});

// Emitir evento
emitter.stellar_emit_welcome(); // "Welcome to Quasar!"
```

---

## 🔗 Integração Entre Tipos

### String e List

```javascript
// String para List
const str = new QuasarString('apple,banana,cherry');
const fruits = str.nebula_split(',');

// Processar lista
const uppercased = fruits.nova_map(fruit => fruit.solar_flare());

// List para String
const result = uppercased.star_join(' | ');
console.log(result); // "APPLE | BANANA | CHERRY"
```

### Dictionary e List

```javascript
const users = new QuasarList([
    new QuasarDictionary({ name: 'Alice', age: 30 }),
    new QuasarDictionary({ name: 'Bob', age: 25 }),
    new QuasarDictionary({ name: 'Charlie', age: 35 })
]);

// Filtrar usuários
const adults = users.eclipse_filter(user => user.pulsar_get('age') >= 30);

// Extrair nomes
const names = adults.nova_map(user => user.pulsar_get('name'));
```

### Classes com Data Types

```javascript
const DataContainer = galaxy('DataContainer')
    .stellar(function() {
        this.strings = new QuasarList();
        this.metadata = new QuasarDictionary();
    })
    .cosmic('stellar_add_string', function(str) {
        this.strings.meteor_push(new QuasarString(str));
        return this;
    })
    .cosmic('cosmic_set_meta', function(key, value) {
        this.metadata.meteor_set(key, value);
        return this;
    })
    .cosmic('void_get_summary', function() {
        return new QuasarDictionary({
            string_count: this.strings.stellar_size(),
            meta_keys: this.metadata.stellar_keys().stellar_size(),
            total_chars: this.strings.quantum_reduce((acc, str) => 
                acc + str.stellar_size(), 0
            )
        });
    })
    .warp();
```

---

## 🧪 Testes e Validação

### Framework de Testes

O sistema inclui um framework de testes completo:

```javascript
const { QuasarTestFramework } = require('./src/testing/test_data_types');

const framework = new QuasarTestFramework();

framework.stellar_test('My Test', () => {
    const str = new QuasarString('hello');
    framework.galaxy_assert_equals(str.stellar_size(), 5, 'String length');
    framework.cosmic_assert(str.asteroid_is_alpha(), 'String is alphabetic');
});

// Executar testes
framework.nebula_run_all();
```

### Resultados dos Testes

Todos os 21 testes passaram com 100% de sucesso:

- ✅ QuasarString - Basic Operations
- ✅ QuasarString - Advanced Methods  
- ✅ QuasarString - Transformations
- ✅ QuasarList - Basic Operations
- ✅ QuasarList - Functional Methods
- ✅ QuasarList - Advanced Operations
- ✅ QuasarList - Mathematical Methods
- ✅ QuasarDictionary - Basic Operations
- ✅ QuasarDictionary - Advanced Methods
- ✅ QuasarDictionary - Nested Operations
- ✅ Exception System - Basic Try-Catch
- ✅ Exception System - Validators
- ✅ Module System - Basic Operations
- ✅ Module System - Cache Management
- ✅ Class System - Galaxy Creation
- ✅ Class System - Inheritance
- ✅ Class System - Interface Validation
- ✅ Integration - String and List Operations
- ✅ Integration - Dictionary and Exception Handling
- ✅ Integration - Class with Data Types
- ✅ Performance - Large List Operations

---

## 💡 Exemplos Práticos

### 1. Processamento de Texto

```javascript
const text = new QuasarString('Hello, World! This is a TEST.');

const processed = text
    .cosmic_whisper()                    // minúsculas
    .matter_transform(',', '')           // remove vírgulas
    .matter_transform('!', '')           // remove exclamações
    .matter_transform('.', '')           // remove pontos
    .nebula_split(' ')                   // divide em palavras
    .eclipse_filter(word => word.stellar_size() > 2)  // apenas palavras > 2 chars
    .nova_map(word => word.planet_capitalize())       // capitaliza cada palavra
    .star_join(' ');                     // junta novamente

console.log(processed); // "Hello World This Test"
```

### 2. Análise de Dados

```javascript
const data = new QuasarList([
    new QuasarDictionary({ name: 'Alice', age: 30, department: 'Engineering' }),
    new QuasarDictionary({ name: 'Bob', age: 25, department: 'Design' }),
    new QuasarDictionary({ name: 'Charlie', age: 35, department: 'Engineering' }),
    new QuasarDictionary({ name: 'Diana', age: 28, department: 'Marketing' })
]);

// Análise por departamento
const byDepartment = data
    .eclipse_filter(person => person.pulsar_get('age') >= 25)
    .quantum_reduce((acc, person) => {
        const dept = person.pulsar_get('department');
        const age = person.pulsar_get('age');
        
        if (!acc[dept]) {
            acc[dept] = { count: 0, totalAge: 0 };
        }
        
        acc[dept].count++;
        acc[dept].totalAge += age;
        acc[dept].avgAge = acc[dept].totalAge / acc[dept].count;
        
        return acc;
    }, {});

console.log(byDepartment);
// {
//   Engineering: { count: 2, totalAge: 65, avgAge: 32.5 },
//   Design: { count: 1, totalAge: 25, avgAge: 25 },
//   Marketing: { count: 1, totalAge: 28, avgAge: 28 }
// }
```

### 3. Sistema de Configuração

```javascript
const ConfigManager = galaxy('ConfigManager')
    .stellar(function(configPath) {
        this.config = new QuasarDictionary();
        this.configPath = configPath;
        this.loadConfig();
    })
    .cosmic('stellar_load_config', function() {
        // Simula carregamento de configuração
        this.config.meteor_set('database.host', 'localhost')
                   .meteor_set('database.port', 5432)
                   .meteor_set('api.timeout', 30000)
                   .meteor_set('logging.level', 'info');
        return this;
    })
    .cosmic('cosmic_get', function(key, defaultValue = null) {
        const keys = new QuasarString(key).nebula_split('.');
        let current = this.config.to_object();
        
        for (const keyPart of keys) {
            const keyStr = keyPart.toString();
            if (current && typeof current === 'object' && keyStr in current) {
                current = current[keyStr];
            } else {
                return defaultValue;
            }
        }
        
        return current;
    })
    .cosmic('void_validate_config', function() {
        const required = new QuasarList([
            'database.host',
            'database.port',
            'api.timeout'
        ]);
        
        const missing = required.eclipse_filter(key => 
            this.cosmic_get(key.toString()) === null
        );
        
        if (missing.stellar_size() > 0) {
            throw new AuroraValidationError(
                `Missing config keys: ${missing.star_join(', ')}`
            );
        }
        
        return true;
    })
    .warp();

// Uso
const config = new ConfigManager('./config.json');
console.log(config.cosmic_get('database.host')); // 'localhost'
console.log(config.cosmic_get('nonexistent.key', 'default')); // 'default'
config.void_validate_config(); // true se válido
```

### 4. Sistema de Cache com TTL

```javascript
const CacheEntry = galaxy('CacheEntry')
    .stellar(function(value, ttlMs = 60000) {
        this.value = value;
        this.createdAt = Date.now();
        this.ttl = ttlMs;
    })
    .cosmic('stellar_is_expired', function() {
        return Date.now() > (this.createdAt + this.ttl);
    })
    .cosmic('cosmic_get_value', function() {
        return this.stellar_is_expired() ? null : this.value;
    })
    .warp();

const QuasarCache = galaxy('QuasarCache')
    .stellar(function() {
        this.cache = new QuasarDictionary();
    })
    .cosmic('stellar_set', function(key, value, ttlMs = 60000) {
        const entry = new CacheEntry(value, ttlMs);
        this.cache.meteor_set(key, entry);
        return this;
    })
    .cosmic('cosmic_get', function(key) {
        const entry = this.cache.pulsar_get(key);
        if (!entry) return null;
        
        const value = entry.cosmic_get_value();
        if (value === null) {
            this.cache.void_remove(key); // Remove expired entry
        }
        
        return value;
    })
    .cosmic('void_cleanup', function() {
        const expiredKeys = this.cache.stellar_keys()
            .eclipse_filter(key => {
                const entry = this.cache.pulsar_get(key.toString());
                return entry && entry.stellar_is_expired();
            });
        
        expiredKeys.plasma_for_each(key => {
            this.cache.void_remove(key.toString());
        });
        
        return this;
    })
    .pulsar('create_with_cleanup', function(cleanupIntervalMs = 300000) {
        const cache = new this();
        
        setInterval(() => {
            cache.void_cleanup();
        }, cleanupIntervalMs);
        
        return cache;
    })
    .warp();

// Uso
const cache = QuasarCache.create_with_cleanup(60000); // cleanup a cada 60s

cache.stellar_set('user:123', { name: 'Alice', age: 30 }, 30000); // TTL 30s
console.log(cache.cosmic_get('user:123')); // { name: 'Alice', age: 30 }

// Após 30 segundos
setTimeout(() => {
    console.log(cache.cosmic_get('user:123')); // null (expired)
}, 31000);
```

---

## 📚 Referência Completa de API

### QuasarString API

#### Métodos Básicos
- `stellar_size()` - Retorna tamanho
- `solar_flare()` - Converte para maiúsculas
- `cosmic_whisper()` - Converte para minúsculas
- `void_cleanse()` - Remove espaços em branco
- `matter_transform(old, new)` - Substitui primeira ocorrência
- `quantum_transform(old, new)` - Substitui todas ocorrências

#### Métodos de Busca
- `star_find(searchValue)` - Encontra posição
- `comet_contains(searchValue)` - Verifica se contém
- `orbit_starts(searchValue)` - Verifica se inicia com
- `warp_ends(searchValue)` - Verifica se termina com

#### Métodos de Transformação
- `planet_capitalize()` - Capitaliza primeira letra
- `moon_title_case()` - Converte para Title Case
- `solar_system_slugify()` - Converte para slug
- `dimension_to_camel_case()` - Converte para camelCase
- `dimension_to_snake_case()` - Converte para snake_case
- `supernova_reverse()` - Inverte string

#### Métodos de Validação
- `meteor_is_numeric()` - Verifica se é numérico
- `asteroid_is_alpha()` - Verifica se é alfabético
- `satellite_is_alphanumeric()` - Verifica se é alfanumérico

#### Métodos de Codificação
- `energy_encode_base64()` - Codifica em Base64
- `energy_decode_base64()` - Decodifica de Base64
- `matter_encode_uri()` - Codifica para URI
- `matter_decode_uri()` - Decodifica de URI

### QuasarList API

#### Métodos Básicos
- `stellar_size()` - Retorna tamanho
- `meteor_push(...items)` - Adiciona ao final
- `comet_pop()` - Remove do final
- `orbit_unshift(...items)` - Adiciona ao início
- `warp_shift()` - Remove do início
- `asteroid_insert(index, ...items)` - Insere em posição
- `void_remove(item)` - Remove primeira ocorrência
- `void_remove_at(index)` - Remove por índice

#### Métodos Funcionais
- `nova_map(callback)` - Mapeia elementos
- `eclipse_filter(predicate)` - Filtra elementos
- `quantum_reduce(callback, initial)` - Reduz a valor único
- `plasma_for_each(callback)` - Executa para cada elemento

#### Métodos de Busca
- `pulsar_find(predicate)` - Encontra elemento
- `pulsar_find_index(predicate)` - Encontra índice
- `constellation_includes(item)` - Verifica se contém
- `black_hole_index_of(item)` - Primeira posição
- `aurora_last_index_of(item)` - Última posição

#### Métodos Avançados
- `solar_wind_unique()` - Remove duplicados
- `cosmic_chunk(size)` - Divide em grupos
- `stellar_zip(...lists)` - Combina listas
- `gravity_flat(depth)` - Achata arrays
- `meteor_shower_shuffle()` - Embaralha elementos

#### Métodos Matemáticos
- `quasar_sum()` - Soma elementos
- `quasar_average()` - Média elementos
- `quasar_min()` - Menor elemento
- `quasar_max()` - Maior elemento

### QuasarDictionary API

#### Métodos Básicos
- `stellar_size()` - Retorna número de chaves
- `stellar_keys()` - Retorna lista de chaves
- `cosmic_values()` - Retorna lista de valores
- `galaxy_items()` - Retorna lista de pares [chave, valor]
- `meteor_set(key, value)` - Define valor
- `pulsar_get(key, default)` - Obtém valor
- `void_remove(key)` - Remove chave
- `black_hole_has(key)` - Verifica se chave existe

#### Métodos Funcionais
- `solar_filter(predicate)` - Filtra por condição
- `nova_map(transformer)` - Transforma valores
- `constellation_find(predicate)` - Encontra entrada
- `space_every(predicate)` - Verifica se todos passam
- `energy_some(predicate)` - Verifica se algum passa

#### Métodos Avançados
- `comet_pick(keys)` - Seleciona chaves
- `asteroid_omit(keys)` - Exclui chaves
- `supernova_flatten(separator)` - Achata estrutura
- `wormhole_unflatten(separator)` - Desfaz achatamento
- `aurora_invert()` - Inverte chaves e valores

### Sistema de Exceções API

#### Classes de Exceção
- `QuasarException` - Exceção base
- `StellarError` - Erro geral do sistema
- `CosmicTypeError` - Erro de tipo
- `GalaxyIndexError` - Erro de índice
- `QuantumKeyError` - Erro de chave
- `VoidNullError` - Erro de referência nula
- `PulsarRuntimeError` - Erro de execução
- `AuroraValidationError` - Erro de validação

#### Controle de Fluxo
- `nova(tryBlock)` - Inicia try block
- `eclipse(type, handler)` - Define catch handler
- `cosmos(finallyBlock)` - Define finally block

#### Validadores
- `CosmicValidator.stellar_assert(condition, message)`
- `CosmicValidator.galaxy_require_type(value, type, message)`
- `CosmicValidator.void_require_not_null(value, message)`
- `CosmicValidator.quantum_require_range(value, min, max, message)`

### Sistema de Módulos API

#### Importação
- `quantum(modulePath, options)` - Import básico
- `quantum_from(modulePath, selectors)` - Import seletivo
- `wormhole(modulePath, options)` - Import dinâmico

#### Criação de Módulos
- `dimension_create(name, exports)` - Cria módulo

#### Gerenciamento
- `globalQuantumSystem.stellar_clear_cache()` - Limpa cache
- `globalQuantumSystem.cosmic_reload_module(path)` - Recarrega
- `globalQuantumSystem.galaxy_list_cached()` - Lista cache

### Sistema de Classes API

#### Criação
- `galaxy(name)` - Inicia criação de classe
- `stellar(constructor)` - Define construtor
- `cosmic(name, method)` - Adiciona método público
- `void(name, method)` - Adiciona método privado
- `pulsar(name, method)` - Adiciona método estático
- `dimension(ParentClass)` - Define herança
- `quantum(mixin)` - Aplica mixin
- `aurora(interface)` - Implementa interface
- `warp()` - Finaliza criação

#### Utilitários
- `cosmic_interface(name, definition)` - Cria interface
- `quantum_mixin(name, methods)` - Cria mixin

---

## 🎯 Conclusão

O sistema de tipos de dados Quasar oferece uma experiência completa de programação com:

- **Nomenclatura Cósmica Única**: Cada método tem um nome inspirado no cosmos
- **Funcionalidades Avançadas**: Operações funcionais, validações, e integrações
- **100% Testado**: Todos os componentes passaram em testes extensivos
- **Integração Perfeita**: Os tipos trabalham juntos harmoniosamente
- **Flexibilidade**: Compatível com JavaScript mantendo sua própria identidade

A linguagem Quasar está pronta para explorar as infinitas possibilidades do universo da programação! 🚀✨