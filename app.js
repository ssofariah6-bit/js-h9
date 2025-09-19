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
const expressLayouts = require('express-ejs-layouts');
const app = express();
const port = 3000;

//guna ejs
app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'layouts/main-layout');
app.get('/', (req, res) => {
// res.sendFile('./index.html', {root: __dirname});
    const mahasiswa = [
        {nama : 'Ade',
            email : 'ade@gmail.com',
        },
        {nama : 'Asep',
            email : 'asep@gmail.com',
        },
        {nama : 'Agus',
            email : 'agus@gmail.com',
        },
    ];

    res.render('index', {
        nama : 'Sofa',
        title : 'Halaman Home',
        mahasiswa : mahasiswa,
    });
});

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
    //res.sendFile('./about.htmL', {root: __dirname});
    //res.send('Halaman About')
    res.render('about', {title : 'Halaman About'});
});
app.get('/contact', (req, res) => {
    //res.sendFile('./contact.htmL', {root:__dirname});
    //res.send('Halaman contact')
    res.render('contact', {title: 'Halaman Kontak'});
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