const request = require('supertest');
const app = require('../src/app');

describe('Pruebas unitarias — Practica Final DevOps CI/CD', () => {
  test('GET / debe responder 200 OK con la pagina Hola Mundo y datos del estudiante', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toMatch(/html/);
    expect(res.text).toContain('Hola Mundo');
    expect(res.text).toContain('Sebastián Peguero');
    expect(res.text).toContain('2025-1172');
  });

  test('GET /api/saludo debe responder 200 OK con el mensaje Hola Mundo en JSON', async () => {
    const res = await request(app).get('/api/saludo');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      mensaje: 'Hola Mundo',
      proyecto: 'Practica Final DevOps CI/CD',
      estudiante: 'Sebastián Peguero',
      matricula: '2025-1172',
      institucion: 'ITLA',
    });
  });

  test('GET /health debe responder 200 OK indicando servicio saludable', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('healthy');
    expect(res.body.service).toBe('practica-final-devops');
    expect(typeof res.body.timestamp).toBe('string');
  });

  test('Una ruta inexistente debe responder 404 Not Found', async () => {
    const res = await request(app).get('/ruta-que-no-existe');
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Ruta no encontrada');
  });
});
