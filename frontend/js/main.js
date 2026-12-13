/** Punto de entrada — la app abre directamente en la selección de rol. */
import { initRouter } from './router.js';
import { state, setLang } from './state.js';
import { translatePageDOM } from './i18n/translator.js';

const langLabel = (lang) =>
  lang === 'en-GB'
    ? '🇬🇧 <span class="lang-text">English (UK)</span>'
    : '🇨🇴 <span class="lang-text">Español (Col)</span>';

const syncDocumentLanguage = (lang) => {
  document.documentElement.lang = lang === 'es-CO' ? 'es' : 'en';
};

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('app-root');
  if (!root) return;

  const { navigateTo } = initRouter(root);

  syncDocumentLanguage(state.lang);

  // ── Selector de idioma ──
  const langBtn = document.getElementById('btn-lang-toggle');
  if (langBtn) {
    langBtn.innerHTML = langLabel(state.lang);
    langBtn.addEventListener('click', () => {
      setLang(state.lang === 'en-GB' ? 'es-CO' : 'en-GB');
      langBtn.innerHTML = langLabel(state.lang);
      syncDocumentLanguage(state.lang);
      translatePageDOM();
      navigateTo(state.historyStack[state.historyStack.length - 1], true);
    });
  }

  // ── Primera pantalla: selección de rol ──
  translatePageDOM();
  navigateTo('role-selection');
});
