const request = require('supertest');
const app = require('./app'); // Ajuste de acordo com a exportação do app.js

describe('Testes de autenticação', () => {
    test('Registro de usuário', async () => {
        const response = await request(app)
            .post('/cadastro')
            .send({ username: 'testUser', password: 'password123' });
        expect(response.statusCode).toBe(302); // Redireciona após registro
    });

    test('Login de usuário', async () => {
        await request(app)
            .post('/cadastro')
            .send({ username: 'testUser', password: 'password123' });

        const response = await request(app)
            .post('/login')
            .send({ username: 'testUser', password: 'password123' });
        expect(response.statusCode).toBe(302); // Redireciona após login
    });
});