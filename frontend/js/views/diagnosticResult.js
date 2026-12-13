/** Vista: resultado del diagnóstico — pinta el resultado calculado por el servidor. */

const SKILLS = ['Reading', 'Listening', 'Speaking', 'Writing'];
const LEVEL_NAMES = {
  A1: { en: 'Beginner', es: 'Principiante' },
  A2: { en: 'Elementary', es: 'Elementario' },
  B1: { en: 'Intermediate', es: 'Intermedio' }
};

const SKILL_ICON = {
  Reading: "\u{1F4D6}",
  Listening: "\u{1F3A7}",
  Speaking: "\u{1F399}\uFE0F",
  Writing: "\u270D\uFE0F"
};
export function renderResultsMarkup(result, lang, t) {
  const copy = result.copy[lang] || result.copy['en-GB'];
  const bands = ["A1", "A2", "B1"];
  const langKey = lang === "es-CO" ? "es" : "en";
  return `
        <section class="diag-result-focus" aria-labelledby="diag-result-heading">
            <div class="diag-result-ring diag-result-ring--hero" aria-hidden="true">
                <svg viewBox="0 0 100 100" class="diag-ring-svg">
                    <circle class="diag-ring-track" cx="50" cy="50" r="42"/>
                    <circle class="diag-ring-fill" cx="50" cy="50" r="42"
                        style="stroke-dashoffset: ${result.ringOffset}"
                        data-target-offset="${result.ringOffset}"/>
                </svg>
                <div class="diag-ring-center">
                    <span class="diag-ring-level">${result.level}</span>
                    <span class="diag-ring-sub" data-i18n-skip>${copy.levelName}</span>
                </div>
            </div>

            <span class="auth-pill diag-result-pill" data-i18n="diag.res.badge">${t("diag.res.badge")}</span>
            <h2 id="diag-result-heading" class="diag-result-title" data-i18n="diag.res">${t("diag.res")}</h2>
            <p class="diag-result-lead" data-i18n="diag.res.lead" data-i18n-params='{"score":"${result.rawCorrect}","total":"${result.totalItems}"}'>${t("diag.res.lead", { score: result.rawCorrect, total: result.totalItems })}</p>

            <div class="diag-scale-minimal" aria-label="${t("diag.scale")}">
                ${bands.map((b) => `
                    <span class="diag-scale-pill ${b === result.level ? "diag-scale-pill--active" : ""}">
                        <strong>${b}</strong>
                        <span>${LEVEL_NAMES[b][langKey]}</span>
                    </span>
                `).join("")}
            </div>

            <blockquote class="diag-result-summary">${copy.feedback}</blockquote>
        </section>

        <details class="diag-result-details">
            <summary class="diag-result-details-toggle">
                <span data-i18n="diag.details.toggle">${t("diag.details.toggle")}</span>
                <span class="diag-result-details-icon" aria-hidden="true">+</span>
            </summary>

            <div class="diag-details-body">
                <div class="diag-score-chips">
                    <span class="diag-score-chip">
                        <em data-i18n="diag.stat.raw">${t("diag.stat.raw")}</em>
                        <strong>${result.rawCorrect}/${result.totalItems}</strong>
                    </span>
                    <span class="diag-score-chip">
                        <em data-i18n="diag.stat.index">${t("diag.stat.index")}</em>
                        <strong>${result.percentage}%</strong>
                    </span>
                    <span class="diag-score-chip">
                        <em data-i18n="diag.stat.formula">${t("diag.stat.formula")}</em>
                        <strong>\u03B8 ${result.theta.toFixed(3)}</strong>
                    </span>
                </div>

                <div class="diag-details-block">
                    <h3 class="diag-details-heading" data-i18n="diag.bands">${t("diag.bands")}</h3>
                    <div class="diag-band-list">
                        ${bands.map((b) => {
    const band = result.cefrBands[b];
    const active = b === result.level;
    return `
                                <div class="diag-band-row ${active ? "diag-band-row--active" : ""}">
                                    <span class="diag-band-row-code">${b}</span>
                                    <div class="diag-band-row-bar">
                                        <div class="diag-band-bar-fill" style="width: 0%" data-band-fill="${b}" data-target="${band.pct}"></div>
                                    </div>
                                    <span class="diag-band-row-pct">${band.pct}%</span>
                                    <span class="diag-band-row-meta" data-i18n-skip>${band.c}/${band.t}</span>
                                </div>
                            `;
  }).join("")}
                    </div>
                </div>

                <div class="diag-details-block">
                    <h3 class="diag-details-heading" data-i18n="diag.skills">${t("diag.skills")}</h3>
                    <div class="diag-skill-list">
                        ${SKILLS.map((skill) => {
    const s = result.skillScores[skill];
    return `
                                <div class="diag-skill-row">
                                    <span class="diag-skill-row-icon" aria-hidden="true">${SKILL_ICON[skill]}</span>
                                    <span class="diag-skill-row-name">${skill}</span>
                                    <div class="diag-skill-row-bar">
                                        <div class="diag-skill-bar-fill" style="width: 0%" data-skill-fill="${skill}" data-target="${s.pct}"></div>
                                    </div>
                                    <span class="diag-skill-row-pct">${s.pct}%</span>
                                </div>
                            `;
  }).join("")}
                    </div>
                </div>

                <div class="diag-details-block diag-details-block--method">
                    <h3 class="diag-details-heading" data-i18n="diag.details.method">${t("diag.details.method")}</h3>
                    <ul class="diag-rationale-list">
                        ${copy.rationaleBullets.map((line) => `<li>${line}</li>`).join("")}
                    </ul>
                </div>
            </div>
        </details>

        <button type="button" id="go-dash" class="btn-register-action btn-full diag-submit diag-result-cta">
            <span data-i18n="diag.continue">${t("diag.continue")}</span>
            <span class="auth-submit-icon" aria-hidden="true">\u2192</span>
        </button>
    `;
}
export function animateDiagnosticResults(root) {
  const animateBars = () => {
    root.querySelectorAll("[data-band-fill], [data-skill-fill]").forEach((el) => {
      el.style.width = `${el.dataset.target || "0"}%`;
    });
    const ring = root.querySelector(".diag-ring-fill");
    if (ring) ring.style.strokeDashoffset = ring.dataset.targetOffset || "264";
  };
  window.requestAnimationFrame(animateBars);
  const details = root.querySelector(".diag-result-details");
  if (details) {
    details.addEventListener("toggle", () => {
      if (details.open) window.requestAnimationFrame(animateBars);
    });
  }
}
