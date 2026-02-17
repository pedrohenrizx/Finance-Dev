const { body, validationResult } = require('express-validator');

const validateInput = [
    body('username').isLength({ min: 5 }).withMessage('Username deve ter pelo menos 5 caracteres.'),
    body('password').isLength({ min: 6 }).withMessage('Password deve ter pelo menos 6 caracteres.'),
];

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

module.exports = {
    validateInput,
    validate,
};