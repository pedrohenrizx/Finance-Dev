const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const session = require('express-session');
const bodyParser = require('body-parser');

const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const app = express();

const session = require('express-session');
const logger = require('./logger');

const app = express();

app.use((req, res, next) => {
    logger.info(`Request: ${req.method} ${req.url}`);
    next();
});
const db = new sqlite3.Database(':memory:');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({ secret: 'mySecret', resave: false, saveUninitialized: true }));
app.use(express.static('public'));

// Rota para cadastro
app.post('/cadastro', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
db.run('INSERT INTO users (username, password) VALUES (?, ?)', [username, hashedPassword], function(err) {
        if (err) {
            return res.status(400).send('Erro ao cadastrar usuário.');
        }
        res.redirect('/login');
    });
});

// Rota para login
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    db.get('SELECT * FROM users WHERE username = ? AND password = ?', [username, password], (err, row) => {
        if (row && await bcrypt.compare(password, hashedPassword)) {
            req.session.userId = row.id;
            res.redirect('/dashboard');
        } else {
            res.status(400).send('Usuário ou senha inválidos.');
        }
    });
});

app.use('/auth', authRoutes); // Rotas de autenticação

// Iniciar o servidor
logger.info('Servidor iniciado na porta 3000');

app.get('/dashboard', (req, res) => {
    if (!req.session.userId) {
        return res.redirect('/login');
    }
    res.send('Bem-vindo ao seu Dashboard!'); // Renderize sua view aqui
});
app.listen(3000, () => {
    console.log('Servidor iniciado na porta 3000');
});