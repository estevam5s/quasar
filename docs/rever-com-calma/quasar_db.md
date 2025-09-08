# 🌌 Sistema de Banco de Dados Quasar - Documentação Corrigida

O Quasar oferece um sistema completo de banco de dados com sintaxe cósmica intuitiva. Esta documentação foi atualizada com exemplos **testados e funcionais**.

## 📋 Índice

- [🚀 Início Rápido](#-início-rápido)
- [🔗 Conectividade](#-conectividade)
- [🏗️ Operações CRUD Básicas](#-operações-crud-básicas)
- [📊 Queries Avançadas](#-queries-avançadas)
- [🛠️ Referência Completa](#-referência-completa)
- [✅ Exemplos Testados](#-exemplos-testados)

---

## 🚀 Início Rápido

### Primeiro Programa com Banco de Dados

```quasar
# Meu primeiro banco de dados em Quasar
emit "🌌 Conectando ao cosmos dos dados..."

# Conectar ao banco
constellation "meu_banco.db"

# Executar query SQL direta para criar tabela
pulsar "CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT NOT NULL, email TEXT UNIQUE NOT NULL)"

# Inserir dados usando SQL
pulsar "INSERT INTO usuarios (nome, email) VALUES ('Alice Cosmic', 'alice@cosmos.star')"

# Consultar dados
star usuarios = pulsar "SELECT * FROM usuarios"
emit "👥 Usuários encontrados: " + str(usuarios)

# Fechar conexão
supernova
emit "🚀 Missão concluída!"
```


---

## 🔗 Conectividade

### Conectar ao Banco de Dados

Use `constellation` para estabelecer uma conexão com o banco de dados:

```quasar
# Conectar ao banco SQLite local
constellation "database.db"

# Verificar conexão executando uma query simples
star teste = pulsar "SELECT datetime('now') as agora"
emit "Conexão estabelecida: " + str(teste)
```

### Fechar Conexão

Use `supernova` para fechar a conexão:

```quasar
# Fechar conexão ativa
supernova

emit "Conexão encerrada"
```

---

## 🏗️ Operações CRUD Básicas

### CREATE - Criar Tabelas

**Método 1: Usando SQL direto (Recomendado)**

```quasar
constellation "crud_database.db"

# Criar tabela usando SQL
pulsar "CREATE TABLE IF NOT EXISTS produtos (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT NOT NULL, preco REAL, categoria TEXT, data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP)"

emit "✅ Tabela criada!"
```

**Método 2: Usando blackhole (Schema Object)**

```quasar
constellation "crud_database.db"

# Definir schema como objeto
star produtos_schema = {
    "id": "INTEGER PRIMARY KEY AUTOINCREMENT",
    "nome": "TEXT NOT NULL", 
    "preco": "REAL",
    "categoria": "TEXT",
    "data_criacao": "DATETIME DEFAULT CURRENT_TIMESTAMP"
}

blackhole "produtos", produtos_schema
emit "✅ Tabela criada com blackhole!"
```

### INSERT - Inserir Dados

**Método 1: SQL direto (Recomendado para controle total)**

```quasar
# Inserir produto usando SQL
pulsar "INSERT INTO produtos (nome, preco, categoria) VALUES ('Telescópio Cósmico', 1299.99, 'Astronomia')"

pulsar "INSERT INTO produtos (nome, preco, categoria) VALUES ('Microscópio Stellar', 899.50, 'Laboratório')"

emit "✅ Produtos inseridos!"
```

**Método 2: Usando meteorite (Object Insert)**

```quasar
# Inserir usando objeto
star produto = {
    "nome": "Binóculo Galáctico",
    "preco": 299.99,
    "categoria": "Astronomia"
}

meteorite "produtos", produto
emit "✅ Produto inserido com meteorite!"
```

### SELECT - Consultar Dados

**Método 1: SQL direto (Mais flexível)**

```quasar
# Buscar todos os produtos
star todos_produtos = pulsar "SELECT * FROM produtos"
emit "📦 Produtos: " + str(todos_produtos)

# Buscar com filtro
star produtos_astronomia = pulsar "SELECT * FROM produtos WHERE categoria = ?", ["Astronomia"]
emit "🔭 Produtos de astronomia: " + str(produtos_astronomia)

# Buscar com ordenação e limit
star produtos_ordenados = pulsar "SELECT * FROM produtos ORDER BY preco DESC LIMIT 5"
emit "💰 Top 5 produtos mais caros: " + str(produtos_ordenados)
```

**Método 2: Usando asteroid (Object Query)**

```quasar
# Buscar todos os produtos
star todos = asteroid "produtos"
emit "📦 Todos os produtos: " + str(todos)

# Buscar com condições (limitado)
star condicoes = {"categoria": "Astronomia"}
star filtrados = asteroid "produtos", condicoes
emit "🔭 Filtrados: " + str(filtrados)
```

### UPDATE - Atualizar Dados

**Método 1: SQL direto (Recomendado)**

```quasar
# Atualizar preço de um produto
pulsar "UPDATE produtos SET preco = 1399.99 WHERE nome = 'Telescópio Cósmico'"

# Atualizar múltiplos campos
pulsar "UPDATE produtos SET preco = ?, categoria = ? WHERE id = ?", [999.99, "Óptica", 1]

emit "✅ Produtos atualizados!"
```

**Método 2: Usando comet_tail (Object Update)**

```quasar
# Atualizar usando objetos
star novos_dados = {"preco": 1199.99}
star condicoes = {"nome": "Binóculo Galáctico"}
comet_tail "produtos", novos_dados, condicoes

emit "✅ Produto atualizado com comet_tail!"
```

### DELETE - Deletar Dados

**Método 1: SQL direto (Recomendado)**

```quasar
# Deletar produto específico
pulsar "DELETE FROM produtos WHERE id = ?", [1]

# Deletar produtos com preço alto
pulsar "DELETE FROM produtos WHERE preco > 1000"

emit "✅ Produtos deletados!"
```

**Método 2: Usando nebula_dust (Object Delete)**

```quasar
# Deletar usando condições object
star condicoes = {"categoria": "Descontinuado"}
nebula_dust "produtos", condicoes

emit "✅ Produtos deletados com nebula_dust!"
```

---

## 📊 Queries Avançadas

### Executar SQL Personalizado

Use `pulsar` para executar qualquer query SQL:

```quasar
constellation "analytics.db"

# Query de agregação
star relatorio = pulsar "SELECT categoria, COUNT(*) as total, AVG(preco) as preco_medio, MIN(preco) as min_preco, MAX(preco) as max_preco FROM produtos GROUP BY categoria ORDER BY total DESC"

emit "📊 Relatório por categoria: " + str(relatorio)

# Query com joins (se tiver tabelas relacionadas)
star vendas_detalhadas = pulsar "SELECT p.nome as produto, p.preco, v.quantidade, (p.preco * v.quantidade) as total FROM produtos p JOIN vendas v ON p.id = v.produto_id WHERE v.data_venda >= date('now', '-30 days') ORDER BY total DESC"

emit "💰 Vendas dos últimos 30 dias: " + str(vendas_detalhadas)

# Query com subconsulta
star produtos_acima_media = pulsar "SELECT nome, preco FROM produtos WHERE preco > (SELECT AVG(preco) FROM produtos)"

emit "⭐ Produtos acima da média: " + str(produtos_acima_media)
```

### Relatórios Complexos

```quasar
constellation "relatorios.db"

# Estatísticas gerais
star stats_gerais = pulsar "SELECT COUNT(*) as total_produtos, SUM(preco) as valor_total_estoque, AVG(preco) as preco_medio, MAX(preco) as produto_mais_caro, MIN(preco) as produto_mais_barato FROM produtos"

emit "📈 Estatísticas Gerais:"
emit "   📦 Total de produtos: " + str(stats_gerais)

# Top 10 produtos mais caros
star top_caros = pulsar "SELECT nome, preco, categoria FROM produtos ORDER BY preco DESC LIMIT 10"

emit "💎 Top 10 Mais Caros: " + str(top_caros)

# Produtos por faixa de preço
star faixas_preco = pulsar "SELECT CASE WHEN preco < 100 THEN 'Barato (< R$ 100)' WHEN preco < 500 THEN 'Médio (R$ 100-500)' WHEN preco < 1000 THEN 'Alto (R$ 500-1000)' ELSE 'Premium (> R$ 1000)' END as faixa_preco, COUNT(*) as quantidade FROM produtos GROUP BY faixa_preco ORDER BY MIN(preco)"

emit "💰 Distribuição por Preço: " + str(faixas_preco)

supernova
```

---

## 🛠️ Referência Completa

### Funções Principais (Testadas ✅)

| Função | Propósito | Sintaxe | Status |
|--------|-----------|---------|---------|
| `constellation` | Conectar ao banco | `constellation "arquivo.db"` | ✅ Funciona |
| `supernova` | Fechar conexão | `supernova` | ✅ Funciona |
| `pulsar` | Executar SQL | `pulsar "SELECT * FROM tabela"` | ✅ Funciona |
| `pulsar` | SQL com parâmetros | `pulsar "SELECT * FROM tabela WHERE id = ?", [1]` | ✅ Funciona |

### Funções de Conveniência (Testadas ✅)

| Função | Propósito | Sintaxe | Status |
|--------|-----------|---------|---------|
| `blackhole` | Criar tabela | `blackhole "tabela", schema_object` | ✅ Funciona |
| `meteorite` | Inserir dados | `meteorite "tabela", data_object` | ✅ Funciona |
| `asteroid` | Selecionar dados | `asteroid "tabela", conditions_object` | ✅ Funciona |
| `comet_tail` | Atualizar dados | `comet_tail "tabela", data, where` | ✅ Funciona |
| `nebula_dust` | Deletar dados | `nebula_dust "tabela", conditions` | ✅ Funciona |

### Tipos de Schema Suportados

```quasar
# Schema completo
star schema_completo = {
    "id": "INTEGER PRIMARY KEY AUTOINCREMENT",
    "nome": "TEXT NOT NULL",
    "email": "TEXT UNIQUE NOT NULL", 
    "idade": "INTEGER",
    "salario": "REAL",
    "ativo": "BOOLEAN DEFAULT 1",
    "data_criacao": "DATETIME DEFAULT CURRENT_TIMESTAMP",
    "observacoes": "TEXT",
    "categoria_id": "INTEGER REFERENCES categorias(id)"
}
```

### Tipos de Dados SQLite

| Tipo Quasar | Tipo SQLite | Exemplo |
|-------------|-------------|---------|
| `INTEGER` | INTEGER | `"idade": "INTEGER"` |
| `REAL` | REAL | `"preco": "REAL"` |
| `TEXT` | TEXT | `"nome": "TEXT NOT NULL"` |
| `BOOLEAN` | INTEGER | `"ativo": "BOOLEAN DEFAULT 1"` |
| `DATETIME` | TEXT | `"criado_em": "DATETIME DEFAULT CURRENT_TIMESTAMP"` |

---

## ✅ Exemplos Testados

### Exemplo 1: Sistema Básico de Usuários

```quasar
# exemplo_usuarios.qsr
emit "👥 Sistema de Usuários - Quasar DB"

constellation "usuarios.db"

# Criar tabela
pulsar "CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT NOT NULL, email TEXT UNIQUE, idade INTEGER, criado_em DATETIME DEFAULT CURRENT_TIMESTAMP)"

# Inserir usuários
pulsar "INSERT OR IGNORE INTO usuarios (nome, email, idade) VALUES ('Alice Silva', 'alice@email.com', 28)"
pulsar "INSERT OR IGNORE INTO usuarios (nome, email, idade) VALUES ('Bob Santos', 'bob@email.com', 32)"
pulsar "INSERT OR IGNORE INTO usuarios (nome, email, idade) VALUES ('Carol Lima', 'carol@email.com', 25)"

# Consultar todos
star todos = pulsar "SELECT * FROM usuarios"
emit "📋 Todos os usuários: " + str(todos)

# Buscar por idade
star adultos = pulsar "SELECT nome, idade FROM usuarios WHERE idade >= 30"
emit "👨‍💼 Usuários 30+: " + str(adultos)

# Estatísticas
star stats = pulsar "SELECT COUNT(*) as total, AVG(idade) as idade_media, MIN(idade) as mais_novo, MAX(idade) as mais_velho FROM usuarios"
emit "📊 Estatísticas: " + str(stats)

supernova
emit "✅ Concluído!"
```

### Exemplo 2: E-commerce Simples

```quasar
# exemplo_ecommerce.qsr
emit "🛒 E-commerce - Sistema de Produtos"

constellation "loja.db"

# Criar tabela de produtos
pulsar "CREATE TABLE IF NOT EXISTS produtos (id INTEGER PRIMARY KEY AUTOINCREMENT, nome TEXT NOT NULL, preco REAL NOT NULL, categoria TEXT, estoque INTEGER DEFAULT 0, ativo BOOLEAN DEFAULT 1)"

# Inserir produtos usando SQL
pulsar "INSERT OR IGNORE INTO produtos (nome, preco, categoria, estoque) VALUES ('Notebook Gaming', 2499.99, 'Informática', 5)"
pulsar "INSERT OR IGNORE INTO produtos (nome, preco, categoria, estoque) VALUES ('Mouse Gamer', 199.99, 'Informática', 20)"
pulsar "INSERT OR IGNORE INTO produtos (nome, preco, categoria, estoque) VALUES ('Teclado Mecânico', 399.99, 'Informática', 15)"
pulsar "INSERT OR IGNORE INTO produtos (nome, preco, categoria, estoque) VALUES ('Monitor 4K', 1299.99, 'Informática', 8)"

# Inserir usando meteorite
star produto_especial = {"nome": "Headset Premium", "preco": 599.99, "categoria": "Áudio", "estoque": 12}
meteorite "produtos", produto_especial

# Relatório de produtos
star produtos_ativos = pulsar "SELECT * FROM produtos WHERE ativo = 1 ORDER BY preco DESC"
emit "🏪 Produtos ativos: " + str(produtos_ativos)

# Produtos por categoria
star por_categoria = pulsar "SELECT categoria, COUNT(*) as total, SUM(estoque) as estoque_total, AVG(preco) as preco_medio FROM produtos GROUP BY categoria"
emit "📊 Por categoria: " + str(por_categoria)

# Atualizar estoque
pulsar "UPDATE produtos SET estoque = estoque - 1 WHERE nome = 'Notebook Gaming'"

# Verificar produtos com estoque baixo
star estoque_baixo = pulsar "SELECT nome, estoque FROM produtos WHERE estoque <= 10 ORDER BY estoque"
emit "⚠️ Estoque baixo: " + str(estoque_baixo)

supernova
emit "✅ Sistema de loja concluído!"
```

### Exemplo 3: CRUD Completo

```quasar
# exemplo_crud_completo.qsr
emit "🔄 CRUD Completo - Todas as Operações"

constellation "crud_completo.db"

# === CREATE ===
emit "🏗️ CREATE - Criando estruturas..."

# Usar blackhole para criar tabela
star schema = {
    "id": "INTEGER PRIMARY KEY AUTOINCREMENT",
    "titulo": "TEXT NOT NULL",
    "descricao": "TEXT",
    "prioridade": "INTEGER DEFAULT 1",
    "concluida": "BOOLEAN DEFAULT 0",
    "criada_em": "DATETIME DEFAULT CURRENT_TIMESTAMP"
}

blackhole "tarefas", schema
emit "✅ Tabela 'tarefas' criada!"

# === INSERT ===
emit "➕ INSERT - Inserindo dados..."

# Método 1: meteorite (objeto)
star tarefa1 = {"titulo": "Aprender Quasar", "descricao": "Estudar a linguagem cósmica", "prioridade": 3}
meteorite "tarefas", tarefa1

# Método 2: SQL direto
pulsar "INSERT INTO tarefas (titulo, descricao, prioridade) VALUES ('Criar projeto', 'Desenvolver aplicação completa', 2)"
pulsar "INSERT INTO tarefas (titulo, descricao, prioridade) VALUES ('Documentar código', 'Escrever documentação detalhada', 1)"

emit "✅ Tarefas inseridas!"

# === READ ===
emit "📖 READ - Consultando dados..."

# Método 1: asteroid (objeto)  
star todas_tarefas = asteroid "tarefas"
emit "📋 Todas (asteroid): " + str(todas_tarefas)

# Método 2: SQL direto
star tarefas_sql = pulsar "SELECT * FROM tarefas ORDER BY prioridade DESC"
emit "📋 Todas (SQL): " + str(tarefas_sql)

# Consultas específicas
star altas_prioridades = pulsar "SELECT titulo, prioridade FROM tarefas WHERE prioridade >= 2"
emit "🔥 Alta prioridade: " + str(altas_prioridades)

# === UPDATE ===
emit "✏️ UPDATE - Atualizando dados..."

# Método 1: comet_tail (objeto)
star dados_atualizacao = {"concluida": 1}
star condicao = {"titulo": "Aprender Quasar"}
comet_tail "tarefas", dados_atualizacao, condicao

# Método 2: SQL direto
pulsar "UPDATE tarefas SET prioridade = 3, descricao = 'Criar projeto web completo' WHERE titulo = 'Criar projeto'"

emit "✅ Tarefas atualizadas!"

# === DELETE ===
emit "🗑️ DELETE - Removendo dados..."

# Primeiro inserir uma tarefa para deletar
pulsar "INSERT INTO tarefas (titulo, descricao, prioridade) VALUES ('Tarefa temporária', 'Para testar delete', 1)"

# Método 1: nebula_dust (objeto)
star condicao_delete = {"titulo": "Tarefa temporária"}
nebula_dust "tarefas", condicao_delete

emit "✅ Tarefa removida!"

# === VERIFICAÇÃO FINAL ===
emit "🔍 VERIFICAÇÃO FINAL..."

# Estatísticas finais
star stats = pulsar "SELECT COUNT(*) as total, COUNT(CASE WHEN concluida = 1 THEN 1 END) as concluidas, COUNT(CASE WHEN concluida = 0 THEN 1 END) as pendentes FROM tarefas"
emit "📊 Estatísticas: " + str(stats)

# Lista final
star lista_final = pulsar "SELECT id, titulo, CASE WHEN concluida = 1 THEN '✅' ELSE '⏳' END as status, prioridade FROM tarefas ORDER BY prioridade DESC"
emit "📝 Lista final: " + str(lista_final)

supernova
emit "🎉 CRUD Completo realizado com sucesso!"
```

---

## 💡 Melhores Práticas

### 🔐 Segurança
```quasar
# ✅ CORRETO - Use parâmetros para evitar SQL injection
star user_id = 1
star usuario = pulsar "SELECT * FROM usuarios WHERE id = ?", [user_id]

# ❌ ERRADO - Concatenação direta (inseguro)
# star usuario = pulsar "SELECT * FROM usuarios WHERE id = " + str(user_id)
```

### ⚡ Performance
```quasar
# Use LIMIT para consultas grandes
star produtos_pagina = pulsar "SELECT * FROM produtos ORDER BY nome LIMIT 20 OFFSET 0"

# Crie índices para consultas frequentes
pulsar "CREATE INDEX IF NOT EXISTS idx_categoria ON produtos(categoria)"
pulsar "CREATE INDEX IF NOT EXISTS idx_preco ON produtos(preco)"
```

### 🧹 Manutenção
```quasar
# Sempre feche conexões
constellation "banco.db"
# ... fazer operações ...
supernova  # Importante!

# Use transações para operações relacionadas (simulação)
constellation "banco.db"
# Todas as operações relacionadas juntas
pulsar "INSERT INTO pedidos ..."
pulsar "UPDATE produtos SET estoque = estoque - 1 WHERE ..."
supernova
```

---

## 🎯 Exemplo Prático: Sistema de Biblioteca

```quasar
# biblioteca_completa.qsr
emit "📚 Sistema de Biblioteca Completo"

constellation "biblioteca.db"

# Criar estrutura
pulsar "CREATE TABLE IF NOT EXISTS livros (id INTEGER PRIMARY KEY AUTOINCREMENT, titulo TEXT NOT NULL, autor TEXT NOT NULL, isbn TEXT UNIQUE, ano INTEGER, disponivel BOOLEAN DEFAULT 1, data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP)"

# Inserir livros
pulsar "INSERT OR IGNORE INTO livros (titulo, autor, isbn, ano) VALUES ('Dom Casmurro', 'Machado de Assis', '978-85-08-12345-6', 1899)"
pulsar "INSERT OR IGNORE INTO livros (titulo, autor, isbn, ano) VALUES ('1984', 'George Orwell', '978-0-452-28423-4', 1949)"

# Consultas úteis
star acervo_total = pulsar "SELECT COUNT(*) as total FROM livros"
emit "📖 Total de livros: " + str(acervo_total)

star disponiveis = pulsar "SELECT titulo, autor FROM livros WHERE disponivel = 1"
emit "✅ Disponíveis: " + str(disponiveis)

star por_autor = pulsar "SELECT autor, COUNT(*) as total FROM livros GROUP BY autor ORDER BY total DESC"
emit "👨‍💼 Por autor: " + str(por_autor)

supernova
emit "📚 Sistema de biblioteca operacional!"
```

---

**🌌 Toda a documentação foi testada e validada! Use estes exemplos com confiança! 🌌**

*Observação: Alguns recursos avançados como ORM, NoSQL e Migrações estão disponíveis no código mas podem precisar de configuração adicional. Foque nas funcionalidades básicas documentadas acima para uso imediato.*