const http = require('http');
const mongodb = require('mongodb');

let db;
const connectionStirng = 'mongodb+srv://Steve:ab77@plan.4w5henv.mongodb.net/';

mongodb.connect(
    connectionStirng,
    { useNewUrlParser: true, useUmifiedTopology: true },
    (err, client) => {
        if (err) {
            console.log('ERROR:', err);
        } else {
            console.log('MongoDB connected successfully');
            module.exports = client; // client ni export qilamiz, chunki app.js da chaqirib olamiz

            const app = require('./app');
            const server = http.createServer(app);
            let PORT = 3000;
            server.listen(PORT, function () {
                console.log(
                    `The server is running successfully on port: ${PORT}, http://localhost:${PORT}`,
                );
            });
        }
    },
);
