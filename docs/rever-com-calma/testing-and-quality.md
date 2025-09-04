# 🧪 Sistema de Testes e Qualidade - Linguagem Quasar

## 📋 Sumário

1. [Introdução](#introdução)
2. [Arquitetura do Sistema](#arquitetura-do-sistema)
3. [Framework de Testes Unitários](#framework-de-testes-unitários)
   - [Estrutura Básica](#estrutura-básica)
   - [Sistema de Asserções](#sistema-de-asserções)
   - [Mocks e Stubs](#mocks-e-stubs)
   - [Hooks de Teste](#hooks-de-teste)
4. [Testes de Integração](#testes-de-integração)
   - [Conceitos](#conceitos)
   - [Implementação](#implementação)
   - [Exemplos Práticos](#exemplos-práticos)
5. [Testes End-to-End (E2E)](#testes-end-to-end-e2e)
   - [Visão Geral](#visão-geral)
   - [Configuração de Projetos de Teste](#configuração-de-projetos-de-teste)
   - [Cenários de Teste](#cenários-de-teste)
6. [Sistema de Linting](#sistema-de-linting)
   - [Regras de Qualidade](#regras-de-qualidade)
   - [Configuração](#configuração)
   - [Relatórios](#relatórios)
7. [Formatação de Código](#formatação-de-código)
   - [Engine de Formatação](#engine-de-formatação)
   - [Regras de Estilo](#regras-de-estilo)
8. [Análise de Cobertura](#análise-de-cobertura)
   - [Tipos de Cobertura](#tipos-de-cobertura)
   - [Coleta de Dados](#coleta-de-dados)
   - [Relatórios de Cobertura](#relatórios-de-cobertura)
9. [Guias Práticos](#guias-práticos)
   - [Começando com Testes](#começando-com-testes)
   - [Boas Práticas](#boas-práticas)
   - [Troubleshooting](#troubleshooting)
10. [Referência da API](#referência-da-api)
11. [Exemplos Avançados](#exemplos-avançados)
12. [Configuração e Personalização](#configuração-e-personalização)

---

## Introdução

O Sistema de Testes e Qualidade da linguagem Quasar é uma suíte completa de ferramentas projetada para garantir a confiabilidade, maintainability e qualidade do código Quasar. Este sistema abrangente inclui:

- **Framework de Testes Unitários**: Para testar componentes individuais
- **Testes de Integração**: Para verificar a interação entre componentes
- **Testes End-to-End**: Para validar cenários completos de uso
- **Sistema de Linting**: Para análise estática de código
- **Formatação Automática**: Para padronização de estilo
- **Análise de Cobertura**: Para medir a efetividade dos testes

### 🎯 Objetivos

- Garantir a qualidade e confiabilidade do código Quasar
- Facilitar o desenvolvimento com ferramentas de teste intuitivas
- Proporcionar feedback rápido sobre a qualidade do código
- Estabelecer padrões de codificação consistentes
- Medir e melhorar a cobertura de testes

---

## Arquitetura do Sistema

### 🏗️ Componentes Principais

```
src/testing/
├── test_framework.js      # Framework principal de testes
├── integration_testing.js # Sistema de testes de integração
├── e2e_testing.js        # Framework de testes E2E
└── coverage.js           # Análise de cobertura

src/linting/
├── quasar_linter.js      # Sistema de linting
└── quasar_formatter.js   # Formatador de código

tests/
├── unit/                 # Testes unitários
├── integration/          # Testes de integração
├── e2e/                  # Testes end-to-end
└── run_all_tests.js      # Executor principal
```

### 🔄 Fluxo de Execução

1. **Análise Estática**: Linting e formatação
2. **Testes Unitários**: Validação de componentes isolados
3. **Testes de Integração**: Verificação de interações
4. **Testes E2E**: Validação de cenários completos
5. **Cobertura**: Análise da efetividade dos testes
6. **Relatórios**: Geração de resultados consolidados

---

## Framework de Testes Unitários

### Estrutura Básica

O framework de testes unitários do Quasar segue uma estrutura familiar e intuitiva:

```javascript
const { describe, it, expect, beforeEach, afterEach } = require('../../src/testing/test_framework');

describe('Minha Funcionalidade', () => {
    let minhaVariavel;

    beforeEach(() => {
        minhaVariavel = inicializarTeste();
    });

    it('deve executar uma operação específica', () => {
        // Arrange
        const entrada = 'valor de teste';
        
        // Act
        const resultado = minhaFuncao(entrada);
        
        // Assert
        expect(resultado).toBe('resultado esperado');
    });

    afterEach(() => {
        limparTeste();
    });
});
```

### 📝 Estrutura de Teste AAA

Seguimos o padrão **Arrange, Act, Assert**:

- **Arrange** (Preparar): Configurar dados e contexto
- **Act** (Executar): Chamar a funcionalidade sendo testada
- **Assert** (Verificar): Validar os resultados

### Sistema de Asserções

#### Asserções Básicas

```javascript
// Igualdade exata
expect(valor).toBe(42);
expect(texto).toBe('esperado');

// Igualdade profunda (objetos/arrays)
expect(objeto).toEqual({ propriedade: 'valor' });

// Valores truthy/falsy
expect(valor).toBeTruthy();
expect(valor).toBeFalsy();
```

#### Asserções de Tipo

```javascript
// Verificação de tipo
expect(instancia).toBeInstanceOf(MinhaClasse);

// Verificação de propriedades
expect(objeto).toHaveProperty('propriedade');
```

#### Asserções de Conteúdo

```javascript
// Arrays e strings
expect([1, 2, 3]).toContain(2);
expect('hello world').toContain('world');
expect(array).toHaveLength(5);
```

#### Asserções Numéricas

```javascript
// Comparações numéricas
expect(10).toBeGreaterThan(5);
expect(3.14159).toBeCloseTo(3.14, 2);
```

#### Asserções de Exceções

```javascript
// Verificar se uma função lança exceção
expect(() => funcaoQueDeveFalhar()).toThrow();
expect(() => funcaoQueDeveFalhar()).toThrow('mensagem específica');

// Verificar se uma função NÃO lança exceção
expect(() => funcaoQueDeveFuncionar()).not.toThrow();
```

### Mocks e Stubs

#### Criação de Mocks

```javascript
const { mock } = require('../../src/testing/test_framework');

// Mock básico
const mockFn = mock.fn();
mockFn('arg1', 'arg2');

// Verificações
expect(mockFn.toHaveBeenCalled()).toBe(true);
expect(mockFn.toHaveBeenCalledWith('arg1', 'arg2')).toBe(true);
expect(mockFn.toHaveBeenCalledTimes(1)).toBe(true);
```

#### Mock com Valor de Retorno

```javascript
const mockFn = mock.fn().mockReturnValue(42);
const resultado = mockFn('qualquer', 'argumento');
expect(resultado).toBe(42);
```

#### Mock com Implementação Personalizada

```javascript
const mockFn = mock.fn().mockImplementation((a, b) => a + b);
const resultado = mockFn(5, 3);
expect(resultado).toBe(8);
```

#### Mock que Lança Erro

```javascript
const mockFn = mock.fn().mockThrow(new Error('Erro simulado'));
expect(() => mockFn()).toThrow('Erro simulado');
```

### Hooks de Teste

#### beforeEach e afterEach

```javascript
describe('Testes com Setup', () => {
    let recurso;

    beforeEach(() => {
        recurso = criarRecurso();
        console.log('Setup executado antes de cada teste');
    });

    afterEach(() => {
        recurso.limpar();
        console.log('Cleanup executado após cada teste');
    });

    it('primeiro teste', () => {
        expect(recurso).toBeTruthy();
    });

    it('segundo teste', () => {
        expect(recurso.propriedade).toBe('valor');
    });
});
```

#### beforeAll e afterAll

```javascript
describe('Testes com Setup Global', () => {
    let conexaoBanco;

    beforeAll(() => {
        conexaoBanco = conectarBanco();
        console.log('Setup global executado uma vez');
    });

    afterAll(() => {
        conexaoBanco.desconectar();
        console.log('Cleanup global executado uma vez');
    });

    // Seus testes aqui...
});
```

---

## Testes de Integração

### Conceitos

Os testes de integração verificam como diferentes componentes da linguagem Quasar trabalham juntos:

- **Lexer ↔ Parser**: Análise léxica e sintática
- **Parser ↔ Interpreter**: Construção e execução da AST
- **Sistema de Módulos**: Carregamento e uso de bibliotecas
- **Funcionalidades da Linguagem**: Recursos integrados

### Implementação

#### Estrutura do Teste de Integração

```javascript
const IntegrationTestRunner = require('../../src/testing/integration_testing');

const runner = new IntegrationTestRunner();

// Executar código Quasar e verificar resultado
const resultado = await runner.executeQuasarCode(`
    star x = 10
    star y = 20
    emit str(x + y)
`);

expect(resultado.stdout).toBe('30');
expect(resultado.exitCode).toBe(0);
```

#### Teste de Lexer-Parser

```javascript
const Lexer = require('../lexer/lexer');
const Parser = require('../parser/parser');

it('deve analisar expressões complexas', () => {
    const code = 'star result = (10 + 20) * 3 - 5 / 2';
    const lexer = new Lexer(code);
    const tokens = lexer.scanTokens();
    const parser = new Parser(tokens);
    const ast = parser.parse();
    
    expect(ast).toBeTruthy();
    expect(ast.statements).toHaveLength(1);
});
```

### Exemplos Práticos

#### Teste de Função Simples

```quasar
orbit calcular(a, b):
    warp a + b * 2

star resultado = calcular(5, 3)
emit str(resultado)  # Deve imprimir "11"
```

#### Teste de Classe

```quasar
galaxy Calculadora:
    orbit init():
        self.valor = 0
    
    orbit somar(n):
        self.valor = self.valor + n
        warp self.valor

star calc = Calculadora()
star resultado = calc.somar(42)
emit str(resultado)  # Deve imprimir "42"
```

---

## Testes End-to-End (E2E)

### Visão Geral

Os testes E2E validam cenários completos de uso da linguagem Quasar, criando e executando projetos temporários para verificar funcionalidades integradas.

### Configuração de Projetos de Teste

```javascript
const E2ETestRunner = require('../../src/testing/e2e_testing');

const runner = new E2ETestRunner();

// Criar projeto de teste temporário
const projeto = runner.createTestProject('meu_app', {
    'main.qsr': `
        orbit principal():
            emit "Hello, Quasar!"
        
        principal()
    `,
    'config.json': JSON.stringify({ version: "1.0.0" })
});
```

### Cenários de Teste

#### Aplicação Calculadora

```javascript
it('deve criar uma calculadora funcional', async () => {
    const projeto = runner.createTestProject('calculadora', {
        'calculadora.qsr': `
            galaxy Calculadora:
                orbit init():
                    self.historico = []
                
                orbit somar(a, b):
                    star resultado = a + b
                    push(self.historico, "soma: " + str(resultado))
                    warp resultado
                
                orbit subtrair(a, b):
                    star resultado = a - b
                    push(self.historico, "subtração: " + str(resultado))
                    warp resultado

            orbit testar():
                star calc = Calculadora()
                star soma = calc.somar(10, 5)
                star sub = calc.subtrair(20, 8)
                emit str(soma)
                emit str(sub)

            testar()
        `
    });

    const resultado = await runner.executeQuasarProgram(
        path.join(projeto, 'calculadora.qsr')
    );
    
    expect(resultado.exitCode).toBe(0);
    expect(resultado.stdout).toContain('15');
    expect(resultado.stdout).toContain('12');
});
```

#### Lista de Tarefas (TODO)

```javascript
it('deve gerenciar uma lista de tarefas', async () => {
    const projeto = runner.createTestProject('todo_app', {
        'todo.qsr': `
            galaxy ItemTarefa:
                orbit init(titulo, descricao):
                    self.titulo = titulo
                    self.descricao = descricao
                    self.concluida = matter
                
                orbit concluir():
                    self.concluida = energy

            galaxy ListaTarefas:
                orbit init():
                    self.itens = []
                
                orbit adicionar(titulo, descricao):
                    star item = ItemTarefa(titulo, descricao)
                    push(self.itens, item)
                
                orbit contarConcluidas():
                    star contador = 0
                    star i = 0
                    void i < length(self.itens):
                        nebula self.itens[i].concluida:
                            contador = contador + 1
                        i = i + 1
                    warp contador

            orbit testarTodo():
                star lista = ListaTarefas()
                lista.adicionar("Aprender Quasar", "Estudar a linguagem")
                lista.adicionar("Escrever testes", "Criar suite de testes")
                
                self.itens[0].concluir()
                
                star concluidas = lista.contarConcluidas()
                emit str(concluidas)

            testarTodo()
        `
    });

    const resultado = await runner.executeQuasarProgram(
        path.join(projeto, 'todo.qsr')
    );
    
    expect(resultado.exitCode).toBe(0);
    expect(resultado.stdout).toBe('1');
});
```

---

## Sistema de Linting

### Regras de Qualidade

O sistema de linting do Quasar inclui várias categorias de regras:

#### Convenções de Nomenclatura

```javascript
// ❌ Incorreto
star BadVariableName = 42;
orbit BadFunctionName():
    warp "test"
galaxy badClassName:
    orbit init():
        pass

// ✅ Correto
star good_variable_name = 42;
orbit good_function_name():
    warp "test"
galaxy GoodClassName:
    orbit init():
        pass
```

#### Complexidade Ciclomática

```javascript
// ❌ Muito complexo (muitos níveis de aninhamento)
orbit funcao_complexa():
    nebula condicao1:
        nebula condicao2:
            nebula condicao3:
                nebula condicao4:
                    nebula condicao5:
                        warp "muito complexo"

// ✅ Melhor estrutura
orbit funcao_simples(parametros):
    nebula condicao_simples:
        warp processar_caso_simples(parametros)
    comet:
        warp processar_caso_alternativo(parametros)
```

#### Segurança

```javascript
// ❌ Uso de funções perigosas
star resultado = eval("código perigoso")
execute("comando do sistema")

// ✅ Alternativas seguras
star resultado = calcular_seguramente(dados)
star saida = processar_dados(entrada)
```

### Configuração

#### Uso Básico

```javascript
const QuasarLinter = require('./src/linting/quasar_linter');

const linter = new QuasarLinter();
const problemas = linter.lintFile('meu_arquivo.qsr');

console.log(`Encontrados ${problemas.length} problemas`);
problemas.forEach(problema => {
    console.log(`${problema.severity}: ${problema.message} (linha ${problema.line})`);
});
```

#### Análise de Código Direto

```javascript
const codigo = `
star nome_variavel = 42
orbit minha_funcao():
    warp nome_variavel * 2
`;

const problemas = linter.lintCode(codigo, 'teste.qsr');
```

### Relatórios

#### Relatório de Texto

```javascript
const relatorio = linter.generateReport('text');
console.log(relatorio);
```

Saída:
```
QUASAR LINTING REPORT
=====================

📄 teste.qsr
├─ WARNING (line 2): Variable name should use snake_case
├─ INFO (line 3): Consider adding parameter type hints

SUMMARY
-------
📊 Files analyzed: 1
⚠️  Total issues: 2
❌ Errors: 0
⚠️  Warnings: 1
ℹ️  Info: 1
```

#### Relatório HTML

```javascript
const relatorioHTML = linter.generateReport('html');
// Gera relatório HTML com styling e navegação
```

---

## Formatação de Código

### Engine de Formatação

O formatador de código Quasar utiliza análise AST para aplicar formatação consistente:

```javascript
const QuasarFormatter = require('./src/linting/quasar_formatter');

const formatter = new QuasarFormatter({
    indentSize: 4,
    indentType: 'spaces',
    maxLineLength: 100
});

const codigoOriginal = 'orbit test(a,b):warp a+b';
const codigoFormatado = formatter.formatCode(codigoOriginal);

console.log(codigoFormatado);
// Saída:
// orbit test(a, b):
//     warp a + b
```

### Regras de Estilo

#### Indentação

- **Padrão**: 4 espaços
- **Configurável**: spaces ou tabs
- **Consistência**: Mantém indentação uniforme

```quasar
# Antes
orbit minha_funcao():
warp "resultado"

# Depois
orbit minha_funcao():
    warp "resultado"
```

#### Espaçamento

```quasar
# Antes
orbit calcular(a,b,c):
    warp a+b*c-d/e

# Depois
orbit calcular(a, b, c):
    warp a + b * c - d / e
```

#### Estruturas de Controle

```quasar
# Antes
nebula x>0:emit "positivo"
comet:emit "não positivo"

# Depois
nebula x > 0:
    emit "positivo"
comet:
    emit "não positivo"
```

---

## Análise de Cobertura

### Tipos de Cobertura

#### Cobertura de Linhas

Mede quais linhas de código foram executadas durante os testes:

```javascript
const CodeCoverageCollector = require('./src/testing/coverage');

const coverage = new CodeCoverageCollector();

// Marcar linha como executada
coverage.markLineExecuted('arquivo.qsr', 5);

// Calcular cobertura
const resultados = coverage.calculateCoverage();
console.log(`Cobertura de linhas: ${resultados.overall.lines}%`);
```

#### Cobertura de Funções

Verifica quais funções foram chamadas:

```javascript
// Marcar função como chamada
coverage.markFunctionCalled('arquivo.qsr', 'minha_funcao');
```

#### Cobertura de Branches

Analisa quais caminhos condicionais foram testados:

```javascript
// Marcar branch como tomado
coverage.markBranchTaken('arquivo.qsr', 10, true);  // if branch
coverage.markBranchTaken('arquivo.qsr', 10, false); // else branch
```

### Coleta de Dados

#### Instrumentação Automática

```javascript
// O sistema coleta dados automaticamente durante a execução
const arquivo = 'meu_programa.qsr';
coverage.initializeFile(arquivo, conteudo);

// Durante a execução, as métricas são coletadas
// automaticamente
```

#### Integração com Testes

```javascript
describe('Testes com Cobertura', () => {
    let coverage;

    beforeAll(() => {
        coverage = new CodeCoverageCollector();
    });

    it('deve executar código e coletar cobertura', () => {
        // Código de teste que será instrumentado
        const resultado = executarCodigoQuasar(`
            orbit minha_funcao():
                warp 42
            
            star resultado = minha_funcao()
            emit str(resultado)
        `);

        expect(resultado.output).toBe('42');
    });

    afterAll(() => {
        const relatorio = coverage.generateReport();
        console.log(relatorio);
    });
});
```

### Relatórios de Cobertura

#### Relatório Textual

```
CODE COVERAGE REPORT
====================

📊 OVERALL COVERAGE
├─ Lines: 85.5% (171/200)
├─ Functions: 90.0% (18/20)
└─ Branches: 75.0% (30/40)

📄 FILE BREAKDOWN
├─ src/main.qsr: 95% lines, 100% functions
├─ src/utils.qsr: 80% lines, 85% functions
└─ src/helpers.qsr: 70% lines, 75% functions
```

#### Relatório HTML

Gera relatório HTML interativo com:
- Código fonte colorizado
- Indicadores visuais de cobertura
- Navegação entre arquivos
- Detalhes por linha/função

---

## Guias Práticos

### Começando com Testes

#### 1. Estrutura de Projeto

```
meu_projeto_quasar/
├── src/
│   ├── main.qsr
│   ├── utils.qsr
│   └── classes.qsr
├── tests/
│   ├── unit/
│   │   ├── test_main.js
│   │   ├── test_utils.js
│   │   └── test_classes.js
│   ├── integration/
│   │   └── test_integration.js
│   └── e2e/
│       └── test_scenarios.js
└── package.json
```

#### 2. Primeiro Teste Unitário

```javascript
// tests/unit/test_utils.js
const { describe, it, expect } = require('../../src/testing/test_framework');

describe('Utilitários', () => {
    it('deve somar dois números', () => {
        // Este teste verifica uma função Quasar
        const resultado = executarCodigoQuasar(`
            orbit somar(a, b):
                warp a + b
            
            star resultado = somar(2, 3)
            emit str(resultado)
        `);
        
        expect(resultado.output).toBe('5');
    });
});
```

#### 3. Executando Testes

```bash
# Executar todos os testes
node tests/run_all_tests.js

# Executar apenas testes unitários
node tests/unit/test_utils.js

# Executar com saída detalhada
node tests/run_all_tests.js --verbose
```

### Boas Práticas

#### 1. Nomenclatura de Testes

```javascript
// ❌ Ruim
it('test1', () => { /* ... */ });

// ✅ Bom
it('deve calcular a soma de dois números positivos', () => { /* ... */ });
it('deve lançar erro quando dividir por zero', () => { /* ... */ });
it('deve retornar array vazio quando não há resultados', () => { /* ... */ });
```

#### 2. Organização de Testes

```javascript
describe('Calculadora', () => {
    describe('operações básicas', () => {
        it('deve somar corretamente', () => { /* ... */ });
        it('deve subtrair corretamente', () => { /* ... */ });
    });

    describe('operações avançadas', () => {
        it('deve calcular potência', () => { /* ... */ });
        it('deve calcular raiz quadrada', () => { /* ... */ });
    });

    describe('tratamento de erros', () => {
        it('deve lidar com divisão por zero', () => { /* ... */ });
        it('deve validar entrada inválida', () => { /* ... */ });
    });
});
```

#### 3. Setup e Teardown

```javascript
describe('Testes de Banco de Dados', () => {
    let conexao;
    let dadosTestte;

    beforeAll(async () => {
        conexao = await conectarBancoTeste();
        await criarEsquemaTeste();
    });

    beforeEach(() => {
        dadosTestte = criarDadosLimpos();
    });

    afterEach(async () => {
        await limparDadosTeste();
    });

    afterAll(async () => {
        await conexao.close();
    });

    // Seus testes aqui...
});
```

### Troubleshooting

#### Problemas Comuns

**1. Teste Falha com "Cannot read property"**

```javascript
// Problema: Variável não inicializada
describe('Meus Testes', () => {
    let minhaVariavel; // undefined

    it('deve funcionar', () => {
        expect(minhaVariavel.propriedade).toBe('valor'); // ❌ Erro!
    });
});

// Solução: Inicializar no beforeEach
describe('Meus Testes', () => {
    let minhaVariavel;

    beforeEach(() => {
        minhaVariavel = { propriedade: 'valor' }; // ✅ Inicializado
    });

    it('deve funcionar', () => {
        expect(minhaVariavel.propriedade).toBe('valor'); // ✅ Funciona
    });
});
```

**2. Testes Assíncronos Falhando**

```javascript
// Problema: Não aguardar operação assíncrona
it('deve executar operação assíncrona', () => {
    operacaoAssincrona().then(resultado => {
        expect(resultado).toBe('esperado');
    }); // ❌ Teste termina antes da operação
});

// Solução: Usar async/await
it('deve executar operação assíncrona', async () => {
    const resultado = await operacaoAssincrona();
    expect(resultado).toBe('esperado'); // ✅ Aguarda resultado
});
```

**3. Mocks Não Funcionando**

```javascript
// Problema: Mock não está sendo usado
const minhaFuncao = () => 'valor real';
const mockFn = mock.fn().mockReturnValue('valor mock');

it('deve usar mock', () => {
    const resultado = minhaFuncao(); // ❌ Chama função real!
    expect(resultado).toBe('valor mock'); // Falha
});

// Solução: Substituir a função corretamente
const mockFn = mock.fn().mockReturnValue('valor mock');
const minhaFuncao = mockFn; // ✅ Usar o mock

it('deve usar mock', () => {
    const resultado = minhaFuncao(); // ✅ Chama mock
    expect(resultado).toBe('valor mock'); // Passa
});
```

---

## Referência da API

### Framework de Testes

#### Funções Principais

```javascript
describe(nome, funcao)          // Criar suite de testes
it(nome, funcao)               // Criar teste individual
expect(valor)                  // Criar asserção
beforeEach(funcao)             // Hook antes de cada teste
afterEach(funcao)              // Hook após cada teste
beforeAll(funcao)              // Hook antes de todos os testes
afterAll(funcao)               // Hook após todos os testes
```

#### Asserções

```javascript
// Igualdade
.toBe(valor)                   // Igualdade exata (===)
.toEqual(valor)                // Igualdade profunda
.not.toBe(valor)               // Negação

// Tipo e instância
.toBeInstanceOf(Class)         // Verificar instância
.toBeTruthy()                  // Valor truthy
.toBeFalsy()                   // Valor falsy

// Conteúdo
.toContain(item)               // Array/string contém item
.toHaveLength(numero)          // Verificar comprimento
.toHaveProperty(nome)          // Objeto tem propriedade

// Numérico
.toBeGreaterThan(numero)       // Maior que
.toBeCloseTo(numero, precisao) // Aproximadamente igual

// Exceções
.toThrow()                     // Lança exceção
.toThrow(mensagem)             // Lança exceção específica
.not.toThrow()                 // Não lança exceção
```

#### Mocks

```javascript
// Criação
mock.fn()                      // Mock básico
mock.fn(implementacao)         // Mock com implementação

// Configuração
.mockReturnValue(valor)        // Definir valor de retorno
.mockImplementation(funcao)    // Definir implementação
.mockThrow(erro)              // Lançar erro

// Verificação
.toHaveBeenCalled()           // Foi chamado
.toHaveBeenCalledWith(args)   // Foi chamado com argumentos
.toHaveBeenCalledTimes(num)   // Número de chamadas
```

### Sistema de Linting

#### QuasarLinter

```javascript
const linter = new QuasarLinter(opcoes)

// Métodos
.lintFile(caminho)             // Analisar arquivo
.lintCode(codigo, arquivo)     // Analisar código direto
.generateReport(formato)       // Gerar relatório ('text'|'html')
.addRule(nome, regra)          // Adicionar regra personalizada
.removeRule(nome)              // Remover regra
```

#### Configuração de Regras

```javascript
const opcoes = {
    rules: {
        'variable-naming': 'error',      // 'error'|'warning'|'info'|'off'
        'function-naming': 'warning',
        'class-naming': 'error',
        'cyclomatic-complexity': 'warning'
    },
    maxComplexity: 10,
    enforceNaming: true
};
```

### Formatador de Código

#### QuasarFormatter

```javascript
const formatter = new QuasarFormatter(opcoes)

// Métodos
.formatCode(codigo)            // Formatar código
.formatFile(caminho)           // Formatar arquivo
```

#### Opções de Formatação

```javascript
const opcoes = {
    indentSize: 4,                     // Tamanho da indentação
    indentType: 'spaces',              // 'spaces' | 'tabs'
    maxLineLength: 100,                // Comprimento máximo da linha
    insertFinalNewline: true,          // Inserir quebra no final
    trimTrailingWhitespace: true       // Remover espaços extras
};
```

### Análise de Cobertura

#### CodeCoverageCollector

```javascript
const coverage = new CodeCoverageCollector()

// Métodos
.initializeFile(arquivo, conteudo)    // Inicializar arquivo
.markLineExecuted(arquivo, linha)     // Marcar linha executada
.markFunctionCalled(arquivo, funcao)  // Marcar função chamada
.markBranchTaken(arquivo, linha, branch) // Marcar branch tomado
.calculateCoverage()                  // Calcular cobertura
.generateReport(formato)              // Gerar relatório
```

---

## Exemplos Avançados

### Teste de Sistema Completo

```javascript
describe('Sistema de Autenticação', () => {
    let sistemaAuth;
    let mockBanco;
    let mockCripto;

    beforeAll(() => {
        mockBanco = mock.fn();
        mockCripto = mock.fn();
        sistemaAuth = new SistemaAutenticacao(mockBanco, mockCripto);
    });

    describe('registro de usuário', () => {
        beforeEach(() => {
            mockBanco.mockReset();
            mockCripto.mockReset();
        });

        it('deve registrar usuário com dados válidos', async () => {
            // Arrange
            const dadosUsuario = {
                email: 'teste@example.com',
                senha: 'senhaSegura123'
            };
            
            mockCripto.hash.mockReturnValue('senha_hash');
            mockBanco.save.mockReturnValue({ id: 1, ...dadosUsuario });

            // Act
            const resultado = await sistemaAuth.registrarUsuario(dadosUsuario);

            // Assert
            expect(mockCripto.hash).toHaveBeenCalledWith('senhaSegura123');
            expect(mockBanco.save).toHaveBeenCalledWith({
                email: 'teste@example.com',
                senha: 'senha_hash'
            });
            expect(resultado.sucesso).toBe(true);
            expect(resultado.usuario.id).toBe(1);
        });

        it('deve rejeitar email duplicado', async () => {
            // Arrange
            mockBanco.findByEmail.mockReturnValue({ id: 1 });

            // Act & Assert
            await expect(sistemaAuth.registrarUsuario({
                email: 'existente@example.com',
                senha: 'senha123'
            })).rejects.toThrow('Email já cadastrado');
        });
    });

    describe('autenticação', () => {
        it('deve autenticar com credenciais válidas', async () => {
            // Arrange
            const usuario = { id: 1, email: 'teste@example.com', senha: 'hash' };
            mockBanco.findByEmail.mockReturnValue(usuario);
            mockCripto.compare.mockReturnValue(true);

            // Act
            const resultado = await sistemaAuth.autenticar('teste@example.com', 'senha');

            // Assert
            expect(resultado.autenticado).toBe(true);
            expect(resultado.token).toBeTruthy();
        });
    });
});
```

### Teste E2E com Múltiplas Etapas

```javascript
describe('E2E: Sistema de E-commerce', () => {
    let runner;

    beforeAll(() => {
        runner = new E2ETestRunner();
    });

    afterAll(() => {
        runner.cleanup();
    });

    it('deve processar pedido completo', async () => {
        // Criar aplicação de e-commerce
        const projeto = runner.createTestProject('ecommerce', {
            'produto.qsr': `
                galaxy Produto:
                    orbit init(nome, preco):
                        self.nome = nome
                        self.preco = preco
                        self.disponivel = energy
                    
                    orbit calcular_total(quantidade):
                        warp self.preco * quantidade
            `,
            'carrinho.qsr': `
                import "produto.qsr"
                
                galaxy Carrinho:
                    orbit init():
                        self.itens = []
                    
                    orbit adicionar_item(produto, quantidade):
                        star item = {
                            "produto": produto,
                            "quantidade": quantidade,
                            "subtotal": produto.calcular_total(quantidade)
                        }
                        push(self.itens, item)
                    
                    orbit calcular_total():
                        star total = 0
                        star i = 0
                        void i < length(self.itens):
                            total = total + self.itens[i]["subtotal"]
                            i = i + 1
                        warp total
            `,
            'main.qsr': `
                import "produto.qsr"
                import "carrinho.qsr"
                
                orbit processar_pedido():
                    # Criar produtos
                    star notebook = Produto("Notebook", 2500.00)
                    star mouse = Produto("Mouse", 50.00)
                    
                    # Criar carrinho
                    star carrinho = Carrinho()
                    carrinho.adicionar_item(notebook, 1)
                    carrinho.adicionar_item(mouse, 2)
                    
                    # Calcular total
                    star total = carrinho.calcular_total()
                    
                    emit "Total do pedido: R$ " + str(total)
                    warp total
                
                star total_pedido = processar_pedido()
            `
        });

        // Executar aplicação
        const resultado = await runner.executeQuasarProgram(
            path.join(projeto, 'main.qsr')
        );

        // Verificar resultados
        expect(resultado.exitCode).toBe(0);
        expect(resultado.stdout).toContain('Total do pedido: R$ 2600');
        
        // O valor esperado é: 2500 (notebook) + 100 (2 mouses × 50)
        const totalEsperado = 2600;
        expect(resultado.stdout).toContain(totalEsperado.toString());
    });
});
```

### Sistema de Cobertura Avançado

```javascript
describe('Cobertura Avançada', () => {
    let coverage;

    beforeAll(() => {
        coverage = new CodeCoverageCollector();
    });

    it('deve medir cobertura de branches complexos', () => {
        const codigo = `
            orbit avaliar_nota(nota):
                nebula nota >= 90:
                    warp "A"
                comet nebula nota >= 80:
                    warp "B"
                comet nebula nota >= 70:
                    warp "C"
                comet nebula nota >= 60:
                    warp "D"
                comet:
                    warp "F"
        `;

        // Simular execução com diferentes valores
        const testes = [
            { entrada: 95, esperado: "A" },
            { entrada: 85, esperado: "B" },
            { entrada: 75, esperado: "C" },
            { entrada: 65, esperado: "D" },
            { entrada: 55, esperado: "F" }
        ];

        testes.forEach((teste, indice) => {
            // Simular execução e marcar cobertura
            coverage.markLineExecuted('avaliar.qsr', 1); // função chamada
            coverage.markBranchTaken('avaliar.qsr', 2 + indice, true); // branch correspondente
        });

        const relatorio = coverage.calculateCoverage();
        
        expect(relatorio.files['avaliar.qsr'].branches).toBe(100); // Todos os branches testados
        expect(relatorio.overall.branches).toBeGreaterThan(90);
    });
});
```

---

## Configuração e Personalização

### Configuração Global

Crie um arquivo `quasar.config.js` na raiz do projeto:

```javascript
module.exports = {
    testing: {
        framework: {
            timeout: 10000,           // Timeout padrão para testes
            retries: 2,               // Tentativas em caso de falha
            parallel: false           // Execução paralela
        },
        
        coverage: {
            threshold: {
                lines: 80,            // Cobertura mínima de linhas
                functions: 90,        // Cobertura mínima de funções
                branches: 75          // Cobertura mínima de branches
            },
            exclude: [
                'tests/**/*',
                'node_modules/**/*'
            ]
        },
        
        linting: {
            rules: {
                'variable-naming': 'error',
                'function-naming': 'error',
                'class-naming': 'error',
                'cyclomatic-complexity': 'warning',
                'magic-numbers': 'info',
                'eval-usage': 'error'
            },
            maxComplexity: 10
        },
        
        formatting: {
            indentSize: 4,
            indentType: 'spaces',
            maxLineLength: 100,
            insertFinalNewline: true,
            trimTrailingWhitespace: true
        }
    }
};
```

### Scripts NPM

Adicione scripts no `package.json`:

```json
{
    "scripts": {
        "test": "node tests/run_all_tests.js",
        "test:unit": "node tests/unit/run_unit_tests.js",
        "test:integration": "node tests/integration/run_integration_tests.js",
        "test:e2e": "node tests/e2e/run_e2e_tests.js",
        "test:watch": "node tests/run_all_tests.js --watch",
        "test:coverage": "node tests/run_all_tests.js --coverage",
        "lint": "node scripts/lint.js",
        "lint:fix": "node scripts/lint.js --fix",
        "format": "node scripts/format.js",
        "quality": "npm run lint && npm run test && npm run test:coverage"
    }
}
```

### Integração com CI/CD

#### GitHub Actions

```yaml
# .github/workflows/quality.yml
name: Quality Assurance

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    
    - name: Install dependencies
      run: npm install
    
    - name: Run linting
      run: npm run lint
    
    - name: Run tests
      run: npm run test
    
    - name: Check coverage
      run: npm run test:coverage
    
    - name: Upload coverage
      uses: codecov/codecov-action@v2
```

### Extensões Personalizadas

#### Regra de Linting Personalizada

```javascript
// custom-rules/no-global-vars.js
module.exports = {
    name: 'no-global-vars',
    message: 'Avoid using global variables',
    severity: 'warning',
    check: (node, context) => {
        if (node.type === 'VariableDeclaration' && 
            context.scope === 'global' &&
            !node.name.startsWith('CONST_')) {
            return `Global variable '${node.name}' should be avoided`;
        }
        return null;
    }
};

// Registrar a regra
const linter = new QuasarLinter();
linter.addRule('no-global-vars', require('./custom-rules/no-global-vars'));
```

#### Asserção Personalizada

```javascript
// Estender o sistema de asserções
QuasarAssert.prototype.toBeValidEmail = function() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.actual)) {
        throw new Error(`Expected '${this.actual}' to be a valid email`);
    }
    return this;
};

// Uso
expect('usuario@example.com').toBeValidEmail(); // ✅
expect('email-inválido').toBeValidEmail();      // ❌
```

---

## 🎉 Conclusão

O Sistema de Testes e Qualidade da linguagem Quasar oferece uma solução completa e robusta para garantir a qualidade do código. Com suas ferramentas integradas de testes, linting, formatação e análise de cobertura, desenvolvedores podem:

- **Escrever código confiável** com testes abrangentes
- **Manter padrões de qualidade** com linting automatizado
- **Garantir consistência** com formatação automática
- **Medir efetividade** com análise de cobertura
- **Integrar facilmente** com workflows de desenvolvimento

### 🚀 Próximos Passos

1. **Configure** o sistema em seu projeto Quasar
2. **Escreva** seus primeiros testes seguindo os exemplos
3. **Configure** as regras de linting para seu contexto
4. **Automatize** a execução com scripts e CI/CD
5. **Monitore** a cobertura e melhore continuamente

### 📚 Recursos Adicionais

- [Documentação da Linguagem Quasar](./language-reference.md)
- [Guia de Boas Práticas](./best-practices.md)
- [Exemplos de Projetos](../examples/)
- [FAQ de Testes](./testing-faq.md)

---

*Documentação criada para o Sistema de Testes e Qualidade da Linguagem Quasar v1.0*
*Última atualização: Setembro 2025*