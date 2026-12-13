/** Vista: selección de rol — primera pantalla de la aplicación. */
import { state, freshDiagnostic } from '../state.js';
import { t } from '../i18n/translator.js';
import { roleAvatar } from './roleAvatars.js';
import { requireEl } from '../dom.js';

function roleScene(content) {
  return `
    <div class="role-scene">
      <div class="role-orb role-orb--a" aria-hidden="true"></div>
      <div class="role-orb role-orb--b" aria-hidden="true"></div>
      <div class="role-orb role-orb--c" aria-hidden="true"></div>
      ${content}
    </div>
  `;
}

export function renderRoleSelection(navigateTo) {
  const div = document.createElement('div');
  div.className = 'fade-in role-shell';
  div.innerHTML = roleScene(`
    <header class="role-header stagger-children">
      <span class="auth-pill" data-i18n="role.badge">${t('role.badge')}</span>
      <h2 data-i18n="role.heading">${t('role.heading')}</h2>
      <p class="auth-subtitle role-sub" data-i18n="role.sub">${t('role.sub')}</p>
    </header>
    <div class="role-stage stagger-children">
      <button type="button" id="role-apprentice" class="role-card role-card--apprentice">
        <div class="role-card-glow" aria-hidden="true"></div>
        <div class="role-card-inner">
          ${roleAvatar('apprentice')}
          <span class="role-tag" data-i18n="role.learn.tag">${t('role.learn.tag')}</span>
          <h3 data-i18n="role.learn">${t('role.learn')}</h3>
          <p data-i18n="role.learn.sub">${t('role.learn.sub')}</p>
          <span class="role-cta">
            <span class="role-cta-text" data-i18n="role.learn.cta.text">${t('role.learn.cta.text')}</span>
            <span class="role-cta-arrow" aria-hidden="true">→</span>
          </span>
        </div>
      </button>
      <button type="button" id="role-instructor" class="role-card role-card--instructor">
        <div class="role-card-glow" aria-hidden="true"></div>
        <div class="role-card-inner">
          ${roleAvatar('instructor')}
          <span class="role-tag role-tag--warm" data-i18n="role.inst.tag">${t('role.inst.tag')}</span>
          <h3 data-i18n="role.inst">${t('role.inst')}</h3>
          <p data-i18n="role.inst.sub">${t('role.inst.sub')}</p>
          <span class="role-cta role-cta--warm">
            <span class="role-cta-text" data-i18n="role.inst.cta.text">${t('role.inst.cta.text')}</span>
            <span class="role-cta-arrow" aria-hidden="true">→</span>
          </span>
        </div>
      </button>
    </div>
  `);

  requireEl(div, '#role-apprentice').addEventListener('click', () => {
    state.role = 'apprentice';
    state.diagnostic = freshDiagnostic(); // cada ingreso empieza desde la pregunta 1
    navigateTo('diagnostic');
  });

  requireEl(div, '#role-instructor').addEventListener('click', () => {
    state.role = 'instructor';
    navigateTo('instructor-panel');
  });

  return div;
}
