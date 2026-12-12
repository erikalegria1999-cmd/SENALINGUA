# Portada de SENALingua

Portada (landing) de SENALingua con la misma forma de trabajo del panel del aprendiz:
MySQL + Express y Sequelize en el backend, React y Vite en el frontend.

## Estructura

```
portada-senalingua/
├── mysql/
│   └── portada_senalingua.sql   → crea la base de datos y su contenido
├── portada-backend/             → API con Express (puerto 3001)
└── portada-frontend/            → interfaz con React y Vite
```

## 1. Crear la base de datos

Desde PowerShell, dentro de la carpeta `portada-senalingua`:

```powershell
Get-Content -Encoding UTF8 mysql\portada_senalingua.sql | & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p --default-character-set=utf8mb4
```

El script borra solo la base `portada_senalingua` (si existe) y la vuelve a crear con sus tablas y datos.

## 2. Backend

```powershell
cd portada-backend
npm install
npm run dev
```

Si la carpeta no tiene el archivo `.env`, cree uno copiando `.env.example` y escriba en `DB_PASSWORD` la clave de su MySQL.
Si todo está bien, la consola muestra `Base de datos conectada` y `Servidor inicializado 3001`.

Rutas de la API (todas de lectura):

| Ruta | Contenido |
|------|-----------|
| `GET /api/capacidades` | Tarjetas de «Core Product Capabilities» (tabla `capacidades`) |
| `GET /api/pasos` | Pasos de «Learning Journey» (tabla `pasos_ruta`) |
| `GET /api/terminos` | Términos de la cinta de código (tabla `terminos_tecnicos`) |

## 3. Frontend

En otra terminal de VS Code:

```powershell
cd portada-frontend
npm install
npm run dev
```

Abra la dirección que muestra Vite (normalmente `http://localhost:5173`; si el panel ya usa ese puerto, será `http://localhost:5174`).

## Notas

- Los botones **Create Account** y **Sign In** llevan al panel del aprendiz en `http://localhost:5173`, porque el panel todavía no tiene pantalla de registro.
- El encabezado, el bloque de código y la sección «Built for the Software Development Ecosystem» están escritos directamente en los componentes de React. Las tarjetas, los pasos y los términos se leen de la base de datos.
