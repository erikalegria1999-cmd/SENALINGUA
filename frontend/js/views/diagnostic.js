/** Vista: diagnóstico CEFR — carga preguntas con fetch, envía respuestas y pinta el resultado del servidor. */
import { api } from '../api.js';
import { state } from '../state.js';
import { t } from '../i18n/translator.js';
import { goToDashboard } from '../dashboard.js';
import { qAll } from '../dom.js';
import { renderResultsMarkup, animateDiagnosticResults } from './diagnosticResult.js';

const OPTION_LABELS = ['a', 'b', 'c', 'd'];
const SKILL_CLASS = {
  Reading: 'skill-reading',
  Listening: 'skill-listening',
  Speaking: 'skill-speaking',
  Writing: 'skill-writing'
};

// Los textos de las preguntas vienen del servidor: se escapan antes de pintarlos
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function diagScene(content) {
  return `
    <div class="diag-scene">
      <div class="diag-orb diag-orb--a" aria-hidden="true"></div>
      <div class="diag-orb diag-orb--b" aria-hidden="true"></div>
      <div class="diag-orb diag-orb--c" aria-hidden="true"></div>
      <div class="diag-card-frame">
        <div class="diag-card-glow" aria-hidden="true"></div>
        <div class="diag-card card-premium-luxury stagger-children">
          ${content}
        </div>
      </div>
    </div>
  `;
}

/** Tarjeta de estado (cargando / error con botón de reintento). */
function statusCard(messageHtml, withRetry) {
  return diagScene(`
    <div style="text-align:center;padding:1.5rem 0">
      <p class="diag-question" style="margin-bottom:1.25rem">${messageHtml}</p>
      ${withRetry ? `<button type="button" id="diag-retry" class="btn-register-action btn-full diag-submit">
        <span data-i18n="diag.retry">${t('diag.retry')}</span>
      </button>` : ''}
    </div>
  `);
}

function renderResultScreen(result) {
  const div = document.createElement('div');
  div.className = 'fade-in diag-shell diag-shell--results';
  div.innerHTML = diagScene(renderResultsMarkup(result, state.lang, t));
  animateDiagnosticResults(div);

  // Solo el botón: el enlace real con el dashboard se hace en dashboard.js
  div.querySelector('#go-dash').addEventListener('click', () => {
    goToDashboard('apprentice', { level: result.level });
  });
  return div;
}

// Evita re-renderizar si el usuario ya salió de esta pantalla mientras la petición seguía en curso
const stillHere = () => state.historyStack[state.historyStack.length - 1] === 'diagnostic';

export function renderDiagnostic(navigateTo) {
  const d = state.diagnostic;

  // ── 1. Resultado ya calculado ──
  if (d.result) return renderResultScreen(d.result);

  const div = document.createElement('div');
  div.className = 'fade-in diag-shell';

  // ── 2. Preguntas aún no cargadas: fetch al servidor ──
  if (!d.questions) {
    div.innerHTML = statusCard(`<span data-i18n="diag.loading">${t('diag.loading')}</span>`, false);

    (async () => {
      try {
        d.questions = await api.getQuestions();
        if (stillHere()) navigateTo('diagnostic', true);
      } catch (err) {
        div.innerHTML = statusCard(
          `<span data-i18n="diag.load.error">${t('diag.load.error')}</span>`, true);
        div.querySelector('#diag-retry').addEventListener('click', () => navigateTo('diagnostic', true));
      }
    })();
    return div;
  }

  const total = d.questions.length;

  // ── 3. Todas respondidas: enviar y esperar la calificación ──
  if (d.step >= total) {
    div.innerHTML = statusCard(`<span data-i18n="diag.grading">${t('diag.grading')}</span>`, false);

    (async () => {
      try {
        d.result = await api.submitDiagnostic(d.answers);
        if (stillHere()) navigateTo('diagnostic', true);
      } catch (err) {
        div.innerHTML = statusCard(
          `<span data-i18n="diag.submit.error">${t('diag.submit.error')}</span>`, true);
        // Las respuestas se conservan: reintentar solo vuelve a enviarlas
        div.querySelector('#diag-retry').addEventListener('click', () => navigateTo('diagnostic', true));
      }
    })();
    return div;
  }

  // ── 4. Pregunta actual ──
  const question = d.questions[d.step];
  const progressPercent = Math.round((d.step / total) * 100);
  const skillClass = SKILL_CLASS[question.skill] || 'skill-reading';

  div.innerHTML = diagScene(`
    <header class="diag-header">
      <span class="auth-pill diag-pill" data-i18n="diag.banner">${t('diag.banner')}</span>
      <div class="diag-meta">
        <div class="diag-meta-left">
          <span class="diag-cefr-badge" data-i18n-skip>${escapeHtml(question.cefr)}</span>
          <span class="skill-badge ${skillClass}" data-i18n-skip>${escapeHtml(question.skill)}</span>
        </div>
        <span class="diag-counter" data-i18n-skip>
          <span data-i18n="diag.q">${t('diag.q')}</span>
          ${d.step + 1} <span data-i18n="diag.of">${t('diag.of')}</span> ${total}
        </span>
      </div>
      <div class="diag-progress" role="progressbar" aria-valuenow="${progressPercent}" aria-valuemin="0" aria-valuemax="100">
        <div class="diag-progress-fill" style="width: ${progressPercent}%"></div>
      </div>
    </header>
    <h3 class="diag-question">${escapeHtml(question.q)}</h3>
    <div class="diag-options" role="listbox" aria-label="${t('diag.q')} ${d.step + 1}">
      ${question.o.map((opt, i) => `
        <button type="button" class="diag-option" data-index="${i}" role="option" aria-selected="false">
          <span class="diag-option-letter" aria-hidden="true">${OPTION_LABELS[i]}</span>
          <span class="diag-option-text">${escapeHtml(opt)}</span>
          <span class="diag-option-check" aria-hidden="true">✓</span>
        </button>
      `).join('')}
    </div>
    <p class="diag-hint" data-i18n="diag.hint">${t('diag.hint')}</p>
  `);

  // ── Selección de respuesta: solo se guarda el índice elegido (el servidor califica) ──
  const options = qAll(div, '.diag-option');
  let locked = false;

  options.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (locked) return;
      locked = true;

      options.forEach((b) => { b.disabled = true; b.classList.remove('diag-option--selected'); });
      btn.classList.add('diag-option--selected');
      btn.setAttribute('aria-selected', 'true');

      const selectedIndex = parseInt(btn.dataset.index ?? '0', 10);
      window.setTimeout(() => {
        d.answers = [...d.answers, { questionId: question.id, selectedIndex }];
        d.step += 1;
        navigateTo('diagnostic');
      }, 380);
    });
  });

  return div;
}
