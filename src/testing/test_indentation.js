/**
 * Testes para Sistema de Indentação da Linguagem Quasar
 */

const QuasarAutoIndenter = require('../linting/quasar_auto_indenter');
const QuasarFormatter = require('../linting/quasar_formatter');
const QuasarQualityAnalyzer = require('../linting/quasar_quality_analyzer');
const fs = require('fs');
const path = require('path');

class IndentationTestSuite {
    constructor() {
        this.indenter = new QuasarAutoIndenter();
        this.formatter = new QuasarFormatter();
        this.analyzer = new QuasarQualityAnalyzer();
        this.testResults = [];
        this.passedTests = 0;
        this.failedTests = 0;
    }

    /**
     * Executa todos os testes
     */
    runAllTests() {
        console.log('🚀 Iniciando Testes de Indentação Quasar\n');
        
        this.testBasicIndentation();
        this.testFunctionIndentation();
        this.testClassIndentation();
        this.testControlStructures();
        this.testNestedStructures();
        this.testEdgeCases();
        this.testRealWorldExamples();
        this.testFormatterIntegration();
        this.testQualityAnalyzer();
        this.testPerformance();
        
        this.generateReport();
        return this.getResults();
    }

    /**
     * Testa indentação básica
     */
    testBasicIndentation() {
        this.startTestGroup('Indentação Básica');
        
        // Teste 1: Declaração de variável
        const test1Input = `star nome = "João"
star idade = 25`;
        const test1Expected = `star nome = "João"
star idade = 25
`;
        this.runTest('Declaração de variável', test1Input, test1Expected);
        
        // Teste 2: Função simples
        const test2Input = `orbit saudacao():
emit "Olá mundo"`;
        const test2Expected = `orbit saudacao():
    emit "Olá mundo"
`;
        this.runTest('Função simples', test2Input, test2Expected);
        
        // Teste 3: If statement
        const test3Input = `nebula idade >= 18:
emit "Maior de idade"
comet:
emit "Menor de idade"`;
        const test3Expected = `nebula idade >= 18:
    emit "Maior de idade"
comet:
    emit "Menor de idade"
`;
        this.runTest('If statement', test3Input, test3Expected);
    }

    /**
     * Testa indentação de funções
     */
    testFunctionIndentation() {
        this.startTestGroup('Indentação de Funções');
        
        // Função com parâmetros
        const test1Input = `orbit calcular(x, y, z):
star resultado = x + y * z
warp resultado`;
        const test1Expected = `orbit calcular(x, y, z):
    star resultado = x + y * z
    warp resultado
`;
        this.runTest('Função com parâmetros', test1Input, test1Expected);
        
        // Função com estruturas aninhadas
        const test2Input = `orbit processar_lista(items):
spin item in items:
nebula item > 0:
emit item
comet:
emit "Negativo"`;
        const test2Expected = `orbit processar_lista(items):
    spin item in items:
        nebula item > 0:
            emit item
        comet:
            emit "Negativo"
`;
        this.runTest('Função com estruturas aninhadas', test2Input, test2Expected);
    }

    /**
     * Testa indentação de classes
     */
    testClassIndentation() {
        this.startTestGroup('Indentação de Classes');
        
        const test1Input = `galaxy Pessoa:
orbit __init__(self, nome):
self.nome = nome

orbit saudacao(self):
emit "Olá, eu sou " + self.nome`;
        const test1Expected = `galaxy Pessoa:
    orbit __init__(self, nome):
        self.nome = nome
    
    orbit saudacao(self):
        emit "Olá, eu sou " + self.nome
`;
        this.runTest('Classe simples', test1Input, test1Expected);
        
        // Classe com herança
        const test2Input = `galaxy Estudante(Pessoa):
orbit estudar(self):
emit "Estudando..."
orbit nota(self, disciplina):
warp self.notas[disciplina]`;
        const test2Expected = `galaxy Estudante(Pessoa):
    orbit estudar(self):
        emit "Estudando..."
    orbit nota(self, disciplina):
        warp self.notas[disciplina]
`;
        this.runTest('Classe com herança', test2Input, test2Expected);
    }

    /**
     * Testa estruturas de controle
     */
    testControlStructures() {
        this.startTestGroup('Estruturas de Controle');
        
        // While loop
        const test1Input = `star contador = 0
void contador < 10:
emit contador
contador += 1`;
        const test1Expected = `star contador = 0
void contador < 10:
    emit contador
    contador += 1
`;
        this.runTest('While loop', test1Input, test1Expected);
        
        // For loop
        const test2Input = `spin i in range(10):
emit i
nebula i % 2 == 0:
emit "Par"`;
        const test2Expected = `spin i in range(10):
    emit i
    nebula i % 2 == 0:
        emit "Par"
`;
        this.runTest('For loop', test2Input, test2Expected);
        
        // Try-catch
        const test3Input = `nova:
star resultado = operacao_perigosa()
emit resultado
eclipse erro:
emit "Erro: " + erro
cosmos:
emit "Finalizado"`;
        const test3Expected = `nova:
    star resultado = operacao_perigosa()
    emit resultado
eclipse erro:
    emit "Erro: " + erro
cosmos:
    emit "Finalizado"
`;
        this.runTest('Try-catch-finally', test3Input, test3Expected);
        
        // Match statement
        const test4Input = `match valor:
case 1:
emit "Um"
case 2:
emit "Dois"
default:
emit "Outro"`;
        const test4Expected = `match valor:
    case 1:
        emit "Um"
    case 2:
        emit "Dois"
    default:
        emit "Outro"
`;
        this.runTest('Match statement', test4Input, test4Expected);
    }

    /**
     * Testa estruturas aninhadas
     */
    testNestedStructures() {
        this.startTestGroup('Estruturas Aninhadas');
        
        const complexInput = `orbit processarDados(dados):
spin item in dados:
nebula item.tipo == "importante":
nova:
star resultado = processar(item)
nebula resultado.sucesso:
emit "Processado: " + item.nome
storage.salvar(resultado)
comet:
emit "Falha no processamento"
eclipse erro:
emit "Erro: " + str(erro)
log.error(erro)
cosmos:
cleanup()`;
        
        const complexExpected = `orbit processarDados(dados):
    spin item in dados:
        nebula item.tipo == "importante":
            nova:
                star resultado = processar(item)
                nebula resultado.sucesso:
                    emit "Processado: " + item.nome
                    storage.salvar(resultado)
                comet:
                    emit "Falha no processamento"
            eclipse erro:
                emit "Erro: " + str(erro)
                log.error(erro)
            cosmos:
                cleanup()
`;
        this.runTest('Estrutura complexa aninhada', complexInput, complexExpected);
    }

    /**
     * Testa casos extremos
     */
    testEdgeCases() {
        this.startTestGroup('Casos Extremos');
        
        // Linhas vazias
        const test1Input = `orbit teste():

emit "teste"


warp "resultado"`;
        const test1Expected = `orbit teste():
    
    emit "teste"
    
    
    warp "resultado"
`;
        this.runTest('Linhas vazias', test1Input, test1Expected);
        
        // Comentários
        const test2Input = `# Comentário inicial
orbit funcao():
# Comentário interno
emit "teste"
# Outro comentário`;
        const test2Expected = `# Comentário inicial
orbit funcao():
    # Comentário interno
    emit "teste"
    # Outro comentário
`;
        this.runTest('Comentários', test2Input, test2Expected);
        
        // Indentação mista (espaços e tabs)
        const test3Input = `orbit teste():
	emit "com tab"
    emit "com espaços"`;
        const test3Expected = `orbit teste():
    emit "com tab"
    emit "com espaços"
`;
        this.runTest('Indentação mista', test3Input, test3Expected);
    }

    /**
     * Testa exemplos do mundo real
     */
    testRealWorldExamples() {
        this.startTestGroup('Exemplos Reais');
        
        // Sistema de banco de dados
        const dbExample = `galaxy DatabaseManager:
orbit __init__(self, connection_string):
self.conn = constellation connection_string

orbit executar_query(self, sql, params):
nova:
star cursor = pulsar sql, params
star resultados = cursor.fetchall()
warp resultados
eclipse erro:
emit "Erro na query: " + str(erro)
warp space
cosmos:
nebula cursor:
cursor.close()

orbit criar_tabela(self, nome, schema):
blackhole nome, schema

orbit inserir_dados(self, tabela, dados):
meteorite tabela, dados`;

        const dbExpected = `galaxy DatabaseManager:
    orbit __init__(self, connection_string):
        self.conn = constellation connection_string
    
    orbit executar_query(self, sql, params):
        nova:
            star cursor = pulsar sql, params
            star resultados = cursor.fetchall()
            warp resultados
        eclipse erro:
            emit "Erro na query: " + str(erro)
            warp space
        cosmos:
            nebula cursor:
                cursor.close()
    
    orbit criar_tabela(self, nome, schema):
        blackhole nome, schema
    
    orbit inserir_dados(self, tabela, dados):
        meteorite tabela, dados
`;
        this.runTest('Sistema de banco de dados', dbExample, dbExpected);
        
        // Sistema de análise de dados
        const analysisExample = `orbit analisar_vendas(dados_vendas):
star total_vendas = 0
star vendas_por_categoria = {}

spin venda in dados_vendas:
total_vendas += venda.valor
nebula venda.categoria in vendas_por_categoria:
vendas_por_categoria[venda.categoria] += venda.valor
comet:
vendas_por_categoria[venda.categoria] = venda.valor

star relatorio = {
"total": total_vendas,
"por_categoria": vendas_por_categoria,
"media_por_venda": total_vendas / len(dados_vendas)
}

warp relatorio`;

        const analysisExpected = `orbit analisar_vendas(dados_vendas):
    star total_vendas = 0
    star vendas_por_categoria = {}
    
    spin venda in dados_vendas:
        total_vendas += venda.valor
        nebula venda.categoria in vendas_por_categoria:
            vendas_por_categoria[venda.categoria] += venda.valor
        comet:
            vendas_por_categoria[venda.categoria] = venda.valor
    
    star relatorio = {
        "total": total_vendas,
        "por_categoria": vendas_por_categoria,
        "media_por_venda": total_vendas / len(dados_vendas)
    }
    
    warp relatorio
`;
        this.runTest('Sistema de análise', analysisExample, analysisExpected);
    }

    /**
     * Testa integração com formatter
     */
    testFormatterIntegration() {
        this.startTestGroup('Integração com Formatter');
        
        const input = `orbit teste():
emit"sem espaço"
star x=1+2*3
nebula x>5:emit"maior"`;
        
        try {
            const formatted = this.formatter.formatCode(input);
            const hasCorrectIndentation = formatted.includes('    emit');
            
            this.runTest(
                'Integração formatter',
                input,
                null, // Não verificamos o resultado exato, apenas se não deu erro
                () => hasCorrectIndentation
            );
        } catch (error) {
            this.addTestResult('Integração formatter', false, `Erro: ${error.message}`);
        }
    }

    /**
     * Testa analisador de qualidade
     */
    testQualityAnalyzer() {
        this.startTestGroup('Analisador de Qualidade');
        
        const goodCode = `orbit calcular_media(numeros):
    """Calcula a média de uma lista de números"""
    nebula not numeros:
        warp 0
    
    star soma = 0
    spin numero in numeros:
        soma += numero
    
    warp soma / len(numeros)`;
        
        const badCode = `orbit x(a,b,c,d,e,f,g):
x=a+b+c+d+e+f+g
nebula x>100:emit"muito grande"
comet:emit"ok"`;
        
        try {
            const goodReport = this.analyzer.analyze(goodCode);
            const badReport = this.analyzer.analyze(badCode);
            
            const goodQuality = goodReport.qualityScore > 80;
            const badQuality = badReport.qualityScore < 50;
            
            this.runTest(
                'Código de boa qualidade',
                goodCode,
                null,
                () => goodQuality
            );
            
            this.runTest(
                'Código de má qualidade',
                badCode,
                null,
                () => badQuality
            );
        } catch (error) {
            this.addTestResult('Analisador qualidade', false, `Erro: ${error.message}`);
        }
    }

    /**
     * Testa performance
     */
    testPerformance() {
        this.startTestGroup('Performance');
        
        // Gerar código grande para teste de performance
        const largeCode = this.generateLargeCode(1000);
        
        const startTime = Date.now();
        try {
            const result = this.indenter.indent(largeCode);
            const endTime = Date.now();
            const duration = endTime - startTime;
            
            // Deve processar em menos de 5 segundos
            const isPerformant = duration < 5000;
            
            this.runTest(
                `Performance (${largeCode.split('\n').length} linhas)`,
                'código grande',
                null,
                () => isPerformant,
                `Tempo: ${duration}ms`
            );
        } catch (error) {
            this.addTestResult('Performance', false, `Erro: ${error.message}`);
        }
    }

    /**
     * Gera código grande para teste de performance
     */
    generateLargeCode(numLines) {
        const patterns = [
            'star variavel{i} = {i}',
            'emit "Linha {i}"',
            'nebula {i} % 2 == 0:',
            '    emit "Par: {i}"',
            'comet:',
            '    emit "Ímpar: {i}"'
        ];
        
        let code = [];
        for (let i = 0; i < numLines; i++) {
            const pattern = patterns[i % patterns.length];
            code.push(pattern.replace(/{i}/g, i));
        }
        
        return code.join('\n');
    }

    /**
     * Executa um teste individual
     */
    runTest(name, input, expected, customValidator = null, extraInfo = '') {
        try {
            const result = this.indenter.indent(input);
            
            let passed;
            let errorMsg = '';
            
            if (customValidator) {
                passed = customValidator();
            } else if (expected !== null) {
                passed = result === expected;
                if (!passed) {
                    errorMsg = `\nEsperado:\n"${expected}"\nRecebido:\n"${result}"`;
                }
            } else {
                passed = result !== null && result !== undefined;
            }
            
            this.addTestResult(name, passed, errorMsg + (extraInfo ? ` | ${extraInfo}` : ''));
            
        } catch (error) {
            this.addTestResult(name, false, `Erro: ${error.message}`);
        }
    }

    /**
     * Inicia um grupo de testes
     */
    startTestGroup(groupName) {
        console.log(`\n📋 ${groupName}`);
        console.log('─'.repeat(40));
    }

    /**
     * Adiciona resultado de teste
     */
    addTestResult(testName, passed, details = '') {
        const result = {
            name: testName,
            passed,
            details
        };
        
        this.testResults.push(result);
        
        if (passed) {
            this.passedTests++;
            console.log(`✅ ${testName}`);
        } else {
            this.failedTests++;
            console.log(`❌ ${testName}${details ? ': ' + details : ''}`);
        }
    }

    /**
     * Gera relatório final
     */
    generateReport() {
        const total = this.passedTests + this.failedTests;
        const successRate = ((this.passedTests / total) * 100).toFixed(1);
        
        console.log('\n' + '='.repeat(50));
        console.log('📊 RELATÓRIO FINAL DE TESTES');
        console.log('='.repeat(50));
        console.log(`Total de testes: ${total}`);
        console.log(`✅ Passou: ${this.passedTests}`);
        console.log(`❌ Falhou: ${this.failedTests}`);
        console.log(`📈 Taxa de sucesso: ${successRate}%`);
        
        if (this.failedTests > 0) {
            console.log('\n🔍 Testes que falharam:');
            this.testResults.filter(r => !r.passed).forEach(r => {
                console.log(`   • ${r.name}: ${r.details}`);
            });
        }
        
        console.log('\n' + '='.repeat(50));
    }

    /**
     * Retorna resultados dos testes
     */
    getResults() {
        return {
            total: this.passedTests + this.failedTests,
            passed: this.passedTests,
            failed: this.failedTests,
            successRate: ((this.passedTests / (this.passedTests + this.failedTests)) * 100),
            details: this.testResults
        };
    }

    /**
     * Salva resultados em arquivo
     */
    saveResults(filePath) {
        const results = {
            timestamp: new Date().toISOString(),
            summary: this.getResults(),
            testDetails: this.testResults
        };
        
        fs.writeFileSync(filePath, JSON.stringify(results, null, 2));
        console.log(`📄 Resultados salvos em: ${filePath}`);
    }
}

// Executar testes se arquivo for executado diretamente
if (require.main === module) {
    const testSuite = new IndentationTestSuite();
    const results = testSuite.runAllTests();
    
    // Salvar resultados
    const resultsPath = path.join(__dirname, 'indentation_test_results.json');
    testSuite.saveResults(resultsPath);
    
    // Exit code baseado no sucesso dos testes
    process.exit(results.failed > 0 ? 1 : 0);
}

module.exports = IndentationTestSuite;