const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hola Mundo — Práctica Final DevOps CI/CD</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --canvas: #f8fafc;
      --surface: #ffffff;
      --ink: #0f172a;
      --ink-secondary: #475569;
      --cobalt: #1d4ed8;
      --cobalt-soft: #eff6ff;
      --emerald: #047857;
      --emerald-soft: #ecfdf5;
      --rule: #e2e8f0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      background-color: var(--canvas);
      color: var(--ink);
      font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      line-height: 1.6;
      padding: 48px 20px;
    }

    .container {
      max-width: 820px;
      margin: 0 auto;
    }

    header {
      border-bottom: 1px solid var(--rule);
      padding-bottom: 28px;
      margin-bottom: 32px;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--emerald-soft);
      color: var(--emerald);
      font-size: 0.875rem;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 6px;
      margin-bottom: 18px;
    }

    .status-pill::before {
      content: "";
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--emerald);
    }

    h1 {
      font-size: clamp(2.25rem, 5vw, 3.25rem);
      font-weight: 700;
      letter-spacing: -0.03em;
      line-height: 1.1;
      margin-bottom: 14px;
    }

    .lead {
      font-size: 1.125rem;
      color: var(--ink-secondary);
      max-width: 62ch;
    }

    .grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 24px;
      margin-bottom: 32px;
    }

    @media (max-width: 720px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }

    .panel {
      background: var(--surface);
      border: 1px solid var(--rule);
      border-radius: 10px;
      padding: 24px;
    }

    h2 {
      font-size: 1.05rem;
      font-weight: 600;
      margin-bottom: 16px;
      color: var(--ink);
    }

    .pipeline {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .pipeline li {
      display: flex;
      align-items: baseline;
      gap: 12px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--rule);
    }

    .pipeline li:last-child {
      padding-bottom: 0;
      border-bottom: none;
    }

    .step-num {
      font-family: "JetBrains Mono", monospace;
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--cobalt);
      background: var(--cobalt-soft);
      padding: 2px 8px;
      border-radius: 4px;
      flex-shrink: 0;
    }

    .step-title {
      font-weight: 600;
      font-size: 0.95rem;
    }

    .step-desc {
      display: block;
      font-size: 0.875rem;
      color: var(--ink-secondary);
    }

    .meta-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .meta-item dt {
      font-size: 0.85rem;
      color: var(--ink-secondary);
    }

    .meta-item dd {
      font-size: 0.975rem;
      font-weight: 600;
      color: var(--ink);
    }

    .verifier {
      background: var(--surface);
      border: 1px solid var(--rule);
      border-radius: 10px;
      padding: 24px;
    }

    .verifier-header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 14px;
    }

    .actions {
      display: flex;
      gap: 10px;
    }

    button {
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 600;
      padding: 8px 14px;
      border-radius: 6px;
      border: 1px solid var(--rule);
      background: var(--surface);
      color: var(--ink);
      cursor: pointer;
    }

    button.primary {
      background: var(--cobalt);
      border-color: var(--cobalt);
      color: #ffffff;
    }

    button:focus-visible {
      outline: 2px solid var(--cobalt);
      outline-offset: 2px;
    }

    pre {
      font-family: "JetBrains Mono", monospace;
      font-size: 0.85rem;
      background: #0f172a;
      color: #e2e8f0;
      padding: 16px;
      border-radius: 8px;
      overflow-x: auto;
      line-height: 1.5;
    }

    footer {
      margin-top: 28px;
      font-size: 0.85rem;
      color: var(--ink-secondary);
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
  </style>
</head>
<body>
  <main class="container">
    <header>
      <div class="status-pill">Producción activa en Render</div>
      <h1>Hola Mundo</h1>
      <p class="lead">Aplicación web desplegada mediante un flujo completo de Integración Continua y Entrega Continua (CI/CD) con GitHub Actions, pruebas unitarias automatizadas y contenedores Docker.</p>
    </header>

    <section class="grid">
      <div class="panel">
        <h2>Etapas del pipeline CI/CD</h2>
        <ol class="pipeline">
          <li>
            <span class="step-num">01</span>
            <div>
              <span class="step-title">Instalación de dependencias</span>
              <span class="step-desc">Restauración reproducible con npm ci en GitHub Actions.</span>
            </div>
          </li>
          <li>
            <span class="step-num">02</span>
            <div>
              <span class="step-title">Pruebas unitarias</span>
              <span class="step-desc">Validación de rutas y respuestas con Jest y Supertest.</span>
            </div>
          </li>
          <li>
            <span class="step-num">03</span>
            <div>
              <span class="step-title">Publicación en Docker Hub</span>
              <span class="step-desc">Construcción de imagen Alpine y push automático.</span>
            </div>
          </li>
          <li>
            <span class="step-num">04</span>
            <div>
              <span class="step-title">Despliegue en producción</span>
              <span class="step-desc">Actualización automática del servicio en Render.com.</span>
            </div>
          </li>
        </ol>
      </div>

      <div class="panel">
        <h2>Datos de la entrega</h2>
        <dl class="meta-list">
          <div class="meta-item">
            <dt>Estudiante</dt>
            <dd>Sebastián Peguero</dd>
          </div>
          <div class="meta-item">
            <dt>Matrícula</dt>
            <dd>2025-1172</dd>
          </div>
          <div class="meta-item">
            <dt>Asignatura</dt>
            <dd>Electiva II (DevOps)</dd>
          </div>
          <div class="meta-item">
            <dt>Institución</dt>
            <dd>ITLA</dd>
          </div>
          <div class="meta-item">
            <dt>Imagen Docker</dt>
            <dd>sebaspeguero/practica-final-devops</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="verifier">
      <div class="verifier-header">
        <h2>Verificación en vivo de endpoints</h2>
        <div class="actions">
          <button class="primary" type="button" onclick="checkEndpoint('/api/saludo')">Probar /api/saludo</button>
          <button type="button" onclick="checkEndpoint('/health')">Probar /health</button>
        </div>
      </div>
      <pre id="output">Haz clic en un botón para consultar el servidor en tiempo real.</pre>
    </section>

    <footer>
      <span>Práctica Final DevOps CI/CD</span>
      <span>Node.js + Express + Jest + Docker</span>
    </footer>
  </main>

  <script>
    async function checkEndpoint(path) {
      const out = document.getElementById('output');
      out.textContent = 'Consultando ' + path + '...';
      try {
        const res = await fetch(path);
        const data = await res.json();
        out.textContent = 'GET ' + path + ' (' + res.status + ' OK)\\n' + JSON.stringify(data, null, 2);
      } catch (err) {
        out.textContent = 'Error consultando ' + path + ': ' + err.message;
      }
    }
  </script>
</body>
</html>`);
});

app.get('/api/saludo', (req, res) => {
  res.status(200).json({
    mensaje: 'Hola Mundo',
    proyecto: 'Practica Final DevOps CI/CD',
    estudiante: 'Sebastián Peguero',
    matricula: '2025-1172',
    institucion: 'ITLA',
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'practica-final-devops',
    timestamp: new Date().toISOString(),
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    path: req.originalUrl,
  });
});

module.exports = app;
