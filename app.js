const express = require("express"); 
const app = express();

app.get("/", (req,res)=>{
    res.sendFile(__dirname + "/index.html")
})

app.get("/sobre", (req,res)=>{
    res.send("Minha página sobre")
})

app.get("/blog", (req,res)=>{
    res.send("Bem-vindo(a) ao meu blog")
})

app.get("/ola/:nome/:cargo/:cor", (req,res)=>{
    res.send("<h1>Olá " + (req.params.nome) + "</h1>" + "<h2> Seu cargo é: " + (req.params.cargo) + "</h3>" +"<h2>Sua cor favorita é: " + (req.params.cor) + "</h3>")
})

app.listen(8081,()=>{
    console.log("Servidor rodando na url https://localhost:8081")
});



