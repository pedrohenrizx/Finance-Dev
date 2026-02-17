const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const router = express.Router();

const { validateInput, validate } = require('../middleware/validateInput');

router.post('/cadastro', validateInput, validate, async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create(username, hashedPassword);
    res.redirect('/login');
});

router.post('/login', validateInput, validate, async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findByUsername(username);
    if (user && await bcrypt.compare(password, user.password)) {
        req.session.userId = user.id;
        res.redirect('/dashboard');
    } else {
        res.status(400).send('Usuário ou senha inválidos.');
    }
});

module.exports = router;