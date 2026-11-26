import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

let produtos = [
    { id: 1, nome: 'Teclado Mecânico', preco: 250.0 },
    { id: 2, nome: 'Mouse Gamer', preco: 120.5 },
];

let proximoId = 3;

app.get('/', (req, res) => {
    res.status(200).json({ mensagem: 'API REST SENAI operando com sucesso!' });
});

app.get('/produtos', (req, res) => {
  return res.status(200).json(produtos);
});

app.get('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find((item) => item.id === id);

  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado.' });
  }

  return res.status(200).json(produto);
});

app.post('/produtos', (req, res) => {
  const { nome, preco } = req.body;


  if (!nome || preco === undefined) {
    return res.status(400).json({
      erro: 'Os campos "nome" e "preco" são obrigatórios.'
    });
  }

  const novoProduto = {
    id: proximoId++,
    nome,
    preco: Number(preco)
  };

  produtos.push(novoProduto);

  return res.status(201).json(novoProduto);
});

app.put('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const { nome, preco } = req.body;

  const index = produtos.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Produto não encontrado.' });
  }

  if (!nome || preco === undefined) {
    return res.status(400).json({
      erro: 'Os campos "nome" e "preco" são obrigatórios para atualização.'
    });
  }

  produtos[index] = {
    id,
    nome,
    preco: Number(preco)
  };

  return res.status(200).json(produtos[index]);
});

app.delete('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = produtos.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Produto não encontrado.' });
  }

  produtos.splice(index, 1);

  return res.status(200).json({ mensagem: 'Produto removido com sucesso.' });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
