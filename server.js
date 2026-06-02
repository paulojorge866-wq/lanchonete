const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const server = http.createServer(app);
const io = new Server(server);

app.post('/pedido', (req, res) => {
  const { item } = req.body;

  db.run(
    "INSERT INTO pedidos (item, status) VALUES (?, ?)",
    [item, "pendente"],
    function (err) {
      if (err) return res.status(500).send(err);

      const pedido = { id: this.lastID, item };
      io.emit("novoPedido", pedido);
      res.send(pedido);
    }
  );
});
app.put('/pedido/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.run(
    "UPDATE pedidos SET status = ? WHERE id = ?",
    [status, id],
    function (err) {

      if (err) {
        return res.status(500).send(err);
      }

      io.emit("statusAtualizado", {
        id,
        status
      });

      res.send({
        mensagem: "Status atualizado"
      });
    }
  );
});
app.get('/produtos', (req, res) => {
  db.all("SELECT * FROM produtos", [], (err, rows) => {
    res.send(rows);
  });
});

app.get('/pedidos', (req, res) => {

  db.all(
    `SELECT * FROM pedidos
     WHERE status = 'pendente'
     ORDER BY id DESC`,
    [],
    (err, rows) => {

      if (err) {
        return res.status(500).send(err);
      }

      res.json(rows);

    }
  );

});

server.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
