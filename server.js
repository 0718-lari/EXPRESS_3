const express = require('express');
const server = express();

server.listen(3000);
//routes
/*
home 
servicos
about
404
*/

server.get('/', (req, res) => {
    res.sendFile('./VIEWS/home.html', { root: __dirname });
});

server.get('/servicos', (req, res) => {
    res.sendFile('./VIEWS/servicos.html', { root: __dirname });
});

server.get('/sobre', (req, res) => {
    res.sendFile('./VIEWS/about.html', { root: __dirname });
});

server.get('/acerca_de', (req, res)=>{
    res.redirect('/sobre');
});

server.use((req, res) => {
    res.status(404).sendFile('./VIEWS/404.html', { root: __dirname });
});

