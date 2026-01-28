const express = require("express");
const app = express();

const porta = 3000;

const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "kinan144root",
});

const DB_NOME = "postagens";

connection.query("CREATE DATABASE IF NOT EXISTS postagens;", function(err, res, fields) {
    console.log("[INFO]: verificando se `postagens` existe");
});

connection.query("SHOW DATABASES;", function(err, results, fields) {
    console.log(results);
});

// envia informacoes gerais sobre o forum
app.get('/', (req, res) => {
    res.send({ msg: "em manutencao"});
});

// envia os ultimos 10 posts de um topico
app.get('/posts', (req, res) => {
    res.send({msg: "sem posts"});
});

// abre servidor para aguardar solicitacoes do cliente
app.listen(porta, () => {
    console.log(`Servidor aberto na porta ${porta}...`);
});
