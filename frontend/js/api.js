/** Cliente de la API — fetch + async/await. Único punto de contacto con el backend. */
import { API_URL } from './config.js';

// ── Error tipado: `code` coincide con los códigos que devuelve el servidor ──
export class ApiError extends Error {
  constructor(code, status) {
    super(code);
    this.code = code;
    this.status = status;
  }
}

async function request(path, { method = 'GET', body } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new ApiError('network', 0); // sin conexión / servidor caído
  }

  let data = null;
  try { data = await res.json(); } catch { /* respuesta sin cuerpo JSON */ }

  if (!res.ok) throw new ApiError(data?.error || 'generic', res.status);
  return data;
}

// ── Endpoints ──
export const api = {
  async getQuestions() {
    return (await request('/diagnostic/questions')).questions;
  },
  async submitDiagnostic(answers) {
    return (await request('/diagnostic/submit', { method: 'POST', body: { answers } })).result;
  }
};
