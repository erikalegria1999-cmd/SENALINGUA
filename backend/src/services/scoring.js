/** Calificación del diagnóstico CEFR — se ejecuta SOLO en el servidor. */
import { mockQuestions } from '../data/questions.js';

const BAND_MASTERY = 0.6;
const BAND_PARTIAL = 0.4;
const LEVEL_META = {
  A1: {
    name: { en: "Beginner", es: "Principiante" },
    cefr: "A1",
    thetaMin: 0,
    thetaMax: 0.38
  },
  A2: {
    name: { en: "Elementary", es: "Elementario" },
    cefr: "A2",
    thetaMin: 0.38,
    thetaMax: 0.62
  },
  B1: {
    name: { en: "Intermediate", es: "Intermedio" },
    cefr: "B1",
    thetaMin: 0.62,
    thetaMax: 1
  }
};
const LEVEL_FEEDBACK = {
  A1: {
    en: "You can recognise basic technical vocabulary but need structured support with documentation, error messages, and professional communication. Your route prioritises foundational reading of interfaces and simple instructions.",
    es: "Puedes reconocer vocabulario t\xE9cnico b\xE1sico, pero necesitas apoyo estructurado con documentaci\xF3n, mensajes de error y comunicaci\xF3n profesional. Tu ruta prioriza la lectura de interfaces e instrucciones simples."
  },
  A2: {
    en: "You understand straightforward technical texts and common development scenarios, with room to strengthen listening comprehension and written precision in team contexts.",
    es: "Comprendes textos t\xE9cnicos directos y escenarios comunes de desarrollo, con margen para fortalecer comprensi\xF3n auditiva y precisi\xF3n escrita en contextos de equipo."
  },
  B1: {
    en: "You can interpret documentation, participate in technical discussions, and produce functional written communication. Your route focuses on APIs, pull requests, and junior interview readiness.",
    es: "Puedes interpretar documentaci\xF3n, participar en discusiones t\xE9cnicas y producir comunicaci\xF3n escrita funcional. Tu ruta se enfoca en APIs, pull requests y preparaci\xF3n para entrevistas junior."
  }
};
const SKILLS = ["Reading", "Listening", "Speaking", "Writing"];
const BANDS = ["A1", "A2", "B1"];
function bandRate(cefrScores, band) {
  const s = cefrScores[band];
  return s?.t ? s.c / s.t : 0;
}
function pct(c, t) {
  return t ? Math.round(c / t * 100) : 0;
}
function assignCEFRLevel(theta, cefrScores) {
  const p = (band) => bandRate(cefrScores, band);
  for (const band of ["B1", "A2", "A1"]) {
    if (p(band) >= BAND_MASTERY) {
      return { level: band, reason: "mastery", bandPct: pct(cefrScores[band].c, cefrScores[band].t) };
    }
  }
  if (p("B1") >= BAND_PARTIAL && theta >= 0.42) {
    return { level: "B1", reason: "partial", bandPct: pct(cefrScores.B1.c, cefrScores.B1.t) };
  }
  if (p("A2") >= BAND_PARTIAL && theta >= 0.22) {
    return { level: "A2", reason: "partial", bandPct: pct(cefrScores.A2.c, cefrScores.A2.t) };
  }
  if (p("A1") >= BAND_PARTIAL) {
    return { level: "A1", reason: "partial", bandPct: pct(cefrScores.A1.c, cefrScores.A1.t) };
  }
  const ranked = BANDS.map((band) => ({ band, rate: p(band), pct: pct(cefrScores[band].c, cefrScores[band].t) })).sort((a, b) => b.rate - a.rate);
  const best = ranked[0];
  if (best.rate > 0) {
    return { level: best.band, reason: "highest_band", bandPct: best.pct };
  }
  if (theta >= 0.55) return { level: "B1", reason: "theta", bandPct: pct(cefrScores.B1.c, cefrScores.B1.t) };
  if (theta >= 0.32) return { level: "A2", reason: "theta", bandPct: pct(cefrScores.A2.c, cefrScores.A2.t) };
  return { level: "A1", reason: "theta", bandPct: pct(cefrScores.A1.c, cefrScores.A1.t) };
}
function placementExplanation(placement, cefrBands, level, lang) {
  const isEs = lang === "es-CO";
  const band = cefrBands[placement.level];
  const name = LEVEL_META[placement.level].name[isEs ? "es" : "en"];
  if (placement.reason === "mastery") {
    return isEs ? `Nivel asignado: MCER ${level} (${name}) \u2014 alcanzaste ${band.pct}% en la banda ${placement.level} (${band.c}/${band.t}), cumpliendo el umbral de dominio \u226560%.` : `Assigned level: CEFR ${level} (${name}) \u2014 you scored ${band.pct}% on the ${placement.level} band (${band.c}/${band.t}), meeting the \u226560% mastery threshold.`;
  }
  if (placement.reason === "partial") {
    return isEs ? `Nivel asignado: MCER ${level} (${name}) \u2014 ${band.pct}% en la banda ${placement.level} (${band.c}/${band.t}), umbral de dominio parcial \u226540%.` : `Assigned level: CEFR ${level} (${name}) \u2014 ${band.pct}% on the ${placement.level} band (${band.c}/${band.t}), meeting the \u226540% partial-mastery threshold.`;
  }
  if (placement.reason === "highest_band") {
    return isEs ? `Nivel asignado: MCER ${level} (${name}) \u2014 tu banda con mejor desempe\xF1o fue ${placement.level} (${band.pct}%, ${band.c}/${band.t}).` : `Assigned level: CEFR ${level} (${name}) \u2014 your strongest band was ${placement.level} (${band.pct}%, ${band.c}/${band.t}).`;
  }
  return isEs ? `Nivel asignado: MCER ${level} (${name}) \u2014 respaldo por \xEDndice TRI cuando ninguna banda alcanz\xF3 el umbral m\xEDnimo.` : `Assigned level: CEFR ${level} (${name}) \u2014 supported by the IRT index when no band reached the minimum threshold.`;
}
function buildRationaleBullets(result, placement, lang) {
  const isEs = lang === "es-CO";
  const { level, theta, rawCorrect, totalItems, cefrBands } = result;
  return isEs ? [
    `Respondiste ${rawCorrect} de ${totalItems} \xEDtems correctamente.`,
    `Desempe\xF1o por banda: A1 ${cefrBands.A1.pct}% (${cefrBands.A1.c}/${cefrBands.A1.t}), A2 ${cefrBands.A2.pct}% (${cefrBands.A2.c}/${cefrBands.A2.t}), B1 ${cefrBands.B1.pct}% (${cefrBands.B1.c}/${cefrBands.B1.t}).`,
    placementExplanation(placement, cefrBands, level, lang),
    `\xCDndice TRI \u03B8 = ${theta.toFixed(3)} \u2014 m\xE9trica ponderada de apoyo (dificultad \xD7 discriminaci\xF3n).`
  ] : [
    `You answered ${rawCorrect} of ${totalItems} items correctly.`,
    `Band performance: A1 ${cefrBands.A1.pct}% (${cefrBands.A1.c}/${cefrBands.A1.t}), A2 ${cefrBands.A2.pct}% (${cefrBands.A2.c}/${cefrBands.A2.t}), B1 ${cefrBands.B1.pct}% (${cefrBands.B1.c}/${cefrBands.B1.t}).`,
    placementExplanation(placement, cefrBands, level, lang),
    `IRT index \u03B8 = ${theta.toFixed(3)} \u2014 supporting weighted metric (difficulty \xD7 discrimination).`
  ];
}
function calculateCEFRLevel(answers) {
  let weightedCorrect = 0;
  let totalWeight = 0;
  let rawCorrect = 0;
  const skillScores = Object.fromEntries(SKILLS.map((s) => [s, { c: 0, t: 0 }]));
  const cefrScores = Object.fromEntries(BANDS.map((b) => [b, { c: 0, t: 0 }]));
  answers.forEach((ans) => {
    const meta = mockQuestions.find((q) => q.id === ans.questionId);
    if (!meta) return;
    const w = meta.difficulty * meta.discrimination;
    totalWeight += w;
    if (skillScores[meta.skill]) {
      skillScores[meta.skill].t += 1;
      if (ans.isCorrect) skillScores[meta.skill].c += 1;
    }
    if (meta.cefr && cefrScores[meta.cefr]) {
      cefrScores[meta.cefr].t += 1;
      if (ans.isCorrect) cefrScores[meta.cefr].c += 1;
    }
    if (ans.isCorrect) {
      weightedCorrect += w;
      rawCorrect += 1;
    }
  });
  const theta = weightedCorrect / (totalWeight || 1);
  const placement = assignCEFRLevel(theta, cefrScores);
  const level = placement.level;
  const totalItems = answers.length;
  const cefrBands = Object.fromEntries(
    BANDS.map((b) => [b, { ...cefrScores[b], pct: pct(cefrScores[b].c, cefrScores[b].t) }])
  );
  const skills = Object.fromEntries(
    SKILLS.map((s) => [s, { ...skillScores[s], pct: pct(skillScores[s].c, skillScores[s].t) }])
  );
  const ringOffset = 264 - 264 * Math.min(1, theta);
  return {
    level,
    placement,
    levelMeta: LEVEL_META[level],
    theta,
    percentage: Math.round(theta * 100),
    rawCorrect,
    totalItems,
    rawPct: pct(rawCorrect, totalItems),
    skillScores: skills,
    cefrBands,
    cefrScores,
    ringOffset,
    feedback: LEVEL_FEEDBACK[level],
    formula: {
      weightedSum: weightedCorrect,
      weightTotal: totalWeight
    }
  };
}
function getResultCopy(result, lang) {
  const isEs = lang === "es-CO";
  return {
    feedback: isEs ? result.feedback.es : result.feedback.en,
    levelName: isEs ? result.levelMeta.name.es : result.levelMeta.name.en,
    rationaleBullets: buildRationaleBullets(result, result.placement, lang)
  };
}

/**
 * Califica las respuestas elegidas (índices) contra el banco y devuelve el resultado
 * con los textos en ambos idiomas para que el cliente solo tenga que pintarlo.
 */
export function gradeDiagnostic(selections) {
  const answers = selections.map(({ questionId, selectedIndex }) => {
    const q = mockQuestions.find((item) => item.id === questionId);
    return { questionId, isCorrect: !!q && q.c === selectedIndex };
  });
  const result = calculateCEFRLevel(answers);
  return {
    ...result,
    copy: {
      'en-GB': getResultCopy(result, 'en-GB'),
      'es-CO': getResultCopy(result, 'es-CO')
    }
  };
}
