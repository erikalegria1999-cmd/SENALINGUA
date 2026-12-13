/** Enrutador SPA — selección de rol → diagnóstico (aprendiz) / panel (instructor). */
import { state } from './state.js';
import { translatePageDOM } from './i18n/translator.js';
import { renderRoleSelection } from './views/role.js';
import { renderDiagnostic } from './views/diagnostic.js';
import { renderInstructorPanel } from './views/instructor.js';

const routes = {
  'role-selection': renderRoleSelection,
  diagnostic: renderDiagnostic,
  'instructor-panel': renderInstructorPanel
};

// Evita entrar a una vista que no corresponde al rol elegido
function resolveGuardedRoute(view) {
  if (view === 'diagnostic' && state.role !== 'apprentice') return 'role-selection';
  if (view === 'instructor-panel' && state.role !== 'instructor') return 'role-selection';
  return view;
}

export function initRouter(rootElement) {
  const backBtn = document.getElementById('btn-global-back');

  function updateNavControls() {
    if (backBtn) backBtn.hidden = state.historyStack.length <= 1;
  }

  function navigateTo(view, isBack = false) {
    const resolved = isBack ? view : resolveGuardedRoute(view);
    const render = routes[resolved];
    if (!render) return;

    if (!isBack && state.historyStack[state.historyStack.length - 1] !== resolved) {
      state.historyStack = [...state.historyStack, resolved];
    }

    rootElement.replaceChildren(render(navigateTo));
    updateNavControls();
    translatePageDOM();
    window.scrollTo(0, 0);
  }

  backBtn?.addEventListener('click', () => {
    if (state.historyStack.length <= 1) return;
    state.historyStack = state.historyStack.slice(0, -1);
    navigateTo(state.historyStack[state.historyStack.length - 1], true);
  });

  // ── Logo: vuelve a la selección de rol ──
  const goHome = () => {
    state.historyStack = ['role-selection'];
    navigateTo('role-selection', true);
  };
  const logo = document.getElementById('go-home');
  logo?.addEventListener('click', goHome);
  logo?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goHome(); }
  });

  return { navigateTo };
}
