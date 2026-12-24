/**
 * Quasar Auto Indenter
 * Sistema avançado de indentação automática para a linguagem Quasar
 */

const { TokenType } = require('../lexer/tokens');
const Lexer = require('../lexer/lexer');

class QuasarAutoIndenter {
    constructor(options = {}) {
        this.options = {
            indentSize: 4,
            indentType: 'spaces', // 'spaces' or 'tabs'
            preserveEmptyLines: true,
            maxEmptyLines: 2,
            alignMultilineExpressions: true,
            alignParameters: true,
            alignDictionaryValues: true,
            smartIndentation: true,
            ...options
        };
        
        // Palavras-chave que aumentam indentação
        this.indentKeywords = new Set([
            TokenType.ORBIT,      // função
            TokenType.GALAXY,     // classe
            TokenType.INTERFACE,  // interface
            TokenType.NEBULA,     // if
            TokenType.COMET,      // else
            TokenType.VOID,       // while
            TokenType.SPIN,       // for
            TokenType.FOREACH,    // foreach
            TokenType.NOVA,       // try
            TokenType.ECLIPSE,    // except
            TokenType.COSMOS,     // finally
            TokenType.MATCH,      // match
            TokenType.CASE,       // case
            TokenType.DEFAULT     // default
        ]);
        
        // Palavras-chave que diminuem indentação
        this.dedentKeywords = new Set([
            TokenType.COMET,      // else
            TokenType.ECLIPSE,    // except
            TokenType.COSMOS,     // finally
            TokenType.CASE,       // case
            TokenType.DEFAULT     // default
        ]);
        
        // Tokens que requerem ':' e indentação
        this.colonKeywords = new Set([
            TokenType.ORBIT,      // função
            TokenType.GALAXY,     // classe
            TokenType.INTERFACE,  // interface
            TokenType.NEBULA,     // if
            TokenType.COMET,      // else
            TokenType.VOID,       // while
            TokenType.SPIN,       // for
            TokenType.FOREACH,    // foreach
            TokenType.NOVA,       // try
            TokenType.ECLIPSE,    // except
            TokenType.COSMOS,     // finally
            TokenType.MATCH,      // match
            TokenType.CASE,       // case
            TokenType.DEFAULT     // default
        ]);
    }

    /**
     * Indenta código Quasar automaticamente
     * @param {string} code - Código fonte a ser indentado
     * @returns {string} - Código com indentação corrigida
     */
    indent(code) {
        try {
            const lexer = new Lexer(code);
            const tokens = lexer.scanTokens();
            
            return this.indentFromTokens(tokens, code);
        } catch (error) {
            console.warn('Tokenização falhou, aplicando indentação básica:', error.message);
            return this.basicIndent(code);
        }
    }

    /**
     * Indentação baseada em tokens
     */
    indentFromTokens(tokens, originalCode) {
        const lines = originalCode.split('\n');
        const result = [];
        let indentLevel = 0;
        let inClass = false;
        let classIndentLevel = 0;
        
        // Mapear tokens por linha
        const tokensByLine = this.mapTokensByLine(tokens);
        
        for (let lineNum = 0; lineNum < lines.length; lineNum++) {
            const line = lines[lineNum];
            const trimmedLine = line.trim();
            const lineTokens = tokensByLine[lineNum + 1] || [];
            
            // Pular linhas vazias ou apenas com comentários
            if (!trimmedLine || trimmedLine.startsWith('#')) {
                result.push(this.preserveEmptyLine(line, indentLevel));
                continue;
            }
            
            // Detectar início/fim de classe
            const firstToken = lineTokens[0];
            if (firstToken && firstToken.type === TokenType.GALAXY) {
                inClass = true;
                classIndentLevel = indentLevel;
            }
            
            // Calcular indentação para esta linha
            let newIndentLevel = this.calculateIndentLevel(
                lineTokens, 
                indentLevel, 
                trimmedLine
            );
            
            // Ajuste especial para funções dentro de classes
            if (inClass && firstToken && firstToken.type === TokenType.ORBIT) {
                newIndentLevel = classIndentLevel + 1;
            }
            
            // Aplicar indentação
            const indentedLine = this.applyIndentation(trimmedLine, newIndentLevel);
            result.push(indentedLine);
            
            // Atualizar nível de indentação para próxima linha
            indentLevel = this.updateIndentLevel(lineTokens, newIndentLevel, trimmedLine);
            
            // Detectar fim de classe (simplificado)
            if (inClass && indentLevel <= classIndentLevel && 
                firstToken && firstToken.type !== TokenType.ORBIT) {
                inClass = false;
            }
        }
        
        return this.postProcess(result.join('\n'));
    }

    /**
     * Mapeia tokens por número de linha
     */
    mapTokensByLine(tokens) {
        const tokensByLine = {};
        
        tokens.forEach(token => {
            if (!tokensByLine[token.line]) {
                tokensByLine[token.line] = [];
            }
            tokensByLine[token.line].push(token);
        });
        
        return tokensByLine;
    }

    /**
     * Calcula o nível de indentação para uma linha
     */
    calculateIndentLevel(lineTokens, currentIndentLevel, line) {
        if (lineTokens.length === 0) return currentIndentLevel;
        
        const firstToken = lineTokens[0];
        const trimmedLine = line.trim();
        
        // Palavras-chave que diminuem indentação
        if (this.dedentKeywords.has(firstToken.type)) {
            return Math.max(0, currentIndentLevel - 1);
        }
        
        // Casos especiais para match/case - case e default ficam no nível do match
        if (firstToken.type === TokenType.CASE || firstToken.type === TokenType.DEFAULT) {
            return currentIndentLevel;
        }
        
        // Detectar fim de função/classe sem palavras-chave específicas
        if (firstToken.type === TokenType.ORBIT && currentIndentLevel > 0) {
            // Se estamos em uma classe e encontramos nova função
            return Math.max(0, currentIndentLevel - 1);
        }
        
        return currentIndentLevel;
    }

    /**
     * Atualiza o nível de indentação para a próxima linha
     */
    updateIndentLevel(lineTokens, currentIndentLevel, line) {
        if (lineTokens.length === 0) return currentIndentLevel;
        
        // Verifica se a linha termina com ':'
        const hasColon = line.endsWith(':');
        
        // Verifica se contém palavras-chave que aumentam indentação
        const hasIndentKeyword = lineTokens.some(token => 
            this.indentKeywords.has(token.type)
        );
        
        if (hasColon && hasIndentKeyword) {
            return currentIndentLevel + 1;
        }
        
        // Casos especiais para estruturas sem ':' explícito
        const firstToken = lineTokens[0];
        if (firstToken && firstToken.type === TokenType.MATCH) {
            return currentIndentLevel + 1;
        }
        
        // Para case e default dentro de match, aumentar indentação
        if (firstToken && (firstToken.type === TokenType.CASE || firstToken.type === TokenType.DEFAULT)) {
            return currentIndentLevel + 1;
        }
        
        return currentIndentLevel;
    }

    /**
     * Aplica indentação a uma linha
     */
    applyIndentation(line, indentLevel) {
        const indent = this.createIndent(indentLevel);
        return indent + line;
    }

    /**
     * Cria string de indentação
     */
    createIndent(level) {
        const size = level * this.options.indentSize;
        return this.options.indentType === 'tabs' 
            ? '\t'.repeat(level)
            : ' '.repeat(size);
    }

    /**
     * Preserva linhas vazias com indentação apropriada
     */
    preserveEmptyLine(line, indentLevel) {
        if (!this.options.preserveEmptyLines) {
            return '';
        }
        
        // Se a linha original tem conteúdo (comentário), preservar
        const trimmed = line.trim();
        if (trimmed) {
            return this.applyIndentation(trimmed, indentLevel);
        }
        
        return '';
    }

    /**
     * Indentação básica quando tokenização falha
     */
    basicIndent(code) {
        const lines = code.split('\n');
        const result = [];
        let indentLevel = 0;
        
        // Palavras-chave que aumentam indentação (versão string)
        const indentKeywords = [
            'orbit', 'galaxy', 'interface', 'nebula', 'comet', 
            'void', 'spin', 'foreach', 'nova', 'eclipse', 
            'cosmos', 'match', 'case', 'default'
        ];
        
        // Palavras-chave que diminuem indentação
        const dedentKeywords = ['comet', 'eclipse', 'cosmos', 'case', 'default'];
        
        for (const line of lines) {
            const trimmed = line.trim();
            
            // Pular linhas vazias ou comentários
            if (!trimmed || trimmed.startsWith('#')) {
                result.push(trimmed);
                continue;
            }
            
            // Diminuir indentação para certas palavras-chave
            const firstWord = trimmed.split(' ')[0];
            if (dedentKeywords.includes(firstWord)) {
                indentLevel = Math.max(0, indentLevel - 1);
            }
            
            // Aplicar indentação
            const indent = this.createIndent(indentLevel);
            result.push(indent + trimmed);
            
            // Aumentar indentação se necessário
            if (trimmed.endsWith(':')) {
                const hasIndentKeyword = indentKeywords.some(keyword => 
                    trimmed.startsWith(keyword + ' ') || trimmed === keyword + ':'
                );
                
                if (hasIndentKeyword) {
                    indentLevel++;
                }
            }
        }
        
        return this.postProcess(result.join('\n'));
    }

    /**
     * Pós-processamento para limpeza final
     */
    postProcess(code) {
        let processed = code;
        
        // Remover linhas em branco excessivas
        if (this.options.maxEmptyLines > 0) {
            const regex = new RegExp(`\\n{${this.options.maxEmptyLines + 1},}`, 'g');
            const replacement = '\n'.repeat(this.options.maxEmptyLines);
            processed = processed.replace(regex, replacement);
        }
        
        // Remover espaços em branco no final das linhas
        processed = processed.replace(/[ \t]+$/gm, '');
        
        // Garantir nova linha no final
        if (!processed.endsWith('\n')) {
            processed += '\n';
        }
        
        return processed;
    }

    /**
     * Indentação inteligente para estruturas específicas
     */
    smartIndentStructure(tokens) {
        // Implementação futura para indentação contextual mais avançada
        // Pode incluir:
        // - Alinhamento de parâmetros de função
        // - Alinhamento de valores de dicionário
        // - Indentação de expressões multilinha
        // - Tratamento especial para lambdas
        return tokens;
    }

    /**
     * Formata um arquivo inteiro
     */
    formatFile(filePath) {
        const fs = require('fs');
        if (!fs.existsSync(filePath)) {
            throw new Error(`Arquivo não encontrado: ${filePath}`);
        }
        
        const content = fs.readFileSync(filePath, 'utf8');
        return this.indent(content);
    }

    /**
     * Formata e salva arquivo
     */
    formatAndSave(filePath, outputPath = null) {
        const fs = require('fs');
        const formatted = this.formatFile(filePath);
        const targetPath = outputPath || filePath;
        
        fs.writeFileSync(targetPath, formatted, 'utf8');
        return `Arquivo formatado: ${targetPath}`;
    }

    /**
     * Validação de indentação
     */
    validateIndentation(code) {
        const lines = code.split('\n');
        const errors = [];
        let expectedIndent = 0;
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const trimmed = line.trim();
            
            if (!trimmed || trimmed.startsWith('#')) continue;
            
            // Calcular indentação atual
            const currentIndent = line.length - line.trimLeft().length;
            const expectedSize = expectedIndent * this.options.indentSize;
            
            if (currentIndent !== expectedSize) {
                errors.push({
                    line: i + 1,
                    expected: expectedSize,
                    actual: currentIndent,
                    content: trimmed
                });
            }
            
            // Atualizar indentação esperada para próxima linha
            // (lógica simplificada)
            if (trimmed.endsWith(':')) {
                expectedIndent++;
            }
        }
        
        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    /**
     * Configurações de indentação personalizadas por contexto
     */
    getContextualIndent(context) {
        const contextRules = {
            'function_params': this.options.alignParameters,
            'dictionary_values': this.options.alignDictionaryValues,
            'multiline_expr': this.options.alignMultilineExpressions
        };
        
        return contextRules[context] || false;
    }
}

module.exports = QuasarAutoIndenter;