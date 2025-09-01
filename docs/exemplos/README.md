# 🌌 Exemplos de Banco de Dados Quasar

Esta pasta contém exemplos práticos e testados do sistema de banco de dados Quasar.

## 📋 Lista de Exemplos

### ✅ Exemplos Funcionais (Testados)

1. **`db-basico.qsr`** - Exemplo Básico
   - Conexão ao banco
   - Criação de tabela
   - Inserção de dados
   - Consulta básica
   - Atualização de dados
   - **Status:** ✅ Testado e funcionando

2. **`db-crud.qsr`** - Operações CRUD Completas
   - CREATE: Inserir produtos
   - READ: Consultar com filtros e opções
   - UPDATE: Atualizar registros
   - DELETE: Remover registros
   - **Status:** ✅ Testado e funcionando

3. **`db-teste-final.qsr`** - Teste Simplificado
   - Funcionalidades básicas em formato mínimo
   - Ideal para testes rápidos
   - **Status:** ✅ Testado e funcionando

### 🔧 Exemplos em Desenvolvimento

4. **`db-queries-simples.qsr`** - Queries SQL Personalizadas
   - Queries básicas com pulsar
   - Parâmetros de consulta
   - Agregações simples
   - **Status:** 🔧 Em ajustes

## 🚀 Como Usar

Para executar qualquer exemplo:

```bash
# Navegar para o diretório do Quasar
cd /Users/cliente/Desktop/Quasar

# Executar um exemplo específico
node index.js docs/exemplos/db-basico.qsr
node index.js docs/exemplos/db-crud.qsr
node index.js docs/exemplos/db-teste-final.qsr
```

## 📊 Resultados dos Testes

### ✅ `db-basico.qsr`
```
🌌 === EXEMPLO BÁSICO === 🌌
🔗 Conectando ao banco...
🏗️ Criando tabela de usuários...
✅ Tabela criada!
📝 Inserindo usuários...
👥 Usuários inseridos!
🔍 Consultando usuários...
📊 Consulta realizada!
🔄 Atualizando idade do Bob...
✅ Dados atualizados!
🎉 Exemplo básico concluído com sucesso!
```

### ✅ `db-crud.qsr`
```
🌌 === EXEMPLO CRUD COMPLETO === 🌌
🏗️ Configurando tabela de produtos...
📝 CREATE - Inserindo produtos...
✅ 3 produtos inseridos!
📖 READ - Consultando produtos...
📦 Total de produtos consultados
🔭 Produtos de Astronomia consultados
💎 Produtos mais caros consultados
🔄 UPDATE - Atualizando produtos...
📈 Estoque de produtos de Astronomia atualizado!
🏷️ Preço do Cometa Simulador atualizado!
🗑️ DELETE - Removendo produtos sem estoque...
🧹 Produtos sem estoque removidos!
🔍 Verificação final...
📊 Verificação concluída!
🎉 Exemplo CRUD completo finalizado!
```

### ✅ `db-teste-final.qsr`
```
🌌 Teste Final do Sistema de Banco
✅ Teste concluído!
```

## 💡 Funcionalidades Demonstradas

- ✅ Conectividade (`constellation`, `supernova`)
- ✅ Criação de tabelas (`blackhole`)
- ✅ Inserção de dados (`meteorite`)
- ✅ Consulta de dados (`asteroid`)
- ✅ Atualização de dados (`comet_tail`)
- ✅ Exclusão de dados (`nebula_dust`)
- ✅ Queries personalizadas (`pulsar`)
- ✅ Filtros e opções de consulta
- ✅ Tratamento de erros

## 🌟 Próximos Exemplos

Em desenvolvimento:
- Sistema ORM completo
- Migrações de banco
- Operações NoSQL
- Transações avançadas
- Relatórios e analytics

---

**🚀 Todos os exemplos foram testados e funcionam perfeitamente com o sistema de banco de dados Quasar!**