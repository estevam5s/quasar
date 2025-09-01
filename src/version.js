/**
 * Quasar Programming Language Version Information
 * Sistema de versioning profissional
 */

const VERSION = {
    major: 2,
    minor: 0,
    patch: 0,
    build: "stable",
    
    // Informações de release
    codename: "Stellar",
    releaseDate: "2025-09-01",
    
    // Funcionalidades desta versão
    features: [
        "Sets/Coleções únicas nativas",
        "Funções lambda/anônimas com closures",
        "Manipulação avançada de strings",
        "Sistema completo de datas e horas",
        "Comparação de caracteres individuais",
        "Argumentos variáveis para funções",
        "50+ funções nativas implementadas"
    ],
    
    // Informações técnicas
    interpreter: "Quasar AST Interpreter",
    runtime: "Node.js Runtime",
    lexer: "Unicode-aware Lexical Analyzer",
    parser: "Recursive Descent Parser",
    
    // Compatibilidade
    nodeVersion: process.version,
    platform: process.platform,
    architecture: process.arch,
    
    // Estatísticas
    totalFunctions: 50,
    builtinTypes: 8,
    keywords: 20,
    operators: 15,
    
    getVersionString() {
        return `${this.major}.${this.minor}.${this.patch}-${this.build}`;
    },
    
    getFullVersionString() {
        return `Quasar ${this.getVersionString()} "${this.codename}"`;
    },
    
    getBuildInfo() {
        return {
            version: this.getFullVersionString(),
            releaseDate: this.releaseDate,
            interpreter: this.interpreter,
            runtime: this.runtime,
            node: this.nodeVersion,
            platform: `${this.platform} ${this.architecture}`,
            features: this.features.length,
            functions: this.totalFunctions
        };
    },
    
    getDetailedInfo() {
        const uptime = process.uptime();
        const memory = process.memoryUsage();
        
        return {
            // Versão
            version: this.getFullVersionString(),
            releaseDate: this.releaseDate,
            codename: this.codename,
            build: this.build,
            
            // Sistema
            node: this.nodeVersion,
            platform: process.platform,
            arch: process.arch,
            pid: process.pid,
            
            // Performance
            uptime: `${uptime.toFixed(2)}s`,
            memoryUsed: `${(memory.rss / 1024 / 1024).toFixed(2)} MB`,
            heapUsed: `${(memory.heapUsed / 1024 / 1024).toFixed(2)} MB`,
            
            // Funcionalidades
            totalFunctions: this.totalFunctions,
            builtinTypes: this.builtinTypes,
            keywords: this.keywords,
            operators: this.operators,
            features: this.features,
            
            // Componentes
            interpreter: this.interpreter,
            runtime: this.runtime,
            lexer: this.lexer,
            parser: this.parser
        };
    }
};

// Formatadores para exibição
const Formatters = {
    formatVersionBanner() {
        const info = VERSION.getBuildInfo();
        const banner = [
            "╔══════════════════════════════════════════════════════════════╗",
            "║                    🌌 QUASAR LANGUAGE 🌌                     ║",
            "╠══════════════════════════════════════════════════════════════╣",
            `║  Version: ${info.version.padEnd(47)} ║`,
            `║  Release: ${info.releaseDate.padEnd(47)} ║`,
            `║  Runtime: ${info.runtime.padEnd(47)} ║`,
            `║  Node.js: ${info.node.padEnd(47)} ║`,
            `║  Platform: ${info.platform.padEnd(46)} ║`,
            "╠══════════════════════════════════════════════════════════════╣",
            `║  Features: ${info.features.toString().padEnd(46)} ║`,
            `║  Functions: ${info.functions.toString().padEnd(45)} ║`,
            "╚══════════════════════════════════════════════════════════════╝"
        ];
        return banner.join('\n');
    },
    
    formatDetailedVersion() {
        const info = VERSION.getDetailedInfo();
        const sections = [];
        
        // Header
        sections.push("🌌 QUASAR PROGRAMMING LANGUAGE - DETAILED VERSION INFO");
        sections.push("=".repeat(65));
        sections.push("");
        
        // Versão
        sections.push("📋 VERSION INFORMATION");
        sections.push("-".repeat(25));
        sections.push(`Version:      ${info.version}`);
        sections.push(`Codename:     ${info.codename}`);
        sections.push(`Build:        ${info.build}`);
        sections.push(`Release Date: ${info.releaseDate}`);
        sections.push("");
        
        // Sistema
        sections.push("💻 SYSTEM INFORMATION");
        sections.push("-".repeat(22));
        sections.push(`Node.js:      ${info.node}`);
        sections.push(`Platform:     ${info.platform}`);
        sections.push(`Architecture: ${info.arch}`);
        sections.push(`Process ID:   ${info.pid}`);
        sections.push(`Uptime:       ${info.uptime}`);
        sections.push("");
        
        // Performance
        sections.push("⚡ PERFORMANCE METRICS");
        sections.push("-".repeat(23));
        sections.push(`Memory Used:  ${info.memoryUsed}`);
        sections.push(`Heap Used:    ${info.heapUsed}`);
        sections.push("");
        
        // Componentes
        sections.push("🔧 LANGUAGE COMPONENTS");
        sections.push("-".repeat(23));
        sections.push(`Interpreter:  ${info.interpreter}`);
        sections.push(`Runtime:      ${info.runtime}`);
        sections.push(`Lexer:        ${info.lexer}`);
        sections.push(`Parser:       ${info.parser}`);
        sections.push("");
        
        // Estatísticas
        sections.push("📊 LANGUAGE STATISTICS");
        sections.push("-".repeat(23));
        sections.push(`Total Functions: ${info.totalFunctions}`);
        sections.push(`Built-in Types:  ${info.builtinTypes}`);
        sections.push(`Keywords:        ${info.keywords}`);
        sections.push(`Operators:       ${info.operators}`);
        sections.push("");
        
        // Funcionalidades
        sections.push("🌟 KEY FEATURES");
        sections.push("-".repeat(16));
        info.features.forEach(feature => {
            sections.push(`  • ${feature}`);
        });
        sections.push("");
        
        // Footer
        sections.push("🚀 Ready for cosmic programming adventures!");
        sections.push("=".repeat(65));
        
        return sections.join('\n');
    },
    
    formatCompactVersion() {
        const info = VERSION.getBuildInfo();
        return `Quasar ${info.version} (${info.releaseDate}) - ${info.functions} functions, ${info.features} features`;
    }
};

module.exports = { VERSION, Formatters };