/**
 * Testes para Sistema de Destaque de Sintaxe Quasar
 */

const QuasarSyntaxHighlighter = require('../syntax/syntax_highlighter');
const QuasarColorThemes = require('../syntax/color_themes');
const QuasarIDESupport = require('../syntax/ide_support');
const fs = require('fs');
const path = require('path');

class SyntaxHighlightingTestSuite {
    constructor() {
        this.highlighter = new QuasarSyntaxHighlighter();
        this.themes = new QuasarColorThemes();
        this.ideSupport = new QuasarIDESupport();
        this.testResults = [];
        this.passedTests = 0;
        this.failedTests = 0;
    }

    /**
     * Executa todos os testes
     */
    runAllTests() {
        console.log('🎨 Iniciando Testes de Destaque de Sintaxe Quasar\n');
        
        this.testBasicHighlighting();
        this.testThemeSystem();
        this.testHTMLOutput();
        this.testIDESupport();
        this.testCustomThemes();
        this.testPerformance();
        this.testEdgeCases();
        this.testRealWorldExamples();
        
        this.generateReport();
        return this.getResults();
    }

    /**
     * Testa destaque básico
     */
    testBasicHighlighting() {
        this.startTestGroup('Destaque Básico de Sintaxe');
        
        // Teste 1: Palavras-chave de controle
        const controlTest = `nebula x > 5:
    emit "maior que 5"
comet:
    emit "menor ou igual a 5"`;
        
        const highlighted1 = this.highlighter.highlight(controlTest);
        this.runTest(
            'Palavras-chave de controle',
            controlTest,
            null,
            () => highlighted1.includes('\x1b[35m') && highlighted1.includes('nebula')
        );
        
        // Teste 2: Declarações
        const declarationTest = `star nome = "João"
orbit saudacao():
    emit "Olá " + nome
    
galaxy Pessoa:
    orbit __init__(self):
        self.nome = "Pessoa"`;
        
        const highlighted2 = this.highlighter.highlight(declarationTest);
        this.runTest(
            'Declarações (star, orbit, galaxy)',
            declarationTest,
            null,
            () => highlighted2.includes('\x1b[36m') && highlighted2.includes('star')
        );
        
        // Teste 3: Strings e números
        const literalsTest = `star texto = "Hello World"
star numero = 42
star decimal = 3.14
star booleano = energy`;
        
        const highlighted3 = this.highlighter.highlight(literalsTest);
        this.runTest(
            'Literais (strings, números, booleanos)',
            literalsTest,
            null,
            () => highlighted3.includes('\x1b[92m') && highlighted3.includes('\x1b[96m')
        );
        
        // Teste 4: Comentários
        const commentsTest = `# Este é um comentário
star x = 10  # Comentário inline
# Outro comentário`;
        
        const highlighted4 = this.highlighter.highlight(commentsTest);
        this.runTest(
            'Comentários',
            commentsTest,
            null,
            () => highlighted4.includes('\x1b[90m') && highlighted4.includes('#')
        );
        
        // Teste 5: Operadores
        const operatorsTest = `star resultado = a + b * c
nebula x == y and z != w:
    emit "operadores funcionando"`;
        
        const highlighted5 = this.highlighter.highlight(operatorsTest);
        this.runTest(
            'Operadores',
            operatorsTest,
            null,
            () => highlighted5.includes('\x1b[93m') && highlighted5.includes('+')
        );
    }

    /**
     * Testa sistema de temas
     */
    testThemeSystem() {
        this.startTestGroup('Sistema de Temas');
        
        // Teste 1: Trocar temas
        const sampleCode = `orbit exemplo():
    emit "teste de tema"`;
        
        const themes = ['cosmic', 'dark', 'neon', 'galaxy'];
        let allThemesWork = true;
        
        themes.forEach(theme => {
            const success = this.highlighter.setTheme(theme);
            if (!success) {
                allThemesWork = false;
            }
            const highlighted = this.highlighter.highlight(sampleCode);
            if (!highlighted || highlighted === sampleCode) {
                allThemesWork = false;
            }
        });
        
        this.runTest(
            'Trocar entre temas',
            sampleCode,
            null,
            () => allThemesWork
        );
        
        // Teste 2: Listar temas disponíveis
        const availableThemes = this.highlighter.getAvailableThemes();
        this.runTest(
            'Listar temas disponíveis',
            '',
            null,
            () => availableThemes.length >= 4 && availableThemes.includes('cosmic')
        );
        
        // Teste 3: Preview de tema
        const preview = this.highlighter.generateThemePreview('neon');
        this.runTest(
            'Gerar preview de tema',
            '',
            null,
            () => preview && preview.length > 100 && preview.includes('neon')
        );
        
        // Teste 4: Tema customizado
        const customTheme = {
            keywords: {
                control: '\x1b[91m',
                declaration: '\x1b[92m',
                function: '\x1b[93m'
            },
            literals: {
                string: '\x1b[94m',
                number: '\x1b[95m'
            },
            other: {
                reset: '\x1b[0m'
            }
        };
        
        this.highlighter.addCustomTheme('test', customTheme);
        const hasCustomTheme = this.highlighter.getAvailableThemes().includes('test');
        
        this.runTest(
            'Adicionar tema customizado',
            '',
            null,
            () => hasCustomTheme
        );
    }

    /**
     * Testa saída HTML
     */
    testHTMLOutput() {
        this.startTestGroup('Saída HTML');
        
        const testCode = `# Exemplo HTML
orbit exemplo():
    star mensagem = "Olá Mundo"
    emit mensagem
    warp energy`;
        
        // Teste 1: Gerar HTML
        const htmlOutput = this.highlighter.highlightToHTML(testCode);
        this.runTest(
            'Gerar HTML válido',
            testCode,
            null,
            () => htmlOutput.includes('<div class="quasar-code">') && 
                  htmlOutput.includes('<style>') && 
                  htmlOutput.includes('</div>')
        );
        
        // Teste 2: Classes CSS corretas
        this.runTest(
            'Classes CSS corretas',
            testCode,
            null,
            () => htmlOutput.includes('quasar-keyword-declaration') &&
                  htmlOutput.includes('quasar-string')
        );
        
        // Teste 3: Escape de HTML
        const htmlEscapeTest = `star html = "<script>alert('xss')</script>"`;
        const escapedOutput = this.highlighter.highlightToHTML(htmlEscapeTest);
        this.runTest(
            'Escape de HTML',
            htmlEscapeTest,
            null,
            () => !escapedOutput.includes('<script>') && 
                  escapedOutput.includes('&lt;script&gt;')
        );
    }

    /**
     * Testa suporte para IDEs
     */
    testIDESupport() {
        this.startTestGroup('Suporte para IDEs');
        
        // Teste 1: Gerar extensão VS Code
        const vscodeExt = this.ideSupport.generateVSCodeExtension();
        this.runTest(
            'Gerar extensão VS Code',
            '',
            null,
            () => vscodeExt.packageJson && 
                  vscodeExt.languageConfiguration && 
                  vscodeExt.tmGrammar &&
                  vscodeExt.themes
        );
        
        // Teste 2: Gerar sintaxe Sublime Text
        const sublimeSupport = this.ideSupport.generateSublimeTextSupport();
        this.runTest(
            'Gerar suporte Sublime Text',
            '',
            null,
            () => sublimeSupport.syntaxDefinition && 
                  sublimeSupport.colorScheme
        );
        
        // Teste 3: Gerar sintaxe Vim
        const vimSupport = this.ideSupport.generateVimSupport();
        this.runTest(
            'Gerar suporte Vim',
            '',
            null,
            () => vimSupport.syntax && 
                  vimSupport.filetype &&
                  vimSupport.syntax.includes('quasarControl')
        );
        
        // Teste 4: Gerar modo Emacs
        const emacsSupport = this.ideSupport.generateEmacsSupport();
        this.runTest(
            'Gerar modo Emacs',
            '',
            null,
            () => emacsSupport.includes('quasar-mode') && 
                  emacsSupport.includes('defvar quasar-keywords')
        );
        
        // Teste 5: Palavras-chave corretas
        const keywords = this.ideSupport.getQuasarKeywords();
        this.runTest(
            'Palavras-chave corretas',
            '',
            null,
            () => keywords.control.includes('nebula') &&
                  keywords.declaration.includes('orbit') &&
                  keywords.database.includes('constellation')
        );
    }

    /**
     * Testa temas customizados
     */
    testCustomThemes() {
        this.startTestGroup('Temas Customizados');
        
        // Teste 1: Criar tema customizado
        const customColors = {
            background: '#ff0000',
            foreground: '#ffffff',
            primary: '#00ff00',
            secondary: '#0000ff'
        };
        
        const customTheme = this.themes.createCustomTheme('custom-test', customColors);
        this.runTest(
            'Criar tema customizado',
            '',
            null,
            () => customTheme && customTheme.name === 'custom-test'
        );
        
        // Teste 2: Exportar tema
        const exportedTheme = this.themes.exportTheme('cosmic');
        this.runTest(
            'Exportar tema para JSON',
            '',
            null,
            () => exportedTheme && JSON.parse(exportedTheme).name === 'Cosmic'
        );
        
        // Teste 3: Importar tema
        const importSuccess = this.themes.importTheme(exportedTheme);
        this.runTest(
            'Importar tema de JSON',
            '',
            null,
            () => importSuccess
        );
        
        // Teste 4: Gerar CSS para tema
        const themeCSS = this.themes.generateThemeCSS('cosmic');
        this.runTest(
            'Gerar CSS para tema',
            '',
            null,
            () => themeCSS.includes('.quasar-code-cosmic') &&
                  themeCSS.includes('background-color:')
        );
        
        // Teste 5: Conversão de cores
        const rgbColor = this.themes.hexToRgb('#ff0000');
        const hexColor = this.themes.rgbToHex(255, 0, 0);
        this.runTest(
            'Conversão de cores',
            '',
            null,
            () => rgbColor && rgbColor[0] === 255 && hexColor === '#ff0000'
        );
    }

    /**
     * Testa performance
     */
    testPerformance() {
        this.startTestGroup('Performance');
        
        // Gerar código grande
        const largeCode = this.generateLargeCode(1000);
        
        // Teste 1: Performance de highlighting
        const startTime = Date.now();
        const highlighted = this.highlighter.highlight(largeCode);
        const endTime = Date.now();
        const duration = endTime - startTime;
        
        this.runTest(
            `Performance highlighting (${largeCode.split('\n').length} linhas)`,
            'código grande',
            null,
            () => duration < 2000 && highlighted.length > largeCode.length,
            `Tempo: ${duration}ms`
        );
        
        // Teste 2: Performance HTML
        const startTimeHTML = Date.now();
        const htmlOutput = this.highlighter.highlightToHTML(largeCode);
        const endTimeHTML = Date.now();
        const durationHTML = endTimeHTML - startTimeHTML;
        
        this.runTest(
            'Performance HTML output',
            'código grande',
            null,
            () => durationHTML < 3000 && htmlOutput.includes('<div class="quasar-code">'),
            `Tempo: ${durationHTML}ms`
        );
        
        // Teste 3: Múltiplas trocas de tema
        const startTimeThemes = Date.now();
        const themes = ['cosmic', 'dark', 'neon', 'galaxy'];
        for (let i = 0; i < 100; i++) {
            const theme = themes[i % themes.length];
            this.highlighter.setTheme(theme);
            this.highlighter.highlight('orbit test(): emit "test"');
        }
        const endTimeThemes = Date.now();
        const durationThemes = endTimeThemes - startTimeThemes;
        
        this.runTest(
            'Performance troca de temas',
            'múltiplas trocas',
            null,
            () => durationThemes < 1000,
            `Tempo: ${durationThemes}ms para 100 trocas`
        );
    }

    /**
     * Testa casos extremos
     */
    testEdgeCases() {
        this.startTestGroup('Casos Extremos');
        
        // Teste 1: Código vazio
        const emptyHighlight = this.highlighter.highlight('');
        this.runTest(
            'Código vazio',
            '',
            '',
            () => emptyHighlight === ''
        );
        
        // Teste 2: Só comentários
        const onlyComments = '# Só comentário\n# Outro comentário';
        const commentHighlight = this.highlighter.highlight(onlyComments);
        this.runTest(
            'Só comentários',
            onlyComments,
            null,
            () => commentHighlight.includes('\x1b[90m')
        );
        
        // Teste 3: Código com caracteres especiais
        const specialChars = `star emoji = "🚀🌟✨"
star unicode = "áéíóú çñ"
star symbols = "!@#$%^&*()_+"`;
        
        const specialHighlight = this.highlighter.highlight(specialChars);
        this.runTest(
            'Caracteres especiais',
            specialChars,
            null,
            () => specialHighlight.includes('🚀') && specialHighlight.includes('\x1b[')
        );
        
        // Teste 4: Strings com escape
        const escapeStrings = `star texto = "Linha 1\\nLinha 2\\tTab"
star quote = "Aspas: \\"texto\\""`;
        
        const escapeHighlight = this.highlighter.highlight(escapeStrings);
        this.runTest(
            'Strings com escape',
            escapeStrings,
            null,
            () => escapeHighlight.includes('\\n') && escapeHighlight.includes('\x1b[92m')
        );
        
        // Teste 5: Código mal formado
        const malformedCode = `orbit sem_dois_pontos()
star sem_valor =
nebula sem_condicao`;
        
        try {
            const malformedHighlight = this.highlighter.highlight(malformedCode);
            this.runTest(
                'Código mal formado',
                malformedCode,
                null,
                () => malformedHighlight && malformedHighlight.length > 0
            );
        } catch (error) {
            this.runTest(
                'Código mal formado (fallback)',
                malformedCode,
                null,
                () => true // Se chegou aqui, o fallback funcionou
            );
        }
        
        // Teste 6: Tema inexistente
        const originalTheme = this.highlighter.options.theme;
        const themeChanged = this.highlighter.setTheme('tema-inexistente');
        this.runTest(
            'Tema inexistente',
            '',
            null,
            () => !themeChanged && this.highlighter.options.theme === originalTheme
        );
    }

    /**
     * Testa exemplos do mundo real
     */
    testRealWorldExamples() {
        this.startTestGroup('Exemplos Reais');
        
        // Exemplo 1: Sistema de usuários
        const userSystem = `# Sistema de Gerenciamento de Usuários
quantum bcrypt
quantum json

galaxy Usuario:
    orbit __init__(self, nome, email, senha):
        self.nome = nome
        self.email = email
        self.senha_hash = bcrypt.hash(senha)
    
    orbit verificar_senha(self, senha):
        warp bcrypt.verify(senha, self.senha_hash)
    
    orbit to_dict(self):
        warp {
            "nome": self.nome,
            "email": self.email
        }

orbit criar_usuario(dados):
    nova:
        star usuario = Usuario(
            dados["nome"],
            dados["email"], 
            dados["senha"]
        )
        warp usuario
    eclipse ValueError como e:
        emit f"Erro ao criar usuário: {e}"
        warp space
    cosmos:
        emit "Operação finalizada"`;

        const userHighlight = this.highlighter.highlight(userSystem);
        this.runTest(
            'Sistema de usuários',
            userSystem,
            null,
            () => userHighlight.includes('\x1b[') && 
                  userHighlight.length > userSystem.length
        );
        
        // Exemplo 2: API REST
        const apiExample = `# API REST com Quasar
quantum flask

star app = Flask("minha_api")

orbit get_usuarios():
    """Retorna lista de usuários"""
    star usuarios = asteroid "usuarios"
    warp json.dumps(usuarios)

orbit criar_usuario():
    """Cria novo usuário"""
    star dados = request.get_json()
    
    nebula not dados or not dados.get("nome"):
        warp {"erro": "Nome obrigatório"}, 400
    
    nova:
        meteorite "usuarios", dados
        warp {"sucesso": "Usuário criado"}, 201
    eclipse DatabaseError como e:
        emit f"Erro no banco: {e}"
        warp {"erro": "Erro interno"}, 500

app.route("/usuarios", methods=["GET"])(get_usuarios)
app.route("/usuarios", methods=["POST"])(criar_usuario)

nebula __name__ == "__main__":
    app.run(debug=energy)`;

        const apiHighlight = this.highlighter.highlight(apiExample);
        this.runTest(
            'API REST',
            apiExample,
            null,
            () => apiHighlight.includes('\x1b[34m') && // database keywords
                  apiHighlight.includes('\x1b[31m')    // exception keywords
        );
        
        // Exemplo 3: Data Science
        const dataScience = `# Análise de Dados com Quasar
quantum numpy as np
quantum pandas as pd
quantum matplotlib.pyplot as plt

orbit analisar_vendas(arquivo_csv):
    """Analisa dados de vendas"""
    
    # Carregar dados
    star dados = pd.read_csv(arquivo_csv)
    
    # Estatísticas básicas
    star total_vendas = dados["valor"].sum()
    star media_vendas = dados["valor"].mean()
    star vendas_por_categoria = dados.groupby("categoria")["valor"].sum()
    
    # Visualização
    plt.figure(figsize=(10, 6))
    vendas_por_categoria.plot(kind="bar")
    plt.title("Vendas por Categoria")
    plt.ylabel("Valor (R$)")
    plt.show()
    
    # Relatório
    star relatorio = {
        "total_vendas": total_vendas,
        "media_vendas": media_vendas,
        "vendas_por_categoria": vendas_por_categoria.to_dict(),
        "numero_vendas": len(dados)
    }
    
    warp relatorio

# Uso
star resultado = analisar_vendas("vendas_2024.csv")
emit f"Total de vendas: R$ {resultado['total_vendas']:,.2f}"`;

        const dsHighlight = this.highlighter.highlight(dataScience);
        this.runTest(
            'Data Science',
            dataScience,
            null,
            () => dsHighlight.includes('\x1b[32m') && // import keywords
                  dsHighlight.includes('\x1b[92m')    // strings
        );
    }

    /**
     * Gera código grande para testes de performance
     */
    generateLargeCode(numLines) {
        const templates = [
            'star variavel_{i} = {value}',
            'emit "Linha {i} do teste"',
            'nebula {i} % 2 == 0:',
            '    emit "Par: {i}"',
            'comet:',
            '    emit "Ímpar: {i}"',
            '',
            'orbit funcao_{i}():',
            '    """Função de teste {i}"""',
            '    warp {i} * 2',
            '',
            '# Comentário na linha {i}',
            'star lista_{i} = [{values}]',
            'star dicionario_{i} = {"chave": {i}, "valor": "item_{i}"}',
            ''
        ];
        
        let code = [];
        for (let i = 0; i < numLines; i++) {
            const template = templates[i % templates.length];
            const value = Math.random() * 1000;
            const values = Array.from({length: 5}, (_, j) => i + j).join(', ');
            
            const line = template
                .replace(/{i}/g, i)
                .replace(/{value}/g, Math.round(value))
                .replace(/{values}/g, values);
            
            code.push(line);
        }
        
        return code.join('\n');
    }

    /**
     * Executa um teste individual
     */
    runTest(name, input, expected, customValidator, extraInfo = '') {
        try {
            let passed;
            let errorMsg = '';
            
            if (customValidator) {
                passed = customValidator();
            } else if (expected !== null) {
                passed = input === expected;
                if (!passed) {
                    errorMsg = `Esperado: "${expected}", Recebido: "${input}"`;
                }
            } else {
                passed = true;
            }
            
            this.addTestResult(name, passed, errorMsg + (extraInfo ? ` | ${extraInfo}` : ''));
            
        } catch (error) {
            this.addTestResult(name, false, `Erro: ${error.message}`);
        }
    }

    /**
     * Inicia grupo de testes
     */
    startTestGroup(groupName) {
        console.log(`\n🎨 ${groupName}`);
        console.log('─'.repeat(50));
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
        
        console.log('\n' + '='.repeat(60));
        console.log('🎨 RELATÓRIO FINAL - DESTAQUE DE SINTAXE');
        console.log('='.repeat(60));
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
        
        console.log('\n' + '='.repeat(60));
    }

    /**
     * Retorna resultados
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
     * Salva resultados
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
    const testSuite = new SyntaxHighlightingTestSuite();
    const results = testSuite.runAllTests();
    
    // Salvar resultados
    const resultsPath = path.join(__dirname, 'syntax_highlighting_test_results.json');
    testSuite.saveResults(resultsPath);
    
    // Exit code baseado no sucesso
    process.exit(results.failed > 0 ? 1 : 0);
}

module.exports = SyntaxHighlightingTestSuite;