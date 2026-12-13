/**
 * Punto de enlace con el dashboard.
 *
 * Los botones "Go to dashboard" (resultado del diagnóstico e instructor) llaman a esta función.
 * Por ahora NO navega a ningún lado: aquí es donde se enlaza el dashboard real.
 *
 * @param {'apprentice'|'instructor'} role
 * @param {{ level?: 'A1'|'A2'|'B1' }} data  Nivel CEFR asignado (solo aprendices).
 *
 * TODO (enlace): redirigir al dashboard, por ejemplo:
 *   window.location.href = role === 'apprentice' ? '/dashboard-aprendiz.html' : '/dashboard-instructor.html';
 *
 * También se emite el evento `senalingua:go-dashboard`, por si se prefiere escucharlo desde otro módulo:
 *   window.addEventListener('senalingua:go-dashboard', (e) => console.log(e.detail));
 */
export function goToDashboard(role, data = {}) {
  window.dispatchEvent(new CustomEvent('senalingua:go-dashboard', { detail: { role, ...data } }));
}
