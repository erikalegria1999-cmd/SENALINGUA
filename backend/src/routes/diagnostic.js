/** Rutas del diagnóstico CEFR. La respuesta correcta nunca sale del servidor. */
import { Router } from 'express';
import { mockQuestions } from '../data/questions.js';
import { gradeDiagnostic } from '../services/scoring.js';

const router = Router();

// Preguntas sin la clave de respuesta ni los parámetros TRI
router.get('/questions', (_req, res) => {
  res.json({
    total: mockQuestions.length,
    questions: mockQuestions.map(({ id, cefr, skill, q, o }) => ({ id, cefr, skill, q, o }))
  });
});

// Recibe [{ questionId, selectedIndex }], califica en el servidor y devuelve el resultado
router.post('/submit', (req, res) => {
  const answers = req.body?.answers;
  const valid =
    Array.isArray(answers) &&
    answers.length === mockQuestions.length &&
    new Set(answers.map((a) => a?.questionId)).size === mockQuestions.length &&
    answers.every(
      (a) =>
        mockQuestions.some((q) => q.id === a?.questionId) &&
        Number.isInteger(a?.selectedIndex) &&
        a.selectedIndex >= 0 &&
        a.selectedIndex < 4
    );

  if (!valid) return res.status(400).json({ error: 'invalid_answers' });

  res.json({ result: gradeDiagnostic(answers) });
});

export default router;
