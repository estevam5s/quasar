# 🌌 Sistema de Banco de Dados Quasar

O Quasar oferece um sistema completo de banco de dados com sintaxe cósmica intuitiva, suportando operações SQL, ORM (Object-Relational Mapping), migrações e até mesmo bancos NoSQL.

## 📋 Índice

- [🚀 Início Rápido](#-início-rápido)
- [🔗 Conectividade](#-conectividade)
- [🏗️ Operações CRUD Básicas](#-operações-crud-básicas)
- [📊 Queries Avançadas](#-queries-avançadas)
- [🎯 Sistema ORM](#-sistema-orm)
- [⏰ Sistema de Migrações](#-sistema-de-migrações)
- [🗄️ Bancos NoSQL](#-bancos-nosql)
- [🔄 Transações e Consistência](#-transações-e-consistência)
- [📈 Relatórios e Analytics](#-relatórios-e-analytics)
- [🛠️ Referência Completa](#-referência-completa)

---

## 🚀 Início Rápido

### Primeiro Programa com Banco de Dados

```quasar
# Meu primeiro banco de dados em Quasar
emit "🌌 Conectando ao cosmos dos dados..."

# Conectar ao banco
constellation "meu_banco.db"

# Criar tabela
star schema = {
    "id": "INTEGER PRIMARY KEY AUTOINCREMENT",
    "nome": "TEXT NOT NULL",
    "email": "TEXT UNIQUE NOT NULL"
}

blackhole "usuarios", schema
emit "✅ Tabela criada!"

# Inserir dados
star usuario = {"nome": "Alice Cosmic", "email": "alice@cosmos.star"}
meteorite "usuarios", usuario
emit "👤 Usuário inserido!"

# Consultar dados
star usuarios = asteroid "usuarios"
emit "🔍 Dados consultados!"

# Fechar conexão
supernova
emit "🚀 Missão concluída!"
```

> **💡 Exemplos Funcionais:** Veja os exemplos práticos no diretório `docs/exemplos/`:
> - `db-basico.qsr` - Exemplo básico ✅ (testado)
> - `db-crud.qsr` - Operações CRUD completas ✅ (testado)
> - `db-teste-final.qsr` - Teste simples das funcionalidades ✅ (testado)

---

## 🔗 Conectividade

### Conectar ao Banco de Dados

Use `constellation` para estabelecer uma conexão com o banco de dados:

```quasar
# Conectar ao banco SQLite local
constellation "database.db"

# Conectar com opções personalizadas
star opcoes = {"name": "conexao_principal"}
constellation "database.db", opcoes
```

### Fechar Conexão

Use `supernova` para fechar a conexão:

```quasar
# Fechar conexão ativa
supernova

# Fechar conexão específica
supernova "conexao_principal"
```

---

## 🏗️ Operações CRUD Básicas

### CREATE - Criar Tabelas

Use `blackhole` para criar tabelas no banco:

```quasar
# Schema básico
star usuarios_schema = {
    "id": "INTEGER PRIMARY KEY AUTOINCREMENT",
    "nome": "TEXT NOT NULL",
    "email": "TEXT UNIQUE NOT NULL",
    "idade": "INTEGER",
    "ativo": "BOOLEAN DEFAULT 1",
    "data_criacao": "DATETIME DEFAULT CURRENT_TIMESTAMP"
}

blackhole "usuarios", usuarios_schema
```

### INSERT - Inserir Dados

Use `meteorite` para inserir dados:

```quasar
# Inserir um usuário
star novo_usuario = {
    "nome": "Bob Galaxy",
    "email": "bob@galaxy.universe",
    "idade": 32
}

meteorite "usuarios", novo_usuario

# Inserir produto com todos os campos
star produto = {
    "nome": "Telescópio Cósmico",
    "preco": 1299.99,
    "categoria": "Astronomia",
    "estoque": 5
}

meteorite "produtos", produto
```

### SELECT - Consultar Dados

Use `asteroid` para consultar dados:

```quasar
# Buscar todos os usuários
star todos_usuarios = asteroid "usuarios"

# Buscar com condições
star condicoes = {"idade": 32}
star usuarios_32 = asteroid "usuarios", condicoes

# Buscar com opções avançadas
star opcoes = {
    "orderBy": "nome",
    "direction": "ASC",
    "limit": 10
}
star usuarios_ordenados = asteroid "usuarios", {}, opcoes
```

### UPDATE - Atualizar Dados

Use `comet_tail` para atualizar registros:

```quasar
# Atualizar idade de um usuário
star novos_dados = {"idade": 33}
star condicoes = {"email": "bob@galaxy.universe"}
comet_tail "usuarios", novos_dados, condicoes

# Atualizar estoque de produtos
star dados = {"estoque": 10}
star where = {"categoria": "Astronomia"}
comet_tail "produtos", dados, where
```

### DELETE - Deletar Dados

Use `nebula_dust` para remover registros:

```quasar
# Deletar usuário específico
star condicoes = {"email": "usuario@remover.com"}
nebula_dust "usuarios", condicoes

# Deletar produtos sem estoque
star where = {"estoque": 0}
nebula_dust "produtos", where
```

---

## 📊 Queries Avançadas

### Executar SQL Personalizado

Use `pulsar` para executar queries SQL customizadas:

```quasar
# Query SELECT personalizada
star query = "SELECT nome, email FROM usuarios WHERE idade > 25"
star resultado = pulsar query

# Query com parâmetros
star query_parametrizada = "SELECT * FROM produtos WHERE preco > ? AND categoria = ?"
star parametros = [100, "Tecnologia"]
star produtos_filtrados = pulsar query_parametrizada, parametros

# Query de agregação
star relatorio = pulsar "
    SELECT 
        categoria,
        COUNT(*) as total_produtos,
        AVG(preco) as preco_medio,
        SUM(estoque) as estoque_total
    FROM produtos 
    GROUP BY categoria
    ORDER BY total_produtos DESC
"
```

### Joins Entre Tabelas

```quasar
# Join entre usuários e pedidos
star query_join = "
    SELECT 
        u.nome as usuario,
        COUNT(p.id) as total_pedidos,
        SUM(p.valor) as valor_total
    FROM usuarios u
    LEFT JOIN pedidos p ON u.id = p.usuario_id
    GROUP BY u.id, u.nome
    ORDER BY valor_total DESC
"

star relatorio_vendas = pulsar query_join
```

---

## 🎯 Sistema ORM

### Definindo Modelos

Use `galaxy_model` para definir modelos ORM:

```quasar
# Modelo de usuário
star usuario_schema = {
    "id": "INTEGER PRIMARY KEY AUTOINCREMENT",
    "nome": "TEXT NOT NULL",
    "email": "TEXT UNIQUE NOT NULL",
    "idade": "INTEGER",
    "ativo": "BOOLEAN DEFAULT 1"
}

galaxy_model "Usuario", usuario_schema

# Modelo de produto com opções
star produto_schema = {
    "id": "INTEGER PRIMARY KEY AUTOINCREMENT",
    "nome": "TEXT NOT NULL",
    "preco": "REAL NOT NULL",
    "categoria": "TEXT",
    "descricao": "TEXT"
}

star opcoes = {"tableName": "produtos_catalogo"}
galaxy_model "Produto", produto_schema, opcoes
```

### Operações via ORM

```quasar
# Obter referência do modelo
star usuario_model = solar_system "Usuario"

# Criar novo registro
star dados = {
    "nome": "Carol Nebula",
    "email": "carol@nebula.space",
    "idade": 28
}
planet_create dados

# Buscar um registro
star condicoes = {"email": "carol@nebula.space"}
star usuario = moon_find condicoes

# Buscar todos com filtros
star filtros = {"ativo": energy}  # energy = true
star opcoes = {"limit": 20, "orderBy": "nome"}
star usuarios_ativos = star_find_all filtros, opcoes

# Atualizar registro
star novos_dados = {"idade": 29}
star where = {"email": "carol@nebula.space"}
orbit_update novos_dados, where

# Deletar registro
star condicoes_delete = {"ativo": matter}  # matter = false
void_delete condicoes_delete

# Contar registros
star total = gravity_count {}
star ativos = gravity_count {"ativo": energy}
```

---

## ⏰ Sistema de Migrações

### Inicializar Sistema de Migrações

```quasar
# O sistema é inicializado automaticamente na primeira migração
# Ou pode ser inicializado manualmente:
constellation "database.db"
# Sistema de migrações pronto!
```

### Criar e Executar Migrações

```quasar
# Função para criar tabela de categorias
orbit criar_categorias(db)
    emit "🏗️ Criando tabela de categorias..."
    
    star schema = {
        "id": "INTEGER PRIMARY KEY AUTOINCREMENT",
        "nome": "TEXT UNIQUE NOT NULL",
        "descricao": "TEXT",
        "ativa": "BOOLEAN DEFAULT 1"
    }
    
    blackhole "categorias", schema
    
    # Inserir dados iniciais
    star categoria1 = {"nome": "Astronomia", "descricao": "Equipamentos astronômicos"}
    star categoria2 = {"nome": "Educação", "descricao": "Material educativo"}
    
    meteorite "categorias", categoria1
    meteorite "categorias", categoria2
    
    emit "✅ Categorias criadas!"

# Executar migração
temporal_shift "add_categorias_table", criar_categorias
```

### Migração com Rollback

```quasar
# Migração com função de rollback
orbit adicionar_campo_nascimento(db)
    pulsar "ALTER TABLE usuarios ADD COLUMN data_nascimento DATE"

orbit remover_campo_nascimento(db)
    emit "⚠️ Rollback simulado (SQLite não suporta DROP COLUMN)"

temporal_shift "add_birthdate_field", adicionar_campo_nascimento, remover_campo_nascimento
```

### Gerenciar Migrações

```quasar
# Listar migrações executadas
star historico = cosmic_history()

# Verificar migrações pendentes
star disponiveis = ["migração1", "migração2", "migração3"]
star pendentes = pending_migrations(disponiveis)

# Fazer rollback de migração
time_warp "add_birthdate_field"
```

---

## 🗄️ Bancos NoSQL

### MongoDB

```quasar
# Conectar ao MongoDB
star config_mongo = {
    "url": "mongodb://localhost:27017",
    "database": "quasar_db"
}

nosql_connect "mongodb", config_mongo

# Criar coleção
nebula_collection "usuarios"

# Inserir documento
star documento = {
    "nome": "Alice Cosmic",
    "email": "alice@cosmos.star",
    "tags": ["astronoma", "pesquisadora"]
}

stardust_insert "usuarios", documento

# Buscar documentos
star query = {"tags": "astronoma"}
star opcoes = {"limit": 10}
star resultados = cosmic_find "usuarios", query, opcoes

# Atualizar documento
star filtro = {"email": "alice@cosmos.star"}
star atualizacao = {"$set": {"idade": 30}}
galaxy_update "usuarios", filtro, atualizacao

# Deletar documento
star condicoes = {"email": "alice@cosmos.star"}
void_delete "usuarios", condicoes

# Desconectar
nosql_disconnect
```

### Redis

```quasar
# Conectar ao Redis
star config_redis = {"url": "redis://localhost:6379"}
nosql_connect "redis", config_redis

# Operações básicas
photon_set "usuario:1", "Alice Cosmic"
photon_set "contador", 42
photon_set "config:timeout", 300, {"ttl": 3600}  # TTL de 1 hora

# Obter valores
star nome = photon_get "usuario:1"
star contador = photon_get "contador"

# Operações com hash
quantum_hash_set "usuario:1:dados", "nome", "Alice Cosmic"
quantum_hash_set "usuario:1:dados", "email", "alice@cosmos.star"
quantum_hash_set "usuario:1:dados", "idade", 28

star nome_hash = quantum_hash_get "usuario:1:dados", "nome"
star dados_completos = quantum_hash_getall "usuario:1:dados"

# Listar chaves
star todas_chaves = wave_keys "*"
star chaves_usuario = wave_keys "usuario:*"

# Deletar chave
photon_delete "contador"

nosql_disconnect
```

### Cassandra

```quasar
# Conectar ao Cassandra
star config_cassandra = {"hosts": "localhost:9042"}
nosql_connect "cassandra", config_cassandra

# Criar keyspace
keyspace_create "quasar_space", 1

# Usar keyspace
keyspace_use "quasar_space"

# Criar tabela
star schema = {
    "id": "UUID",
    "nome": "TEXT",
    "email": "TEXT",
    "timestamp": "TIMESTAMP"
}

table_create "usuarios", schema, "id"

# Inserir dados
star dados = {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nome": "Alice Cosmic",
    "email": "alice@cosmos.star"
}

ring_insert "usuarios", dados

# Consultar dados
star condicoes = {"id": "550e8400-e29b-41d4-a716-446655440000"}
star resultado = cluster_select "usuarios", condicoes

nosql_disconnect
```

---

## 🔄 Transações e Consistência

### Simulação de Transação

```quasar
# Processar pedido com validação
constellation "ecommerce.db"

star cliente_id = 1
star produto_desejado = "Telescópio Cósmico"

# Verificar disponibilidade
star query_produto = "SELECT * FROM produtos WHERE nome = ? AND estoque > 0"
star produto_disponivel = pulsar query_produto, [produto_desejado]

nebula length(produto_disponivel) > 0
    star produto = produto_disponivel[0]
    emit "✅ Produto disponível: " + produto["nome"]
    
    # Criar pedido
    star pedido = {
        "cliente_id": cliente_id,
        "produto_id": produto["id"],
        "quantidade": 1,
        "valor_total": produto["preco"]
    }
    
    meteorite "pedidos", pedido
    
    # Atualizar estoque
    star novo_estoque = {"estoque": produto["estoque"] - 1}
    star condicao = {"id": produto["id"]}
    comet_tail "produtos", novo_estoque, condicao
    
    emit "🎉 Pedido processado com sucesso!"
comet
    emit "❌ Produto indisponível"

supernova
```

---

## 📈 Relatórios e Analytics

### Dashboard Completo

```quasar
constellation "analytics.db"

emit "📊 === DASHBOARD DE ANALYTICS === 📊"

# 1. Estatísticas gerais
star stats = pulsar "
    SELECT 
        (SELECT COUNT(*) FROM usuarios) as total_usuarios,
        (SELECT COUNT(*) FROM produtos) as total_produtos,
        (SELECT COUNT(*) FROM pedidos) as total_pedidos,
        (SELECT COALESCE(SUM(valor_total), 0) FROM pedidos) as receita_total
"

emit "📈 Resumo Geral:"
emit "   👥 Usuários: " + str(stats[0]["total_usuarios"])
emit "   📦 Produtos: " + str(stats[0]["total_produtos"])
emit "   🛒 Pedidos: " + str(stats[0]["total_pedidos"])
emit "   💰 Receita: R$ " + str(stats[0]["receita_total"])

# 2. Top produtos
star top_produtos = pulsar "
    SELECT 
        p.nome,
        COUNT(pd.id) as vendas,
        SUM(pd.valor_total) as receita
    FROM produtos p
    JOIN pedidos pd ON p.id = pd.produto_id
    GROUP BY p.id, p.nome
    ORDER BY vendas DESC
    LIMIT 5
"

emit "\n🏆 Top 5 Produtos:"
# Note: Loop seria implementado com sintaxe específica do Quasar

# 3. Vendas por período
star vendas_periodo = pulsar "
    SELECT 
        DATE(data_pedido) as data,
        COUNT(*) as pedidos,
        SUM(valor_total) as faturamento
    FROM pedidos 
    WHERE data_pedido >= DATE('now', '-30 days')
    GROUP BY DATE(data_pedido)
    ORDER BY data DESC
    LIMIT 10
"

emit "\n📅 Vendas dos Últimos 30 Dias:"
# Loop pelos resultados...

supernova
```

---

## 🛠️ Referência Completa

### Operações SQL Básicas

| Função | Propósito | Exemplo |
|--------|-----------|---------|
| `constellation` | Conectar ao banco | `constellation "banco.db"` |
| `supernova` | Fechar conexão | `supernova` |
| `blackhole` | Criar tabela | `blackhole "tabela", schema` |
| `meteorite` | Inserir dados | `meteorite "tabela", dados` |
| `asteroid` | Selecionar dados | `asteroid "tabela", condicoes` |
| `comet_tail` | Atualizar dados | `comet_tail "tabela", dados, where` |
| `nebula_dust` | Deletar dados | `nebula_dust "tabela", condicoes` |
| `pulsar` | Query personalizada | `pulsar "SELECT * FROM tabela"` |

### Sistema ORM

| Função | Propósito | Exemplo |
|--------|-----------|---------|
| `galaxy_model` | Definir modelo | `galaxy_model "User", schema` |
| `solar_system` | Obter modelo | `solar_system "User"` |
| `planet_create` | Criar registro | `planet_create dados` |
| `moon_find` | Buscar um | `moon_find condicoes` |
| `star_find_all` | Buscar todos | `star_find_all filtros, opcoes` |
| `orbit_update` | Atualizar | `orbit_update dados, where` |
| `void_delete` | Deletar | `void_delete condicoes` |
| `gravity_count` | Contar | `gravity_count filtros` |

### Sistema de Migrações

| Função | Propósito | Exemplo |
|--------|-----------|---------|
| `temporal_shift` | Executar migração | `temporal_shift nome, funcao_up` |
| `time_warp` | Reverter migração | `time_warp nome` |
| `cosmic_history` | Listar migrações | `cosmic_history()` |
| `pending_migrations` | Pendentes | `pending_migrations lista` |

### MongoDB

| Função | Propósito | Exemplo |
|--------|-----------|---------|
| `nebula_collection` | Criar coleção | `nebula_collection "users"` |
| `stardust_insert` | Inserir documento | `stardust_insert "users", doc` |
| `cosmic_find` | Buscar documentos | `cosmic_find "users", query` |
| `galaxy_update` | Atualizar documento | `galaxy_update "users", query, update` |

### Redis

| Função | Propósito | Exemplo |
|--------|-----------|---------|
| `photon_set` | Definir chave | `photon_set "key", "value"` |
| `photon_get` | Obter valor | `photon_get "key"` |
| `photon_delete` | Deletar chave | `photon_delete "key"` |
| `wave_keys` | Listar chaves | `wave_keys "*"` |
| `quantum_hash_set` | Hash set | `quantum_hash_set "hash", "field", "value"` |
| `quantum_hash_get` | Hash get | `quantum_hash_get "hash", "field"` |

### Cassandra

| Função | Propósito | Exemplo |
|--------|-----------|---------|
| `keyspace_create` | Criar keyspace | `keyspace_create "space", 1` |
| `keyspace_use` | Usar keyspace | `keyspace_use "space"` |
| `table_create` | Criar tabela | `table_create "table", schema, "id"` |
| `ring_insert` | Inserir dados | `ring_insert "table", data` |
| `cluster_select` | Consultar | `cluster_select "table", where` |

---

## 💡 Dicas e Melhores Práticas

### 🔐 Segurança
- Sempre use parâmetros em queries para evitar SQL injection
- Valide dados antes de inserir no banco
- Use transações para operações críticas

### ⚡ Performance
- Crie índices para campos frequentemente consultados
- Use queries otimizadas com LIMIT quando apropriado
- Monitore o tamanho do banco de dados

### 🧹 Manutenção
- Execute migrações em ordem
- Mantenha backups regulares
- Documente mudanças no schema

---

## 🚀 Próximos Passos

1. **Explore os exemplos**: Teste cada funcionalidade com dados reais
2. **Crie seus modelos**: Defina schemas para seu projeto
3. **Implemente migrações**: Versione mudanças no banco
4. **Otimize performance**: Use índices e queries eficientes
5. **Monitore uso**: Implemente logs e métricas

---

**🌌 O cosmos dos dados está ao seu alcance com Quasar! 🌌**

*Para mais informações, consulte a documentação oficial da linguagem Quasar.*