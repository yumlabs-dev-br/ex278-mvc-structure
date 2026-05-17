const express = require('express');
const app = express();
app.use(express.json());

// BUG: todo o código em um único arquivo (simula server.js com 500+ linhas)
// Usuários, produtos e pedidos misturados sem separação de camadas

const usuarios = [{ id: 1, nome: 'Ana', email: 'ana@ex.com', role: 'student' }];
const produtos = [{ id: 1, nome: 'Curso JS', preco: 99, estoque: 50 }];
const pedidos = [{ id: 1, usuarioId: 1, produtoId: 1, status: 'pendente' }];

app.get('/usuarios', (req, res) => res.json(usuarios));
app.get('/usuarios/:id', (req, res) => {
  const u = usuarios.find(u => u.id === +req.params.id);
  if (!u) return res.status(404).json({ erro: 'Não encontrado' });
  res.json(u);
});
app.post('/usuarios', (req, res) => {
  const u = { id: Date.now(), ...req.body };
  usuarios.push(u);
  res.status(201).json(u);
});

app.get('/produtos', (req, res) => res.json(produtos));
app.post('/produtos', (req, res) => {
  const p = { id: Date.now(), ...req.body };
  produtos.push(p);
  res.status(201).json(p);
});

app.get('/pedidos', (req, res) => res.json(pedidos));
app.post('/pedidos', (req, res) => {
  const produto = produtos.find(p => p.id === req.body.produtoId);
  if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });
  if (produto.estoque < 1) return res.status(400).json({ erro: 'Sem estoque' });
  produto.estoque--;
  const pedido = { id: Date.now(), ...req.body, status: 'pendente' };
  pedidos.push(pedido);
  res.status(201).json(pedido);
});

app.listen(3000);
