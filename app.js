//Buat web server
//cara cek di website : localhost:3000 (3000 menunjukkan value dari port)

/*const http = require('http');
const port = 3000;
const server = http.createServer((req,res) => {
    res.writeHead(200, {
        'content-type' : 'text/html',
    });
res.write('Hello World');
res.end();
});
server.listen(port,() => {
    console.log(`Listening is Listening on port ${port}..`);
}); */

const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    //res.send('Hello World')
    //res.json({
    //  nama: 'Ade',
    //email: 'aa@gmail.com',
    //nohp : '0132392'
    //})
    res.sendFile('./index.htmL', {root: __dirname});
});
app.get('/about', (req, res) => {
    res.sendFile('./about.htmL', {root: __dirname});
    //res.send('Halaman About')
});
app.get('/contact', (req, res) => {
    res.sendFile('./contact.htmL', {root:__dirname});
    //res.send('Halaman contact')
});
app.get('/product/:id', (req, res) => {
    res.send(`product ID : ${req.params.id} <br> Category ID : ${req.params.idCat}`);
});
app.use('/', (req, res) => {
    res.status(404);
    res.send('<h1>Test</h1>');
});
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
})