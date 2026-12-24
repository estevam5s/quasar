# Quasar Language Makefile

.PHONY: test run clean install docs examples

# Default target
all: test examples

# Run tests
test:
	@echo "🧪 Running Quasar tests..."
	node tests/run-tests.js

# Run examples
examples:
	@echo "🌌 Running Quasar examples..."
	@echo "\n=== Basic Example ==="
	node index.js examples/basic.qsr
	@echo "\n=== OOP Example ==="
	node index.js examples/oop.qsr
	@echo "\n=== Advanced Example ==="
	node index.js examples/advanced.qsr

# Start REPL
repl:
	@echo "🌌 Starting Quasar REPL..."
	node index.js

# Clean generated files
clean:
	@echo "🧹 Cleaning up..."
	rm -rf node_modules/
	rm -rf dist/
	rm -f *.log

# Install as global command
install:
	@echo "📦 Installing Quasar globally..."
	npm link
	@echo "✅ Quasar installed! Use 'quasar' command anywhere."

# Uninstall global command
uninstall:
	@echo "📦 Uninstalling Quasar..."
	npm unlink

# Generate documentation
docs:
	@echo "📚 Documentation available:"
	@echo "  - Syntax: docs/syntax.md"
	@echo "  - Examples: examples/"
	@echo "  - Tests: tests/"

# Run specific example
run-basic:
	node index.js examples/basic.qsr

run-oop:
	node index.js examples/oop.qsr

run-advanced:
	node index.js examples/advanced.qsr

# Development helpers
dev-test:
	@echo "🔄 Running development tests (watch mode simulation)..."
	while true; do \
		make test; \
		echo "Press Ctrl+C to stop, or any key to run again..."; \
		read -n 1; \
	done

# Benchmark (simple timing)
benchmark:
	@echo "⏱️  Running Quasar benchmarks..."
	@time node index.js examples/basic.qsr > /dev/null
	@time node index.js examples/oop.qsr > /dev/null
	@time node index.js examples/advanced.qsr > /dev/null

# Help
help:
	@echo "🌌 Quasar Language Makefile"
	@echo "Available targets:"
	@echo "  all         - Run tests and examples"
	@echo "  test        - Run test suite"
	@echo "  examples    - Run all examples"
	@echo "  repl        - Start interactive REPL"
	@echo "  install     - Install globally (npm link)"
	@echo "  uninstall   - Uninstall global command"
	@echo "  clean       - Clean generated files"
	@echo "  docs        - Show documentation info"
	@echo "  run-basic   - Run basic example"
	@echo "  run-oop     - Run OOP example"
	@echo "  run-advanced- Run advanced example"
	@echo "  benchmark   - Simple performance test"
	@echo "  help        - Show this help"
