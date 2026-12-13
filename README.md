# SENALingua

Selección de rol → (Aprendiz) Diagnóstico CEFR de 10 preguntas → botón "Go to dashboard"
                 → (Instructor) botón "Go to dashboard"


```
SENALingua/
├── backend/    API REST (Node + Express)      → http://localhost:3000/api
└── frontend/   Interfaz (JS puro, sin build)  → http://localhost:5500
```

## Cómo correrlo (dos terminales)

**Terminal 1 — backend**
```
cd backend
npm install
npm start
```

**Terminal 2 — frontend**
```
cd frontend
npm install
npm start
```
Abre http://localhost:5500 (también sirve Live Server de VS Code en el puerto 5500).

## Enlazar el dashboard (para el compañero)
Los dos botones "Go to dashboard" llaman a `goToDashboard(role, data)` en
`frontend/js/dashboard.js`. Hoy solo emiten el evento `senalingua:go-dashboard`; ahí se pone la redirección
(`role` = `'apprentice'` | `'instructor'`; para el aprendiz, `data.level` = `'A1'` | `'A2'` | `'B1'`).

## Backend (`backend/src`)
| Archivo | Qué hace |
|---|---|
| `index.js` | Express, CORS y rutas |
| `routes/diagnostic.js` | `GET /api/diagnostic/questions` · `POST /api/diagnostic/submit` |
| `services/scoring.js` | Calificación CEFR (solo servidor) |
| `data/questions.js` | Banco de 10 preguntas con respuesta correcta |

La respuesta correcta nunca llega al navegador: el cliente envía los índices elegidos y el servidor califica.

## Frontend (`frontend/js`)
`api.js` (fetch + async/await) · `config.js` (`API_URL`) · `dashboard.js` · `state.js` · `router.js` · `main.js` · `i18n/` · `views/`

## Configuración
- `frontend/js/config.js` → `API_URL` (dirección del backend).
- `backend/.env.example` → `PORT`, `CORS_ORIGIN` (dirección del frontend).
