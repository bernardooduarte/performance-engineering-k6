const express = require('express');
const app = express();
const port = 3000;

app.get('/api/fast', (req, res) => {
    res.json({ message: 'Eu sou muito rápido!' });
});

app.get('/api/variable', (req, res) => {
    const delay = Math.floor(Math.random() * 500) + 100;
    setTimeout(() => {
        res.json({ message: 'Eu sou imprevisível', delay });
    }, delay);
});

const server = app.listen(port, () => {
    console.log(`API rodando em http://localhost:${port}`);
});

process.on('SIGTERM', () => {
    server.close(() => {
        console.log('Servidor encerrado');
    });
});