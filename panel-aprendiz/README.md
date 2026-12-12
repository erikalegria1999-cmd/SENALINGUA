# Panel del aprendiz - SENALingua

Solo el panel del aprendiz: lecciones, progreso y unirse a un aula. Sin login, registro ni panel del instructor.
Al abrir la página, la aplicación inicia sesión sola con el aprendiz de prueba.

## Estructura

```
panel-aprendiz-senalingua-limpio/
├── mysql/                    Script de la base de datos y datos de prueba
├── panel-aprendiz-backend/   API con Node.js, Express, Sequelize, MySQL y JWT
└── panel-aprendiz-frontend/  Interfaz con React y React Router DOM
```

## Cómo ejecutar

Antes de iniciar, cierre cualquier otro backend que esté usando el puerto 3000.

1. Ejecute `mysql/panel_aprendiz.sql` en MySQL. Crea la base `panel_aprendiz_limpio`.
2. En `panel-aprendiz-backend` revise el archivo `.env` (contraseña de MySQL) y ejecute `npm run dev`.
3. En `panel-aprendiz-frontend` ejecute `npm run dev` y abra `http://localhost:5173`.

## Rutas de la API

| Método | Ruta | Descripción |
| --- | --- | --- |
| POST | `/api/login` | Devuelve el token JWT |
| POST | `/api/aulas/unirse` | El aprendiz se une con el código del aula |
| GET | `/api/progreso` | Progreso del aprendiz en sesión |
| POST | `/api/progreso` | Guarda el resultado de una lección |

## Datos de prueba

- Aprendiz: `aprendiz@senalingua.test`, contraseña `aprendiz123`, nivel A1. Es el que usa el panel al abrirse.
- Código de aula para probar: `ADSO331`.