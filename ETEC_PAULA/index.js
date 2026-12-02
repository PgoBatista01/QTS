const express = require("express");
const app = express();

app.use(express.json());

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.get("/", function (req, res) {
    res.render('index');
});

app.get("/videos", function (req, res) {
    var video = [
        {titulo: "Mundo Fictício", tempo: "3:32:33"},
        {titulo: "A Revolta do Computador", tempo: "4:00:00"},
        {titulo: "O Mundo Perdido", tempo: "2:83:00"},
        {titulo: "A Vida de Staless", tempo: "3:76:08"}
    ];

    res.status(200).render('videos', {
        video: video
    });
});

app.get("/perfil", function (req, res) {
    res.render('perfil', {
        nome: "Paula",
        idade: 17,
        curso: "Desenvolvimento de Sistemas"
    });
});

app.get("/teste", function (req, res) {
    res.status(200).json({
        mensagem: "Teste de integração realizado com sucesso!"
    });
});

module.exports = app;

app.listen(8080, function (erro) {
    if (erro) {
        console.log("Ocorreu um erro!");
    }
    else {
        console.log("Servidor iniciado com sucesso!");
    }
});