/**
 * Clean Code Patterns for Quasar Language
 * Implementação de padrões Clean Code com nomenclatura cósmica
 */

const { QuasarException, CosmicValidator } = require('../exceptions/quasar_exceptions');
const { galaxy } = require('../oop/quasar_classes');

// ========== NAMING CONVENTIONS ==========

/**
 * CosmicNaming - Convenções de nomenclatura para Clean Code
 */
class CosmicNaming {
    /**
     * stellar_validate_name() - Valida se nome segue convenções
     */
    static stellar_validate_name(name, type = 'variable') {
        const rules = {
            variable: /^[a-z][a-zA-Z0-9_]*$/,
            function: /^[a-z][a-zA-Z0-9_]*$/,
            class: /^[A-Z][a-zA-Z0-9_]*$/,
            constant: /^[A-Z][A-Z0-9_]*$/,
            cosmic: /^(stellar|cosmic|galaxy|void|nova|pulsar|quantum|dimension|nebula|aurora)_[a-z][a-zA-Z0-9_]*$/
        };

        if (!rules[type]) {
            throw new QuasarException(`Unknown naming type: ${type}`);
        }

        return rules[type].test(name);
    }

    /**
     * cosmic_suggest_name() - Sugere nome melhor baseado em contexto
     */
    static cosmic_suggest_name(badName, context = {}) {
        const suggestions = [];
        
        // Remove abreviações comuns
        const abbreviations = {
            'usr': 'user',
            'mgr': 'manager',
            'cfg': 'config',
            'tmp': 'temporary',
            'str': 'string',
            'num': 'number',
            'obj': 'object',
            'arr': 'array',
            'fn': 'function',
            'cb': 'callback'
        };

        let suggested = badName;
        
        // Substitui abreviações
        Object.entries(abbreviations).forEach(([abbr, full]) => {
            suggested = suggested.replace(new RegExp(abbr, 'gi'), full);
        });

        // Adiciona prefixo cósmico se for método
        if (context.type === 'method') {
            const prefixes = ['stellar', 'cosmic', 'galaxy', 'void', 'nova', 'pulsar'];
            const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            suggested = `${randomPrefix}_${suggested}`;
        }

        suggestions.push(suggested);
        
        return suggestions;
    }

    /**
     * void_check_meaningless_names() - Detecta nomes sem significado
     */
    static void_check_meaningless_names(name) {
        const meaningless = [
            'data', 'info', 'item', 'object', 'thing', 'stuff',
            'temp', 'tmp', 'var', 'val', 'obj', 'str', 'num',
            'a', 'b', 'c', 'x', 'y', 'z', 'i', 'j', 'k'
        ];

        return meaningless.includes(name.toLowerCase());
    }
}

// ========== FUNCTION PURITY ==========

/**
 * PureFunctionValidator - Validador de funções puras
 */
class PureFunctionValidator {
    constructor() {
        this.sideEffects = new Set();
        this.pureFunctions = new Set();
    }

    /**
     * stellar_mark_pure() - Marca função como pura
     */
    stellar_mark_pure(functionName) {
        this.pureFunctions.add(functionName);
        return this;
    }

    /**
     * cosmic_validate_purity() - Valida se função é realmente pura
     */
    cosmic_validate_purity(fn, testCases = []) {
        if (typeof fn !== 'function') {
            throw new QuasarException('Expected function for purity validation');
        }

        const results = new Map();
        
        // Testa determinismo
        for (const testCase of testCases) {
            const args = Array.isArray(testCase) ? testCase : [testCase];
            
            // Executa múltiplas vezes
            const firstResult = fn(...args);
            const secondResult = fn(...args);
            const thirdResult = fn(...args);
            
            // Compara resultados
            if (JSON.stringify(firstResult) !== JSON.stringify(secondResult) ||
                JSON.stringify(secondResult) !== JSON.stringify(thirdResult)) {
                return {
                    pure: false,
                    reason: 'Function produces different results for same input',
                    testCase: args
                };
            }
            
            results.set(JSON.stringify(args), firstResult);
        }

        return {
            pure: true,
            testResults: results
        };
    }

    /**
     * void_detect_side_effects() - Detecta possíveis efeitos colaterais
     */
    void_detect_side_effects(functionString) {
        const sideEffectPatterns = [
            /console\./g,           // Console output
            /Math\.random/g,        // Random values
            /Date/g,                // Date operations
            /fetch|axios|http/g,    // Network calls
            /localStorage|sessionStorage/g, // Storage access
            /document\.|window\./g, // DOM manipulation
            /global\.|process\./g,  // Global variable access
            /\.push\(|\.pop\(|\.shift\(|\.unshift\(/g, // Array mutation
        ];

        const detectedEffects = [];
        
        sideEffectPatterns.forEach((pattern, index) => {
            const matches = functionString.match(pattern);
            if (matches) {
                const effectTypes = [
                    'Console Output',
                    'Random Values',
                    'Date Operations',
                    'Network Calls',
                    'Storage Access',
                    'DOM Manipulation',
                    'Global Variables',
                    'Array Mutation'
                ];
                
                detectedEffects.push({
                    type: effectTypes[index],
                    occurrences: matches.length,
                    pattern: pattern.source
                });
            }
        });

        return detectedEffects;
    }
}

// ========== SINGLE RESPONSIBILITY ==========

/**
 * ResponsibilityAnalyzer - Analisador de responsabilidade única
 */
class ResponsibilityAnalyzer {
    /**
     * stellar_analyze_function() - Analisa responsabilidades de uma função
     */
    static stellar_analyze_function(fn, functionName = 'anonymous') {
        const fnString = fn.toString();
        const analysis = {
            name: functionName,
            lineCount: fnString.split('\n').length,
            responsibilities: [],
            complexity: 0,
            suggestions: []
        };

        // Conta responsabilidades baseado em padrões
        const patterns = {
            validation: /validate|check|verify|ensure/gi,
            transformation: /transform|convert|map|filter/gi,
            persistence: /save|store|persist|load|fetch/gi,
            calculation: /calculate|compute|sum|average/gi,
            formatting: /format|display|render|print/gi,
            networking: /http|fetch|request|response/gi,
            logging: /log|debug|trace|error/gi,
            ui: /render|display|show|hide|toggle/gi
        };

        Object.entries(patterns).forEach(([responsibility, pattern]) => {
            const matches = fnString.match(pattern);
            if (matches) {
                analysis.responsibilities.push({
                    type: responsibility,
                    confidence: matches.length / fnString.length * 100,
                    occurrences: matches.length
                });
            }
        });

        // Calcula complexidade ciclomática
        const complexityPatterns = [
            /if\s*\(/g,
            /else\s*if/g,
            /switch\s*\(/g,
            /case\s+/g,
            /for\s*\(/g,
            /while\s*\(/g,
            /catch\s*\(/g,
            /\?\s*.*:/g // Ternary operator
        ];

        complexityPatterns.forEach(pattern => {
            const matches = fnString.match(pattern);
            if (matches) {
                analysis.complexity += matches.length;
            }
        });

        // Gera sugestões
        if (analysis.responsibilities.length > 1) {
            analysis.suggestions.push('Consider splitting into multiple functions (Single Responsibility Principle)');
        }

        if (analysis.complexity > 10) {
            analysis.suggestions.push('High cyclomatic complexity. Consider simplifying or breaking down.');
        }

        if (analysis.lineCount > 50) {
            analysis.suggestions.push('Function is quite long. Consider breaking into smaller functions.');
        }

        return analysis;
    }

    /**
     * cosmic_suggest_split() - Sugere como dividir função
     */
    static cosmic_suggest_split(analysis) {
        const suggestions = [];

        analysis.responsibilities.forEach((responsibility, index) => {
            suggestions.push({
                functionName: `${responsibility.type}_operation_${index + 1}`,
                responsibility: responsibility.type,
                extractionReason: `Handle ${responsibility.type} separately`
            });
        });

        return suggestions;
    }
}

// ========== MEANINGFUL COMMENTS ==========

/**
 * CommentAnalyzer - Analisador de qualidade de comentários
 */
class CommentAnalyzer {
    /**
     * stellar_analyze_comments() - Analisa qualidade dos comentários
     */
    static stellar_analyze_comments(code) {
        const lines = code.split('\n');
        const analysis = {
            totalLines: lines.length,
            commentLines: 0,
            codeLines: 0,
            emptyLines: 0,
            commentRatio: 0,
            commentQuality: [],
            issues: []
        };

        lines.forEach((line, index) => {
            const trimmed = line.trim();
            
            if (trimmed === '') {
                analysis.emptyLines++;
            } else if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
                analysis.commentLines++;
                analysis.commentQuality.push({
                    line: index + 1,
                    content: trimmed,
                    quality: this.void_evaluate_comment_quality(trimmed)
                });
            } else {
                analysis.codeLines++;
            }
        });

        analysis.commentRatio = (analysis.commentLines / analysis.codeLines) * 100;

        // Detecta problemas
        if (analysis.commentRatio < 10) {
            analysis.issues.push('Low comment ratio. Consider adding more documentation.');
        }

        if (analysis.commentRatio > 50) {
            analysis.issues.push('Very high comment ratio. Code might be too complex or comments redundant.');
        }

        return analysis;
    }

    /**
     * void_evaluate_comment_quality() - Avalia qualidade individual do comentário
     */
    static void_evaluate_comment_quality(comment) {
        const cleanComment = comment.replace(/^\/\*|\*\/|\/\/|\*/g, '').trim();
        
        const quality = {
            score: 0,
            issues: [],
            type: 'unknown'
        };

        // Detecta tipo de comentário
        if (cleanComment.match(/TODO|FIXME|HACK|XXX/i)) {
            quality.type = 'todo';
            quality.score += 3;
        } else if (cleanComment.match(/\@param|\@return|\@throws/)) {
            quality.type = 'documentation';
            quality.score += 5;
        } else if (cleanComment.match(/why|because|reason|purpose/i)) {
            quality.type = 'explanation';
            quality.score += 4;
        } else if (cleanComment.match(/what|how/i)) {
            quality.type = 'description';
            quality.score += 2;
        }

        // Verifica problemas
        if (cleanComment.length < 10) {
            quality.issues.push('Too short - not meaningful');
            quality.score -= 2;
        }

        if (cleanComment.match(/increment|decrement|add|remove|set|get/i) && quality.type === 'description') {
            quality.issues.push('States obvious - explains WHAT instead of WHY');
            quality.score -= 1;
        }

        if (cleanComment.match(/^\/\/ $/)) {
            quality.issues.push('Empty comment');
            quality.score = 0;
        }

        return quality;
    }
}

// ========== ERROR HANDLING ==========

/**
 * ErrorHandlingValidator - Validador de tratamento de erros
 */
class ErrorHandlingValidator {
    /**
     * stellar_analyze_error_handling() - Analisa padrões de tratamento de erro
     */
    static stellar_analyze_error_handling(code) {
        const analysis = {
            hasErrorHandling: false,
            patterns: [],
            coverage: 0,
            suggestions: []
        };

        // Detecta padrões de error handling
        const errorPatterns = {
            'try-catch': /try\s*{[\s\S]*?catch\s*\(/g,
            'nova-eclipse': /nova\s*\([\s\S]*?eclipse\s*\(/g,
            'throw': /throw\s+/g,
            'validation': /validate|check|assert/gi,
            'null-check': /=== null|== null|!== null|!= null/g,
            'undefined-check': /=== undefined|== undefined|!== undefined|!= undefined/g
        };

        Object.entries(errorPatterns).forEach(([pattern, regex]) => {
            const matches = code.match(regex);
            if (matches) {
                analysis.patterns.push({
                    type: pattern,
                    occurrences: matches.length
                });
                analysis.hasErrorHandling = true;
            }
        });

        // Calcula cobertura estimada
        const totalFunctions = (code.match(/function\s+\w+|=>\s*{|\w+\s*:\s*function/g) || []).length;
        const handledFunctions = analysis.patterns.reduce((acc, pattern) => acc + pattern.occurrences, 0);
        
        analysis.coverage = totalFunctions > 0 ? (handledFunctions / totalFunctions) * 100 : 0;

        // Gera sugestões
        if (!analysis.hasErrorHandling) {
            analysis.suggestions.push('Add error handling with nova-eclipse or try-catch blocks');
        }

        if (analysis.coverage < 50) {
            analysis.suggestions.push('Low error handling coverage. Consider adding more validation and error checks');
        }

        if (!analysis.patterns.find(p => p.type === 'validation')) {
            analysis.suggestions.push('Add input validation to prevent errors proactively');
        }

        return analysis;
    }
}

// ========== REFACTORING TOOLS ==========

/**
 * RefactoringAssistant - Assistente de refatoração
 */
class RefactoringAssistant {
    /**
     * stellar_extract_method() - Sugere extração de métodos
     */
    static stellar_extract_method(code, startLine, endLine) {
        const lines = code.split('\n');
        const extractedCode = lines.slice(startLine - 1, endLine).join('\n');
        
        // Detecta variáveis usadas
        const variables = extractedCode.match(/\b[a-zA-Z_][a-zA-Z0-9_]*\b/g) || [];
        const uniqueVars = [...new Set(variables)];
        
        // Analisa dependências
        const analysis = {
            extractedCode,
            variables: uniqueVars,
            parameters: [],
            returnValue: null,
            suggestedName: null
        };

        // Detecta parâmetros necessários
        analysis.parameters = uniqueVars.filter(variable => {
            // Verifica se variável é definida fora do bloco extraído
            const beforeBlock = lines.slice(0, startLine - 1).join('\n');
            return beforeBlock.includes(variable) && !extractedCode.includes(`let ${variable}`) && !extractedCode.includes(`const ${variable}`);
        });

        // Detecta possível valor de retorno
        const returnMatch = extractedCode.match(/return\s+([^;]+)/);
        if (returnMatch) {
            analysis.returnValue = returnMatch[1];
        }

        // Sugere nome baseado no código
        const keywords = extractedCode.match(/\b(calculate|compute|validate|format|transform|process|handle)\b/gi);
        if (keywords && keywords.length > 0) {
            analysis.suggestedName = `cosmic_${keywords[0].toLowerCase()}_operation`;
        } else {
            analysis.suggestedName = 'stellar_extracted_method';
        }

        return analysis;
    }

    /**
     * cosmic_remove_duplication() - Detecta código duplicado
     */
    static cosmic_remove_duplication(code, minimumLength = 3) {
        const lines = code.split('\n').map(line => line.trim()).filter(line => line);
        const duplications = [];

        for (let i = 0; i < lines.length - minimumLength; i++) {
            for (let j = i + minimumLength; j < lines.length - minimumLength; j++) {
                let matchLength = 0;
                
                while (i + matchLength < lines.length && 
                       j + matchLength < lines.length &&
                       lines[i + matchLength] === lines[j + matchLength]) {
                    matchLength++;
                }

                if (matchLength >= minimumLength) {
                    duplications.push({
                        firstOccurrence: { start: i + 1, end: i + matchLength },
                        secondOccurrence: { start: j + 1, end: j + matchLength },
                        lines: lines.slice(i, i + matchLength),
                        similarity: 100
                    });
                }
            }
        }

        return duplications;
    }

    /**
     * void_simplify_conditionals() - Simplifica condicionais complexas
     */
    static void_simplify_conditionals(code) {
        const suggestions = [];

        // Detecta condicionais aninhadas
        const nestedIfs = code.match(/if\s*\([^)]+\)\s*{\s*if\s*\([^)]+\)/g);
        if (nestedIfs) {
            suggestions.push({
                type: 'nested-conditionals',
                count: nestedIfs.length,
                suggestion: 'Consider combining conditions with && operator or use guard clauses'
            });
        }

        // Detecta condicionais longas
        const longConditions = code.match(/if\s*\([^)]{50,}\)/g);
        if (longConditions) {
            suggestions.push({
                type: 'long-conditions',
                count: longConditions.length,
                suggestion: 'Extract complex conditions into meaningful boolean variables'
            });
        }

        // Detecta muitos else-ifs
        const elseIfChains = code.match(/(else\s+if\s*\([^)]+\)\s*{[^}]*}\s*){3,}/g);
        if (elseIfChains) {
            suggestions.push({
                type: 'long-else-if-chains',
                count: elseIfChains.length,
                suggestion: 'Consider using switch statement or strategy pattern'
            });
        }

        return suggestions;
    }
}

// ========== COSMIC CLEAN CODE VALIDATOR ==========

/**
 * CosmicCleanCodeValidator - Validador principal de Clean Code para Quasar
 */
const CosmicCleanCodeValidator = galaxy('CosmicCleanCodeValidator')
    .stellar(function(options = {}) {
        this.options = {
            strictMode: false,
            cosmicNaming: true,
            checkPurity: true,
            analyzeResponsibility: true,
            validateComments: true,
            checkErrorHandling: true,
            ...options
        };
        this.validationResults = [];
    })
    .cosmic('stellar_validate_code', function(code, filename = 'unknown') {
        const results = {
            filename,
            timestamp: new Date().toISOString(),
            overall: { score: 0, maxScore: 0, grade: 'F' },
            sections: {}
        };

        // Validação de nomenclatura
        if (this.options.cosmicNaming) {
            results.sections.naming = this.void_validate_naming(code);
            results.overall.maxScore += 100;
        }

        // Análise de responsabilidade
        if (this.options.analyzeResponsibility) {
            results.sections.responsibility = this.void_analyze_responsibility(code);
            results.overall.maxScore += 100;
        }

        // Validação de comentários
        if (this.options.validateComments) {
            results.sections.comments = CommentAnalyzer.stellar_analyze_comments(code);
            results.overall.maxScore += 100;
        }

        // Validação de tratamento de erros
        if (this.options.checkErrorHandling) {
            results.sections.errorHandling = ErrorHandlingValidator.stellar_analyze_error_handling(code);
            results.overall.maxScore += 100;
        }

        // Calcula score geral
        this.cosmic_calculate_overall_score(results);
        
        this.validationResults.push(results);
        return results;
    })
    .void('void_validate_naming', function(code) {
        const functions = code.match(/function\s+(\w+)/g) || [];
        const variables = code.match(/(?:let|const|var)\s+(\w+)/g) || [];
        
        const namingResults = {
            score: 0,
            maxScore: (functions.length + variables.length) * 10,
            issues: [],
            suggestions: []
        };

        functions.forEach(fn => {
            const name = fn.split(/\s+/)[1];
            if (CosmicNaming.void_check_meaningless_names(name)) {
                namingResults.issues.push(`Meaningless function name: ${name}`);
            } else {
                namingResults.score += 10;
            }
        });

        variables.forEach(variable => {
            const name = variable.split(/\s+/)[1];
            if (CosmicNaming.void_check_meaningless_names(name)) {
                namingResults.issues.push(`Meaningless variable name: ${name}`);
            } else {
                namingResults.score += 10;
            }
        });

        return namingResults;
    })
    .void('void_analyze_responsibility', function(code) {
        const functions = this.galaxy_extract_functions(code);
        const responsibilityResults = {
            score: 0,
            maxScore: functions.length * 25,
            functions: [],
            issues: []
        };

        functions.forEach(fn => {
            const analysis = ResponsibilityAnalyzer.stellar_analyze_function(fn.function, fn.name);
            responsibilityResults.functions.push(analysis);

            // Scoring baseado em análise
            let functionScore = 25;
            if (analysis.responsibilities.length > 1) {
                functionScore -= 10;
                responsibilityResults.issues.push(`Function ${fn.name} has multiple responsibilities`);
            }
            if (analysis.complexity > 10) {
                functionScore -= 10;
                responsibilityResults.issues.push(`Function ${fn.name} has high complexity (${analysis.complexity})`);
            }
            if (analysis.lineCount > 50) {
                functionScore -= 5;
                responsibilityResults.issues.push(`Function ${fn.name} is too long (${analysis.lineCount} lines)`);
            }

            responsibilityResults.score += Math.max(0, functionScore);
        });

        return responsibilityResults;
    })
    .galaxy('galaxy_extract_functions', function(code) {
        const functions = [];
        const functionRegex = /function\s+(\w+)\s*\([^)]*\)\s*{([^}]*)}/g;
        let match;

        while ((match = functionRegex.exec(code)) !== null) {
            functions.push({
                name: match[1],
                function: new Function('return function ' + match[1] + match[0].substring(match[1].length + 8))(),
                code: match[0]
            });
        }

        return functions;
    })
    .cosmic('cosmic_calculate_overall_score', function(results) {
        let totalScore = 0;
        let sectionCount = 0;

        Object.values(results.sections).forEach(section => {
            if (section.score !== undefined && section.maxScore !== undefined) {
                totalScore += (section.score / section.maxScore) * 100;
                sectionCount++;
            }
        });

        const averageScore = sectionCount > 0 ? totalScore / sectionCount : 0;
        results.overall.score = averageScore;

        // Determina grade
        if (averageScore >= 90) results.overall.grade = 'A';
        else if (averageScore >= 80) results.overall.grade = 'B';
        else if (averageScore >= 70) results.overall.grade = 'C';
        else if (averageScore >= 60) results.overall.grade = 'D';
        else results.overall.grade = 'F';

        return results.overall;
    })
    .cosmic('nova_generate_report', function() {
        return {
            totalValidations: this.validationResults.length,
            averageScore: this.validationResults.reduce((acc, r) => acc + r.overall.score, 0) / this.validationResults.length,
            gradeDistribution: this.void_calculate_grade_distribution(),
            commonIssues: this.galaxy_find_common_issues(),
            recommendations: this.pulsar_generate_recommendations()
        };
    })
    .void('void_calculate_grade_distribution', function() {
        const distribution = { A: 0, B: 0, C: 0, D: 0, F: 0 };
        this.validationResults.forEach(result => {
            distribution[result.overall.grade]++;
        });
        return distribution;
    })
    .galaxy('galaxy_find_common_issues', function() {
        const issueMap = new Map();
        
        this.validationResults.forEach(result => {
            Object.values(result.sections).forEach(section => {
                if (section.issues) {
                    section.issues.forEach(issue => {
                        issueMap.set(issue, (issueMap.get(issue) || 0) + 1);
                    });
                }
            });
        });

        return Array.from(issueMap.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10)
            .map(([issue, count]) => ({ issue, count }));
    })
    .pulsar('pulsar_generate_recommendations', function() {
        const recommendations = [
            'Use cosmic naming conventions for all methods and variables',
            'Keep functions focused on a single responsibility',
            'Add meaningful comments explaining WHY, not WHAT',
            'Implement proper error handling with nova-eclipse blocks',
            'Extract complex conditions into meaningful boolean variables',
            'Break long functions into smaller, focused functions',
            'Avoid meaningless names like "data", "info", "temp"',
            'Use pure functions where possible',
            'Remove code duplication through extraction',
            'Simplify nested conditionals with guard clauses'
        ];

        return recommendations;
    })
    .warp();

module.exports = {
    CosmicNaming,
    PureFunctionValidator,
    ResponsibilityAnalyzer,
    CommentAnalyzer,
    ErrorHandlingValidator,
    RefactoringAssistant,
    CosmicCleanCodeValidator
};