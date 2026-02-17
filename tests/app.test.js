const request = require('supertest');
const app = require('../app');
const { app: expressApp } = app;

describe('Testes de API', () => {
    test('Cadastro de Usuário', async () => {
        const response = await request(expressApp)
            .post('/auth/cadastro')
            .send({ username: 'testuser', password: 'testpassword' });
        expect(response.statusCode).toBe(302);
    });

    test('Login de Usuário', async () => {
        await request(expressApp)
            .post('/auth/cadastro')
            .send({ username: 'testuser', password: 'testpassword' });

        const response = await request(expressApp)
            .post('/auth/login')
            .send({ username: 'testuser', password: 'testpassword' });
        expect(response.statusCode).toBe(302);
    });
});