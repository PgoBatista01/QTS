const express = require("express");
const app = express();

app.use(express.json());


app.set('view engine', 'ejs') // Definindo o EJS para renderizar páginas


// Define a pasta "public" para uso de arquivos estáticos
app.use(express.static('public'))

// Criando a primeira rota do site (ROTA PRINCIPAL)
app.get("/", function (req, res) {
    res.render('index') // Será renderizada a página 'views\index.ejs'
})


// ROTA PRODUTOS
app.get("/produtos/:produto", function (req, res) { 
    produto = req.params.produto
    res.render('produtos', {
    // Enviando variáveis para página HTML
        produto : produto
    })
})

// ROTA PEDIDOS
app.get("/pedidos", function (req, res) {
    // Array de objetos com os pedidos
    var produtos = [ 
        {nome: "Celular", preco: 3000},
        {nome: "Computador", preco: 4000},
        {nome: "Tablet", preco: 2000},
        {nome: "Notebook", preco: 3800},
    ] 
   
    res.render('pedidos', {
    // Enviando o array de objetos para página HTML
        produtos : produtos
    })   
    //devolve o status para o tese de intergração
       res.status(200).json(pedidos);
})

//deve exportar o módulo para fazer o teste de integração

module.exports = app;


app.listen(8080,function(erro){
  if(erro){
    console.log("Ocorreu um erro !")
  }
  else{
    console.log("Servidor iniciado com sucesso!")
  }

})