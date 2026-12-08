const express = require("express");
const app = express();
app.use(express.json());

let produtos = [
{id: 1, nome: "cabo usb", preco: 15 },
{id: 2, nome: "headset", preco: 130 },
{id: 3, nome: "carregador portatil", preco: 90 }, ];
const prompt = require("prompt-sync")();

app.get("/produtos", (req, res) => {
    produtos.sort((a, b) => a.preco - b.preco);
    res.status(200).json(produtos);
});

app.get("/produtos/id", (req, res) => {
    let id = number(req.params.id);
    let produto = produtos.find(p => p.id === id);

  if (produto) {
    res.status(200).json(produto);
  } else {
    res.status(404).json({ mensagem: "Produto não encontrado" });
  }
;

})
app.post("/produtos", (req, res) => {
    let novoId = produtos.length > 0
      ? Math.max(...produtos.map(p => p.id)) + 1
      : 1;
  
    let novoProduto = {
      id: novoId,
      nome: req.body.nome,
      preco: Number(req.body.preco),
      promocao: Number(req.body.preco) < 100
    };
  
    produtos.push(novoProduto);
  
    res.status(201).json(novoProduto);
  
})
app.delete("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
  
    let posicao = produtos.findIndex(p => p.id === id);
  
    if (posicao !== -1) {
      let removido = produtos.splice(posicao, 1);
      res.status(200).json(removido[0]);
    } else {
      res.status(404).json({ mensagem: "Produto não encontrado" });
    }
  });
  app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");

  })
  