/**
 * Script para criar banco de dados de teste para Quasar
 * Gera arquivo test_database.db com dados de exemplo
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'test_database.db');

console.log('🌌 Criando banco de dados de teste para Quasar...');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Erro ao criar banco:', err.message);
        return;
    }
    console.log('✅ Conectado ao banco de dados SQLite.');
});

// Criar tabelas
db.serialize(() => {
    // Tabela de usuários
    db.run(`CREATE TABLE usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        idade INTEGER,
        ativo BOOLEAN DEFAULT 1,
        data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Tabela de produtos
    db.run(`CREATE TABLE produtos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        preco REAL NOT NULL,
        categoria TEXT,
        estoque INTEGER DEFAULT 0,
        descricao TEXT
    )`);

    // Tabela de pedidos
    db.run(`CREATE TABLE pedidos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER,
        produto_id INTEGER,
        quantidade INTEGER DEFAULT 1,
        total REAL,
        data_pedido DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (usuario_id) REFERENCES usuarios (id),
        FOREIGN KEY (produto_id) REFERENCES produtos (id)
    )`);

    // Inserir dados de teste - Usuários
    const usuarioStmt = db.prepare(`INSERT INTO usuarios (nome, email, idade) VALUES (?, ?, ?)`);
    const usuarios = [
        ['Alice Cosmic', 'alice@galaxy.space', 25],
        ['Bob Stellar', 'bob@nebula.cosmos', 30],
        ['Carol Universe', 'carol@quasar.star', 28],
        ['Dave Asteroid', 'dave@meteor.belt', 35],
        ['Eva Supernova', 'eva@blackhole.void', 22]
    ];

    usuarios.forEach(usuario => {
        usuarioStmt.run(usuario);
    });
    usuarioStmt.finalize();

    // Inserir dados de teste - Produtos
    const produtoStmt = db.prepare(`INSERT INTO produtos (nome, preco, categoria, estoque, descricao) VALUES (?, ?, ?, ?, ?)`);
    const produtos = [
        ['Telescópio Cósmico', 299.99, 'Astronomia', 15, 'Telescópio profissional para observação do universo'],
        ['Mapa Estelar', 49.99, 'Educação', 50, 'Mapa detalhado das constelações'],
        ['Meteorito Raro', 1299.99, 'Coleção', 3, 'Fragmento autêntico de meteorito espacial'],
        ['Planetário Portátil', 199.99, 'Tecnologia', 8, 'Projetor de estrelas e planetas'],
        ['Livro Galáxias Distantes', 29.99, 'Literatura', 25, 'Guia completo sobre galáxias conhecidas'],
        ['Kit Explorador Espacial', 79.99, 'Educação', 20, 'Kit educativo sobre exploração espacial']
    ];

    produtos.forEach(produto => {
        produtoStmt.run(produto);
    });
    produtoStmt.finalize();

    // Inserir dados de teste - Pedidos
    const pedidoStmt = db.prepare(`INSERT INTO pedidos (usuario_id, produto_id, quantidade, total) VALUES (?, ?, ?, ?)`);
    const pedidos = [
        [1, 1, 1, 299.99],  // Alice comprou Telescópio
        [2, 2, 2, 99.98],   // Bob comprou 2 Mapas Estelares
        [3, 3, 1, 1299.99], // Carol comprou Meteorito Raro
        [1, 5, 1, 29.99],   // Alice também comprou um livro
        [4, 4, 1, 199.99],  // Dave comprou Planetário
        [5, 6, 3, 239.97],  // Eva comprou 3 Kits Exploradores
        [2, 1, 1, 299.99],  // Bob também comprou Telescópio
        [3, 2, 1, 49.99]    // Carol comprou Mapa Estelar
    ];

    pedidos.forEach(pedido => {
        pedidoStmt.run(pedido);
    });
    pedidoStmt.finalize();
});

db.close((err) => {
    if (err) {
        console.error('❌ Erro ao fechar banco:', err.message);
        return;
    }
    console.log('🎉 Banco de dados criado com sucesso!');
    console.log(`📍 Localização: ${dbPath}`);
    console.log('\n📊 Dados criados:');
    console.log('  - 5 usuários');
    console.log('  - 6 produtos');
    console.log('  - 8 pedidos');
    console.log('\n🚀 Agora você pode testar as funcionalidades de banco de dados do Quasar!');
});