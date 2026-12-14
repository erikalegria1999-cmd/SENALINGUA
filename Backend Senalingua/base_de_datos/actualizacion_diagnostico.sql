-- Ejecutar una sola vez en la base de datos de SENALingua (MySQL)

-- 1) Nivel CEFR del aprendiz (queda vacío hasta que haga la prueba de diagnóstico)
ALTER TABLE usuarios ADD COLUMN nivel_cefr VARCHAR(2) NULL;

-- 2) Resultado de cada lección (el frontend envía: leccion, puntaje, total)
CREATE TABLE IF NOT EXISTS progreso_lecciones (
    id_progreso INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    id_usuario  INT NOT NULL,
    leccion     VARCHAR(20) NOT NULL,
    puntaje     INT NOT NULL,
    total       INT NOT NULL
);
