/** Servidor SENALingua — API REST */
import express from 'express';
import cors from 'cors';
import diagnosticRoutes from './routes/diagnostic.js';

const PORT = process.env.PORT || 3000;

// Orígenes del frontend autorizados a llamar la API (separados por coma)
const ALLOWED_ORIGINS = (process.env.CORS_ORIGIN || 'http://localhost:5500,http://127.0.0.1:5500')
  .split(',').map((o) => o.trim()).filter(Boolean);

const app = express();
app.disable('x-powered-by');
app.use(cors({ origin: ALLOWED_ORIGINS }));
app.use(express.json({ limit: '20kb' }));

// ── Salud del servicio ──
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

// ── API ──
app.use('/api/diagnostic', diagnosticRoutes);
app.use('/api', (_req, res) => res.status(404).json({ error: 'not_found' }));

// ── Errores no controlados ──
app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: 'bad_json' });
  console.error(err);
  res.status(500).json({ error: 'generic' });
});

app.listen(PORT, () => {
  console.log(`API SENALingua en http://localhost:${PORT}/api`);
  console.log(`Frontend permitido (CORS): ${ALLOWED_ORIGINS.join(', ')}`);
});
