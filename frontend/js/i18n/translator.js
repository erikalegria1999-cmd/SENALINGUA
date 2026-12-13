/** Traductor — t() y sincronización del DOM con data-i18n. */
import { state } from '../state.js';
import { translations } from './languages.js';

export function t(key, params = {}) {
  let text = translations[state.lang]?.[key] ?? translations['en-GB']?.[key] ?? key;
  Object.entries(params).forEach(([param, value]) => {
    text = text.replace(new RegExp(`\\{${param}\\}`, 'g'), String(value));
  });
  return text;
}

export function translatePageDOM(root = document) {
  root.querySelectorAll('[data-i18n]:not([data-i18n-skip])').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;

    let params = {};
    const paramsAttr = el.getAttribute('data-i18n-params');
    if (paramsAttr) {
      try { params = JSON.parse(paramsAttr); } catch { /* parámetros mal formados */ }
    }
    el.textContent = t(key, params);
  });
}

/** Código de error de la API → mensaje traducido. */
export function errorMessage(code) {
  const keys = {
    already_registered: 'auth.error.already',
    not_registered: 'auth.error.not.registered',
    wrong_password: 'auth.error.wrong_password',
    password: 'auth.error.password',
    password_too_short: 'auth.error.password_short',
    invalid_email: 'auth.error.invalid_email',
    rate_limited: 'auth.error.rate_limited',
    network: 'net.error'
  };
  return t(keys[code] ?? 'auth.error.generic');
}
