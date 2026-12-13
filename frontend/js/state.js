/** Estado de la aplicación en memoria (solo el idioma se guarda en localStorage). */

const LANG_KEY = 'senalingua_lang';

function loadLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'es-CO' ? 'es-CO' : 'en-GB';
  } catch {
    return 'en-GB';
  }
}

export const state = {
  lang: loadLang(),
  role: null, // 'apprentice' | 'instructor' | null
  historyStack: ['role-selection'],
  diagnostic: freshDiagnostic()
};

/** Intento de diagnóstico limpio. */
export function freshDiagnostic() {
  return { questions: null, step: 0, answers: [], result: null };
}

export function setLang(lang) {
  state.lang = lang;
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* sin almacenamiento */ }
}
