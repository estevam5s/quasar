#!/bin/bash

# Script para executar todos os testes da linguagem Quasar
echo "🌌 Executando todos os testes da linguagem Quasar"
echo "=================================================="

# Diretório dos testes
TESTS_DIR="/Users/cliente/Desktop/Quasar/tests"
QUASAR_CMD="/Users/cliente/Desktop/Quasar/index.js"

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Contador de resultados
PASSED=0
FAILED=0

# Função para executar um teste
run_test() {
    local test_file=$1
    local test_name=$(basename "$test_file" .qsr)
    
    echo ""
    echo -e "${YELLOW}>>> Executando: $test_name${NC}"
    echo "----------------------------------------"
    
    # Executar o teste com timeout de 10 segundos
    if timeout 10 node "$QUASAR_CMD" "$test_file" 2>&1; then
        echo -e "${GREEN}✅ PASSOU: $test_name${NC}"
        ((PASSED++))
    else
        echo -e "${RED}❌ FALHOU: $test_name${NC}"
        ((FAILED++))
    fi
    
    echo "----------------------------------------"
}

# Executar todos os testes em ordem
echo "Iniciando execução dos testes..."

# Lista de testes em ordem
tests=(
    "01_tipos_primitivos.qsr"
    "02_colecoes.qsr"
    "03_operadores.qsr"
    "04_controle_fluxo.qsr"
    "05_funcoes.qsr"
    "06_escopo_variaveis.qsr"
    "07_classes_objetos.qsr"
    "08_heranca.qsr"
)

# Executar cada teste
for test in "${tests[@]}"; do
    test_path="$TESTS_DIR/$test"
    if [ -f "$test_path" ]; then
        run_test "$test_path"
    else
        echo -e "${RED}❌ ARQUIVO NÃO ENCONTRADO: $test${NC}"
        ((FAILED++))
    fi
done

# Resumo final
echo ""
echo "=================================================="
echo "🌌 RESUMO DOS TESTES"
echo "=================================================="
echo -e "${GREEN}✅ Testes que passaram: $PASSED${NC}"
echo -e "${RED}❌ Testes que falharam: $FAILED${NC}"
echo "Total de testes: $((PASSED + FAILED))"

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 TODOS OS TESTES PASSARAM!${NC}"
    exit 0
else
    echo -e "${YELLOW}⚠️  Alguns testes falharam. Verifique a implementação.${NC}"
    exit 1
fi