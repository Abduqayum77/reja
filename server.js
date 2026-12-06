console.log('Web serverni boshlash');
const { log } = require('console');
const express = require('express');
const app = express(); // documentation da instance yasash kerak, bunga app deb nom berdik
const http = require('http');
const fs = require('fs');

let user;
fs.readFile('database/user.json', 'utf8', (err, data) => {
    if (err) {
        console.log('ERROR:', err);
    } else {
        user = JSON.parse(data);
    }
});

// 1: Kirish code
app.use(express.static('public')); //
app.use(express.json()); // kirib kelayotgan "json" formatni "object" formatga o'girib beradi
app.use(express.urlencoded({ extended: true })); // form'dan kelgan ma'lumotlarni qabul qilish uchun ishlatiladi. agar yozilmasa neglect qiladi

// 2: Session

// 3: Views code: klient ko'ra olishi uchun "view" ni yasash kerak. buning uchun bizga "ejs" kerak boladi
app.set('views', 'views');
app.set('view engine', 'ejs');

// 4: Routing code
app.post('/create-item', (req, res) => {
    console.log(req.body);
    res.json({ test: 'success' });
});

app.get('/author', (req, res) => {
    res.render('author', { user: user });
});

app.get('/', function (req, res) {
    res.render('reja');
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
    console.log(`The server is running successfully on port: ${PORT}, http://localhost:${PORT}`);
});
