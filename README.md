# Práctica Final DevOps: CI/CD con GitHub Actions, Docker Hub y Render

**Estudiante:** Sebastián Peguero  
**Matrícula:** 2025-1172  
**Materia:** Electiva II (DevOps)  
**Institución:** Instituto Tecnológico de Las Américas (ITLA)  

---

## 🔗 Enlaces de Entrega

* **Repositorio Público (GitHub):** [https://github.com/SebasPeguero/practica-final-devops](https://github.com/SebasPeguero/practica-final-devops)
* **Aplicación en Producción (Render):** [https://practica-final-devops-etmp.onrender.com](https://practica-final-devops-etmp.onrender.com)
* **Imagen en Docker Hub:** [https://hub.docker.com/r/sebaspeguero/practica-final-devops](https://hub.docker.com/r/sebaspeguero/practica-final-devops)

---

## 🎯 Descripción del Proyecto
Esta práctica final integra el ciclo completo de **DevOps (CI/CD)** sobre una aplicación web **"Hola Mundo"** desarrollada en **Node.js + Express**, con pruebas unitarias en **Jest + Supertest**, empaquetada con **Docker** y automatizada con **GitHub Actions**.

### Flujo Automatizado (Pipeline CI/CD)
Cada `push` a la rama `main` dispara automáticamente el workflow [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml):

```mermaid
flowchart LR
    A[Push a main] --> B[1. Instalar dependencias<br/>npm ci]
    B --> C[2. Pruebas unitarias<br/>Jest + Supertest]
    C --> D[3. Build & Push<br/>Docker Hub]
    D --> E[4. Deploy automático<br/>Render API]
```

Si cualquier prueba unitaria falla, el pipeline se detiene automáticamente y no publica la imagen ni despliega en producción.

---

## 📁 Estructura del Proyecto
```text
practica-final-devops/
├── .github/
│   └── workflows/
│       └── ci-cd.yml      # Pipeline de GitHub Actions (CI/CD completo)
├── src/
│   ├── app.js             # Aplicación Express (rutas /, /api/saludo, /health)
│   └── server.js          # Arranque del servidor HTTP
├── tests/
│   └── app.test.js        # Pruebas unitarias con Jest y Supertest
├── Dockerfile             # Imagen de producción basada en node:20-alpine
├── .dockerignore          # Exclusiones del contexto Docker
├── .gitignore             # Exclusiones de Git
├── package.json           # Dependencias y scripts (start, test)
└── README.md              # Documentación del proyecto
```

---

## 🧪 Pruebas Unitarias
La suite `tests/app.test.js` valida 4 escenarios clave:
1. `GET /` responde `200 OK` con la página HTML "Hola Mundo" y los datos del estudiante.
2. `GET /api/saludo` responde `200 OK` en formato JSON con el saludo y metadatos.
3. `GET /health` responde `200 OK` confirmando estado `healthy`.
4. Rutas inexistentes responden `404 Not Found`.

Para ejecutarlas localmente:
```bash
npm ci
npm test
```

---

## 🐳 Ejecución Local con Docker
```bash
docker build -t sebaspeguero/practica-final-devops:latest .
docker run -d -p 3000:3000 --name practica-final sebaspeguero/practica-final-devops:latest
```
Luego abre en tu navegador: `http://localhost:3000`

---

## 🔐 Secrets Configurados en GitHub Actions
* `DOCKERHUB_USERNAME`: Usuario de Docker Hub (`sebaspeguero`).
* `DOCKERHUB_TOKEN`: Personal Access Token de Docker Hub.
* `RENDER_API_KEY`: API Key de Render.com para despliegues automáticos.
* `RENDER_SERVICE_ID`: ID del servicio web en Render (`srv-dcbln740916s73dqbf0g`).
