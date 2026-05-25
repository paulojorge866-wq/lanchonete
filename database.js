const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./lanchonete.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      preco REAL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS pedidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      item TEXT,
      status TEXT
    )
  `);
});

module.exports = db;