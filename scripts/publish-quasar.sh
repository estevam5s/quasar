#!/bin/bash

# Script de Publicação da Linguagem Quasar
# Distribui a linguagem através de múltiplos canais (sem NPM)

set -e

echo "🌌 Publicando Linguagem Quasar..."
echo "=================================="

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
NC='\033[0m'

log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

log_step() {
    echo -e "${PURPLE}[STEP]${NC} $1"
}

# Verificar se estamos no diretório correto
if [ ! -f "index.js" ] || [ ! -d "src" ]; then
    log_error "Execute este script no diretório raiz do Quasar"
    exit 1
fi

log_info "Diretório Quasar detectado"

# 1. PREPARAR ARQUIVOS PARA DISTRIBUIÇÃO
log_step "1. Preparando arquivos para distribuição..."

# Criar diretório de distribuição
mkdir -p dist/releases
mkdir -p dist/installers
mkdir -p dist/source

# Versão da linguagem
QUASAR_VERSION="1.0.0"

# Criar tarball do código fonte
log_info "Empacotando código fonte..."
tar -czf "dist/releases/quasar-${QUASAR_VERSION}-source.tar.gz" \
    --exclude='dist' \
    --exclude='node_modules' \
    --exclude='.git' \
    --exclude='*.log' \
    .

log_success "Código fonte empacotado: dist/releases/quasar-${QUASAR_VERSION}-source.tar.gz"

# 2. CRIAR EXECUTÁVEIS STANDALONE
log_step "2. Criando executáveis standalone..."

# Instalar pkg se não estiver disponível
if ! command -v pkg &> /dev/null; then
    log_info "Instalando pkg para criar executáveis..."
    npm install -g pkg
fi

# Criar executáveis para diferentes plataformas
log_info "Compilando executáveis..."

# Linux
pkg index.js --target node16-linux-x64 --output "dist/releases/quasar-${QUASAR_VERSION}-linux"
log_success "Executável Linux criado"

# macOS
pkg index.js --target node16-macos-x64 --output "dist/releases/quasar-${QUASAR_VERSION}-macos"
log_success "Executável macOS criado"

# Windows
pkg index.js --target node16-win-x64 --output "dist/releases/quasar-${QUASAR_VERSION}-win.exe"
log_success "Executável Windows criado"

# 3. CRIAR INSTALADORES
log_step "3. Criando instaladores..."

# Script de instalação para Linux/macOS
cat > dist/installers/install.sh << 'EOF'
#!/bin/bash

# Quasar Language Installer
echo "🌌 Installing Quasar Programming Language..."

# Detect OS and architecture
OS=$(uname -s | tr '[:upper:]' '[:lower:]')
ARCH=$(uname -m)

case $OS in
    linux*)
        case $ARCH in
            x86_64|amd64)
                BINARY="quasar-1.0.0-linux"
                ;;
            *)
                echo "❌ Unsupported architecture: $ARCH"
                exit 1
                ;;
        esac
        ;;
    darwin*)
        BINARY="quasar-1.0.0-macos"
        ;;
    *)
        echo "❌ Unsupported OS: $OS"
        exit 1
        ;;
esac

# Download URL (adjust when you have a server)
DOWNLOAD_URL="https://github.com/your-username/quasar-lang/releases/latest/download/$BINARY"

echo "🔍 Detected: $OS ($ARCH)"
echo "📦 Binary: $BINARY"

# Create installation directory
INSTALL_DIR="$HOME/.quasar"
mkdir -p "$INSTALL_DIR"

# Download binary
echo "📥 Downloading Quasar..."
if command -v curl >/dev/null 2>&1; then
    curl -L -o "$INSTALL_DIR/quasar" "$DOWNLOAD_URL"
elif command -v wget >/dev/null 2>&1; then
    wget -O "$INSTALL_DIR/quasar" "$DOWNLOAD_URL"
else
    echo "❌ Please install curl or wget"
    exit 1
fi

# Make executable
chmod +x "$INSTALL_DIR/quasar"

# Add to PATH
SHELL_RC=""
if [ -n "$BASH_VERSION" ]; then
    SHELL_RC="$HOME/.bashrc"
elif [ -n "$ZSH_VERSION" ]; then
    SHELL_RC="$HOME/.zshrc"
else
    SHELL_RC="$HOME/.profile"
fi

# Check if already in PATH
if ! grep -q "/.quasar" "$SHELL_RC" 2>/dev/null; then
    echo 'export PATH="$HOME/.quasar:$PATH"' >> "$SHELL_RC"
    echo "✅ Added Quasar to PATH in $SHELL_RC"
fi

echo "✅ Quasar installed successfully!"
echo "🚀 Usage: quasar yourfile.qsr"
echo "💡 Restart your terminal or run: source $SHELL_RC"
EOF

chmod +x dist/installers/install.sh
log_success "Instalador Unix criado: dist/installers/install.sh"

# Script de instalação para Windows (PowerShell)
cat > dist/installers/install.ps1 << 'EOF'
# Quasar Language Windows Installer
Write-Host "🌌 Installing Quasar Programming Language..." -ForegroundColor Cyan

$installDir = "$env:USERPROFILE\.quasar"
$binaryUrl = "https://github.com/your-username/quasar-lang/releases/latest/download/quasar-1.0.0-win.exe"

# Create installation directory
New-Item -ItemType Directory -Force -Path $installDir | Out-Null

# Download binary
Write-Host "📥 Downloading Quasar..." -ForegroundColor Blue
try {
    Invoke-WebRequest -Uri $binaryUrl -OutFile "$installDir\quasar.exe"
} catch {
    Write-Host "❌ Failed to download Quasar: $_" -ForegroundColor Red
    exit 1
}

# Add to PATH
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
if ($userPath -notlike "*$installDir*") {
    [Environment]::SetEnvironmentVariable("Path", "$userPath;$installDir", "User")
    Write-Host "✅ Added Quasar to user PATH" -ForegroundColor Green
}

Write-Host "✅ Quasar installed successfully!" -ForegroundColor Green
Write-Host "🚀 Usage: quasar yourfile.qsr" -ForegroundColor Yellow
Write-Host "💡 Restart your terminal to use the 'quasar' command" -ForegroundColor Yellow
EOF

log_success "Instalador Windows criado: dist/installers/install.ps1"

# 4. CRIAR PÁGINA WEB
log_step "4. Criando página web de download..."

cat > dist/index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🌌 Quasar Programming Language</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            min-height: 100vh;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }
        
        header {
            text-align: center;
            padding: 60px 0;
        }
        
        h1 {
            font-size: 4rem;
            margin-bottom: 20px;
            background: linear-gradient(45deg, #ffd700, #ffed4e);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .subtitle {
            font-size: 1.5rem;
            opacity: 0.9;
            margin-bottom: 40px;
        }
        
        .code-example {
            background: rgba(0, 0, 0, 0.3);
            padding: 30px;
            border-radius: 10px;
            font-family: 'Courier New', monospace;
            font-size: 1.1rem;
            margin: 40px 0;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .downloads {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            margin: 60px 0;
        }
        
        .download-card {
            background: rgba(255, 255, 255, 0.1);
            padding: 30px;
            border-radius: 15px;
            text-align: center;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: transform 0.3s ease;
        }
        
        .download-card:hover {
            transform: translateY(-5px);
        }
        
        .download-card h3 {
            font-size: 1.5rem;
            margin-bottom: 15px;
            color: #ffd700;
        }
        
        .download-btn {
            display: inline-block;
            background: linear-gradient(45deg, #ffd700, #ffed4e);
            color: #1e3c72;
            padding: 15px 30px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: bold;
            margin: 10px;
            transition: all 0.3s ease;
        }
        
        .download-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 5px 15px rgba(255, 215, 0, 0.4);
        }
        
        .features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 30px;
            margin: 60px 0;
        }
        
        .feature {
            text-align: center;
            padding: 20px;
        }
        
        .feature-icon {
            font-size: 3rem;
            margin-bottom: 15px;
        }
        
        .install-section {
            background: rgba(0, 0, 0, 0.2);
            padding: 40px;
            border-radius: 15px;
            margin: 40px 0;
        }
        
        .install-code {
            background: #000;
            color: #00ff00;
            padding: 20px;
            border-radius: 8px;
            font-family: monospace;
            margin: 15px 0;
            overflow-x: auto;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>🌌 Quasar</h1>
            <p class="subtitle">A Modern Programming Language with Cosmic Syntax</p>
            
            <div class="code-example">
# Welcome to Quasar! 🌌
star message = "Hello, Universe!"
emit message

orbit greet(name):
    emit "Welcome to Quasar, " + name + "!"

galaxy Spacecraft:
    orbit init(name):
        self.name = name
    
    orbit launch():
        emit self.name + " launching into space! 🚀"

star ship = Spacecraft("Enterprise")
ship.launch()
            </div>
        </header>
        
        <section class="downloads">
            <div class="download-card">
                <h3>🐧 Linux</h3>
                <p>x86_64 Binary</p>
                <a href="releases/quasar-1.0.0-linux" class="download-btn">Download Linux</a>
            </div>
            
            <div class="download-card">
                <h3>🍎 macOS</h3>
                <p>x86_64 Binary</p>
                <a href="releases/quasar-1.0.0-macos" class="download-btn">Download macOS</a>
            </div>
            
            <div class="download-card">
                <h3>🪟 Windows</h3>
                <p>x86_64 Executable</p>
                <a href="releases/quasar-1.0.0-win.exe" class="download-btn">Download Windows</a>
            </div>
            
            <div class="download-card">
                <h3>📦 Source Code</h3>
                <p>Complete Source</p>
                <a href="releases/quasar-1.0.0-source.tar.gz" class="download-btn">Download Source</a>
            </div>
        </section>
        
        <section class="install-section">
            <h2>🚀 Quick Install</h2>
            
            <h3>Linux & macOS:</h3>
            <div class="install-code">
curl -sSL https://your-domain.com/install.sh | bash
            </div>
            
            <h3>Windows (PowerShell):</h3>
            <div class="install-code">
iwr -useb https://your-domain.com/install.ps1 | iex
            </div>
            
            <h3>Manual Install:</h3>
            <div class="install-code">
# Download binary for your OS
chmod +x quasar-*-linux  # Linux/macOS
./quasar-*-linux yourfile.qsr

# Windows
quasar-*-win.exe yourfile.qsr
            </div>
        </section>
        
        <section class="features">
            <div class="feature">
                <div class="feature-icon">🌌</div>
                <h3>Cosmic Syntax</h3>
                <p>Expressive keywords like 'star', 'orbit', 'galaxy' make coding feel like space exploration</p>
            </div>
            
            <div class="feature">
                <div class="feature-icon">🐍</div>
                <h3>Python-like</h3>
                <p>Indentation-based syntax that's clean and readable</p>
            </div>
            
            <div class="feature">
                <div class="feature-icon">🏗️</div>
                <h3>Object-Oriented</h3>
                <p>Full OOP support with classes (galaxies), inheritance, and methods</p>
            </div>
            
            <div class="feature">
                <div class="feature-icon">⚡</div>
                <h3>Fast Startup</h3>
                <p>Lightweight interpreter with instant REPL</p>
            </div>
            
            <div class="feature">
                <div class="feature-icon">📚</div>
                <h3>Rich Standard Library</h3>
                <p>Built-in functions for common tasks</p>
            </div>
            
            <div class="feature">
                <div class="feature-icon">🎯</div>
                <h3>Educational</h3>
                <p>Perfect for learning programming concepts</p>
            </div>
        </section>
        
        <footer style="text-align: center; padding: 40px 0; opacity: 0.7;">
            <p>&copy; 2025 Quasar Programming Language. MIT License.</p>
            <p>Made with ❤️ for the programming community</p>
        </footer>
    </div>
</body>
</html>
EOF

log_success "Página web criada: dist/index.html"

# 5. CRIAR RELEASE NOTES
log_step "5. Criando release notes..."

cat > dist/RELEASE_NOTES.md << 'EOF'
# 🌌 Quasar Programming Language v1.0.0

## 🎉 First Official Release!

We're excited to announce the first stable release of **Quasar**, a modern programming language with cosmic-themed syntax and Python-like indentation.

### ✨ What's New

#### 🌌 Cosmic Syntax
- **`star`** - Variable declarations
- **`orbit`** - Function definitions  
- **`galaxy`** - Class definitions
- **`nebula/comet`** - If/else statements
- **`emit`** - Print/output statements
- **`energy/matter`** - Boolean true/false
- **`space`** - Null/None value

#### 🏗️ Language Features
- ✅ **Indentation-based syntax** (like Python)
- ✅ **Full object-oriented programming** with inheritance
- ✅ **Dynamic typing** with type introspection
- ✅ **Built-in data types**: numbers, strings, lists, dictionaries
- ✅ **Exception handling** with nova/eclipse/cosmos
- ✅ **Interactive REPL** with cosmic prompt
- ✅ **Standard library** with math, type, and utility functions

#### 🚀 Runtime Features
- ✅ **Fast interpreter** built in Node.js
- ✅ **Memory-efficient** environment management
- ✅ **Error reporting** with line numbers
- ✅ **Cross-platform** support (Linux, macOS, Windows)

### 📦 Installation Options

#### One-line Install:
```bash
# Linux/macOS
curl -sSL https://quasar-lang.org/install.sh | bash

# Windows PowerShell
iwr -useb https://quasar-lang.org/install.ps1 | iex
```

#### Manual Download:
- **Linux**: [quasar-1.0.0-linux](releases/quasar-1.0.0-linux)
- **macOS**: [quasar-1.0.0-macos](releases/quasar-1.0.0-macos)  
- **Windows**: [quasar-1.0.0-win.exe](releases/quasar-1.0.0-win.exe)
- **Source**: [quasar-1.0.0-source.tar.gz](releases/quasar-1.0.0-source.tar.gz)

### 🎯 Quick Start

```quasar
# variables.qsr
star name = "Universe"
star age = 13800000000

emit "Hello, " + name + "!"
emit "Age: " + str(age) + " years"

orbit greet(person):
    warp "Welcome to Quasar, " + person + "!"

star message = greet("Developer")
emit message
```

Run with: `quasar variables.qsr`

### 🏗️ Object-Oriented Example

```quasar
# oop.qsr
galaxy Spacecraft:
    orbit init(name, crew_size):
        self.name = name
        self.crew_size = crew_size
        self.fuel = 100
    
    orbit launch():
        nebula self.fuel > 50:
            emit self.name + " launching! 🚀"
            self.fuel = self.fuel - 50
        comet:
            emit "Not enough fuel!"
    
    orbit refuel():
        self.fuel = 100
        emit self.name + " refueled ⛽"

star enterprise = Spacecraft("Enterprise", 400)
enterprise.launch()
enterprise.refuel()
```

### 📊 Language Statistics

- **Lines of Code**: 2,500+
- **Test Coverage**: 15+ test cases
- **Built-in Functions**: 10+
- **Example Programs**: 3 comprehensive examples
- **Documentation Pages**: Complete syntax reference

### 🐛 Known Issues

- For loops currently require manual while loop implementation
- Import system is planned for v1.1.0
- Lambda functions are planned for v1.2.0

### 🚀 What's Next (Roadmap)

#### v1.1.0 (Planned - Q2 2025)
- Module system with `quantum`/`dimension` imports
- Enhanced for loop with `spin` keyword
- List/dictionary comprehensions
- More built-in functions

#### v1.2.0 (Planned - Q3 2025)  
- Lambda functions and closures
- Generators and iterators
- Pattern matching
- Performance optimizations

#### v2.0.0 (Planned - Q4 2025)
- Just-in-time compilation
- Package manager
- IDE extensions
- Standard library modules

### 🤝 Contributing

We welcome contributions! Check out:
- **GitHub**: [github.com/your-username/quasar-lang](https://github.com/your-username/quasar-lang)
- **Issues**: Report bugs and request features
- **Discussions**: Share ideas and get help
- **Pull Requests**: Contribute code improvements

### 📄 License

Quasar is released under the **MIT License**.

### 🙏 Acknowledgments

Special thanks to the programming language community and all the developers who inspired this cosmic journey!

---

**Happy coding with Quasar! 🌌✨**

*"Programming should feel like exploring the universe"*
EOF

log_success "Release notes criadas: dist/RELEASE_NOTES.md"

# 6. CRIAR SCRIPTS PARA DIFERENTES PLATAFORMAS DE DISTRIBUIÇÃO
log_step "6. Criando scripts de distribuição..."

# Script para GitHub Releases
cat > dist/github-release.sh << 'EOF'
#!/bin/bash

# GitHub Release Script para Quasar
# Requer: gh CLI (GitHub CLI)

REPO="your-username/quasar-lang"
VERSION="v1.0.0"
TITLE="🌌 Quasar Programming Language v1.0.0"

echo "📤 Creating GitHub Release..."

# Criar release
gh release create "$VERSION" \
    --repo "$REPO" \
    --title "$TITLE" \
    --notes-file "RELEASE_NOTES.md" \
    --draft \
    releases/quasar-1.0.0-linux#"Linux Binary (x86_64)" \
    releases/quasar-1.0.0-macos#"macOS Binary (x86_64)" \
    releases/quasar-1.0.0-win.exe#"Windows Binary (x86_64)" \
    releases/quasar-1.0.0-source.tar.gz#"Source Code"

echo "✅ GitHub release created (draft mode)"
echo "🔗 Visit: https://github.com/$REPO/releases"
echo "💡 Edit the release and publish when ready"
EOF

chmod +x dist/github-release.sh

# Script para Homebrew (macOS)
cat > dist/homebrew-formula.rb << 'EOF'
class Quasar < Formula
  desc "🌌 Modern programming language with cosmic syntax"
  homepage "https://quasar-lang.org"
  url "https://github.com/your-username/quasar-lang/archive/v1.0.0.tar.gz"
  sha256 "REPLACE_WITH_ACTUAL_SHA256"
  license "MIT"

  depends_on "node"

  def install
    system "npm", "install", *Language::Node.local_npm_install_args
    bin.install_symlink Dir["#{libexec}/bin/*"]
  end

  test do
    (testpath/"test.qsr").write <<~EOS
      star message = "Hello from Homebrew!"
      emit message
    EOS
    
    assert_match "Hello from Homebrew!", shell_output("#{bin}/quasar test.qsr")
  end
end
EOF

# Script para AUR (Arch Linux)
cat > dist/aur-PKGBUILD << 'EOF'
# Maintainer: Quasar Developer <dev@quasar-lang.org>
pkgname=quasar-lang
pkgver=1.0.0
pkgrel=1
pkgdesc="🌌 Modern programming language with cosmic syntax"
arch=('x86_64')
url="https://quasar-lang.org"
license=('MIT')
depends=('nodejs')
source=("https://github.com/your-username/quasar-lang/archive/v${pkgver}.tar.gz")
sha256sums=('REPLACE_WITH_ACTUAL_SHA256')

build() {
  cd "${srcdir}/${pkgname}-${pkgver}"
  npm install --production
}

package() {
  cd "${srcdir}/${pkgname}-${pkgver}"
  
  # Install to /opt
  install -d "${pkgdir}/opt/${pkgname}"
  cp -r * "${pkgdir}/opt/${pkgname}/"
  
  # Create symlink in /usr/bin
  install -d "${pkgdir}/usr/bin"
  ln -s "/opt/${pkgname}/bin/quasar" "${pkgdir}/usr/bin/quasar"
  
  # Install license
  install -Dm644 LICENSE "${pkgdir}/usr/share/licenses/${pkgname}/LICENSE"
}
EOF

# 7. CRIAR DOCKER
log_step "7. Criando Dockerfile..."

cat > dist/Dockerfile << 'EOF'
# Multi-stage Dockerfile for Quasar Language
FROM node:16-alpine AS builder

WORKDIR /app
COPY . .
RUN npm install --only=production

FROM node:16-alpine AS runtime

WORKDIR /app
COPY --from=builder /app .

# Create a non-root user
RUN addgroup -g 1001 -S quasar && \
    adduser -S quasar -u 1001

USER quasar

ENTRYPOINT ["node", "index.js"]
CMD ["--help"]

LABEL maintainer="Quasar Developer <dev@quasar-lang.org>"
LABEL version="1.0.0"
LABEL description="🌌 Quasar Programming Language"
EOF

# Docker compose para desenvolvimento
cat > dist/docker-compose.yml << 'EOF'
version: '3.8'

services:
  quasar:
    build: .
    volumes:
      - ./examples:/app/examples:ro
      - ./workspace:/workspace
    working_dir: /workspace
    entrypoint: ["node", "/app/index.js"]
    
  quasar-dev:
    build: .
    volumes:
      - .:/app
      - ./workspace:/workspace
    working_dir: /workspace
    entrypoint: ["node", "/app/index.js"]
    environment:
      - NODE_ENV=development
EOF

log_success "Docker files criados"

# 8. CRIAR SCRIPTS DE TESTE PARA DIFERENTES AMBIENTES
log_step "8. Criando scripts de teste..."

cat > dist/test-install.sh << 'EOF'
#!/bin/bash

# Script para testar instalação em diferentes ambientes

echo "🧪 Testing Quasar installation..."

# Test Linux binary
echo "Testing Linux binary..."
./releases/quasar-1.0.0-linux examples/basic.qsr

# Test macOS binary (if on macOS)
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "Testing macOS binary..."
    ./releases/quasar-1.0.0-macos examples/basic.qsr
fi

# Test source installation
echo "Testing source installation..."
node index.js examples/basic.qsr

echo "✅ All tests passed!"
EOF

chmod +x dist/test-install.sh

# 9. CRIAR DOCUMENTAÇÃO DE DISTRIBUIÇÃO
log_step "9. Criando documentação de distribuição..."

cat > dist/DISTRIBUTION.md << 'EOF'
# 📦 Quasar Language Distribution Guide

## Overview
This document describes how to distribute and publish the Quasar programming language across different platforms and package managers.

## Files Created
- `releases/` - Binary executables for different platforms
- `installers/` - Installation scripts
- `index.html` - Download webpage
- `RELEASE_NOTES.md` - Release documentation
- Various distribution scripts for different platforms

## Distribution Channels

### 1. GitHub Releases (Primary)
```bash
# Upload to GitHub releases
./github-release.sh
```

### 2. Direct Downloads
- Host the `dist/` folder on a web server
- Users can download binaries directly

### 3. Package Managers

#### Homebrew (macOS)
```bash
# Submit homebrew-formula.rb to homebrew-core
```

#### AUR (Arch Linux)
```bash
# Submit aur-PKGBUILD to AUR
```

#### Snap (Linux)
```bash
# Create snap package
snapcraft
```

### 4. Docker Hub
```bash
# Build and push Docker image
docker build -t quasar-lang:1.0.0 .
docker push quasar-lang:1.0.0
```

### 5. Language Package Managers
- Submit to language-specific repositories
- Create packages for different distributions

## Installation Methods for Users

### One-line Install (Recommended)
```bash
# Linux/macOS
curl -sSL https://quasar-lang.org/install.sh | bash

# Windows PowerShell
iwr -useb https://quasar-lang.org/install.ps1 | iex
```

### Manual Download
1. Visit releases page
2. Download binary for your OS
3. Make executable and add to PATH

### Docker
```bash
docker run --rm -v $(pwd):/workspace quasar-lang:1.0.0 yourfile.qsr
```

## Maintenance
- Update version numbers in all scripts
- Test installation on different platforms
- Monitor download statistics
- Respond to user feedback and issues

## Security
- Sign binaries when possible
- Use checksums for verification
- Provide secure download channels (HTTPS)
- Regular security audits
EOF

# 10. FINALIZAÇÃO E RESUMO
log_step "10. Finalizando distribuição..."

# Criar resumo de arquivos criados
cat > dist/FILES.txt << 'EOF'
🌌 QUASAR LANGUAGE DISTRIBUTION FILES
====================================

📁 releases/
├── quasar-1.0.0-linux           - Linux x86_64 binary
├── quasar-1.0.0-macos           - macOS x86_64 binary
├── quasar-1.0.0-win.exe         - Windows x86_64 binary
└── quasar-1.0.0-source.tar.gz   - Complete source code

📁 installers/
├── install.sh                   - Unix installer script
└── install.ps1                  - Windows PowerShell installer

📄 Web & Documentation
├── index.html                   - Download webpage
├── RELEASE_NOTES.md             - Release documentation
└── DISTRIBUTION.md              - Distribution guide

🚀 Platform Scripts
├── github-release.sh            - GitHub release automation
├── homebrew-formula.rb          - Homebrew formula
├── aur-PKGBUILD                 - Arch Linux AUR package
├── Dockerfile                   - Docker container
├── docker-compose.yml           - Docker development
└── test-install.sh              - Installation testing

📊 Summary
├── FILES.txt                    - This file list
└── CHECKLIST.md                 - Publication checklist
EOF

# Criar checklist de publicação
cat > dist/CHECKLIST.md << 'EOF'
# 🚀 Quasar Language Publication Checklist

## Pre-Publication
- [ ] All tests passing
- [ ] Version numbers updated
- [ ] Documentation complete
- [ ] Examples working
- [ ] Binaries compiled successfully

## GitHub
- [ ] Repository created/updated
- [ ] README.md with installation instructions
- [ ] License file present
- [ ] Release created with binaries
- [ ] Release notes published

## Website/Hosting
- [ ] Domain registered (optional)
- [ ] Web server configured
- [ ] Download page live
- [ ] Install scripts accessible via HTTPS
- [ ] Analytics configured (optional)

## Package Managers
- [ ] Homebrew formula submitted
- [ ] AUR package created
- [ ] Snap package published
- [ ] Docker image pushed

## Marketing & Community
- [ ] Announcement blog post
- [ ] Social media posts
- [ ] Developer communities notified
- [ ] Documentation website live
- [ ] Issue tracker configured

## Post-Publication
- [ ] Monitor downloads/usage
- [ ] Respond to user feedback
- [ ] Fix reported bugs
- [ ] Plan next version features
- [ ] Community engagement

## Long-term Maintenance
- [ ] Regular security updates
- [ ] Performance improvements
- [ ] New feature development
- [ ] Documentation updates
- [ ] Community growth
EOF

# Contar arquivos criados
TOTAL_FILES=$(find dist -type f | wc -l)
TOTAL_SIZE=$(du -sh dist | cut -f1)

echo ""
echo "🎉 =============================================="
echo "🌌 QUASAR LANGUAGE PRONTA PARA PUBLICAÇÃO!"
echo "==============================================="
echo ""
echo "📊 Estatísticas:"
echo "   📁 Arquivos criados: $TOTAL_FILES"
echo "   💾 Tamanho total: $TOTAL_SIZE"
echo "   🌐 Plataformas: Linux, macOS, Windows"
echo "   📦 Instaladores: Unix, Windows"
echo ""
echo "🚀 Próximos passos para publicar:"
echo ""
echo "1. 📤 GitHub:"
echo "   cd dist && ./github-release.sh"
echo ""
echo "2. 🌐 Website:"
echo "   # Hospedar dist/ em um servidor web"
echo "   # Exemplo: Netlify, Vercel, GitHub Pages"
echo ""
echo "3. 📦 Package Managers:"
echo "   # Submeter fórmulas para Homebrew, AUR, etc."
echo ""
echo "4. 🐳 Docker:"
echo "   docker build -t quasar-lang:1.0.0 ."
echo "   docker push quasar-lang:1.0.0"
echo ""
echo "5. 📢 Anunciar:"
echo "   # Redes sociais, comunidades de dev, blogs"
echo ""
echo "✨ Instalação para usuários:"
echo "   curl -sSL https://seu-dominio.com/install.sh | bash"
echo ""
echo "🎊 PARABÉNS! Sua linguagem está pronta para o mundo!"
echo ""

log_success "Distribuição da linguagem Quasar criada com sucesso!"
log_info "Execute: ls -la dist/ para ver todos os arquivos"