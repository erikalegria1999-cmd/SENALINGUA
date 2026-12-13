/** Vista: instructor — solo el botón para ir al dashboard (el enlace lo hace otro módulo). */
import { t } from '../i18n/translator.js';
import { goToDashboard } from '../dashboard.js';
import { q } from '../dom.js';

export function renderInstructorPanel() {
  const div = document.createElement('div');
  div.className = 'auth-shell fade-in';
  div.innerHTML = `
    <div class="auth-scene">
      <div class="auth-orb auth-orb--a"></div>
      <div class="auth-orb auth-orb--b"></div>
      <div class="auth-orb auth-orb--c"></div>
      <div class="auth-card-frame">
        <div class="auth-card-glow"></div>
        <div class="auth-card card-premium-luxury stagger-children">
          <div class="auth-success-panel stagger-children">
            <span class="auth-pill auth-pill--success" data-i18n="role.inst.tag">${t('role.inst.tag')}</span>
            <div class="auth-success-icon auth-success-icon--large" aria-hidden="true">✓</div>
            <h2 data-i18n="role.inst">${t('role.inst')}</h2>
            <button type="button" class="btn-register-action btn-full auth-submit" id="inst-go-dashboard">
              <span data-i18n="diag.continue">${t('diag.continue')}</span>
              <span class="auth-submit-icon" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  q(div, '#inst-go-dashboard')?.addEventListener('click', () => goToDashboard('instructor'));
  return div;
}
