console.log('Web serverni boshlash');
const { log } = require('console');
const express = require('express');
const app = express(); // documentation da instance yasash kerak, bunga app deb nom berdik
const fs = require('fs');

// MongoDB chaqirish
const db = require('./server').db(); // server.js ni chaqirib olamiz, chunki u yerda MongoDB bilan bog'lanish amalga oshirilgan
const mongodb = require('mongodb');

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
    const new_reja = req.body.reja;

    db.collection('plans').insertOne({ reja: new_reja }, (err, data) => {
        log('data.ops[0]:', data.ops[0]);
        res.json(data.ops[0]); // data.ops[0] - bu yangi qo'shilgan ma'lumotni qaytaradi
    });
});

app.post('/delete-item', (req, res) => {
    const id = req.body.id;
    console.log(id);
    db.collection('plans').deleteOne({ _id: new mongodb.ObjectId(id) }, (err, data) => {
        res.json({ success: true });
    });
});

app.post('/edit-item', (req, res) => {
    const data = req.body;
    log('data:', data);
    db.collection('plans').findOneAndUpdate(
        { _id: new mongodb.ObjectId(data.id) },
        { $set: { reja: data.new_input } },
        (err, data) => {
            res.json({ state: 'success' });
        },
    );
});

app.post('/delete-all', (req, res) => {
    if (req.body.delete_all) {
        db.collection('plans').deleteMany({}, function () {
            res.json({ state: "hamma rejalar o'chirildi" });
        });
    }
});

app.get('/', function (req, res) {
    console.log('user entered /');

    db.collection('plans')
        .find()
        .toArray((err, data) => {
            if (err) {
                console.log('ERROR:', err);
                res.end('Something went wrong');
            } else {
                res.render('reja', { items: data });
            }
        });
});

app.get('/author', (req, res) => {
    res.render('author', { user: user });
});

module.exports = app;

// DATA => NoSQL => Database => Collection => Document => Dataset
// DATA => SQL => Table => Row => Document => Dataset
