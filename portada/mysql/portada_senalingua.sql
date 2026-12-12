DROP DATABASE IF EXISTS portada_senalingua;
CREATE DATABASE portada_senalingua;
USE portada_senalingua;

CREATE TABLE capacidades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descripcion VARCHAR(300) NOT NULL,
    icono VARCHAR(10) NOT NULL,
    color VARCHAR(20) NOT NULL
);

CREATE TABLE pasos_ruta (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(120) NOT NULL,
    icono VARCHAR(10) NOT NULL
);

CREATE TABLE terminos_tecnicos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    texto VARCHAR(60) NOT NULL,
    tipo VARCHAR(10) NOT NULL
);

-- Contenido de la portada (textos tomados del diseño de SENALingua)
INSERT INTO capacidades (titulo, descripcion, icono, color) VALUES
('CEFR Diagnostic Assessment', 'Initial classification across A1, A2, and B1 with skill-level analysis in Reading, Listening, Speaking, and Writing within technical contexts.', '📋', 'verde'),
('Skill-Based Technical Practice', 'Structured activities for documentation comprehension, audio instructions, technical explanations, and professional written communication.', '🎯', 'naranja'),
('Contextual ADSO Modules', 'Thematic units aligned to software development: version control, debugging, APIs, pull requests, and junior technical interviews.', '🧩', 'azul'),
('Instructor Observability', 'Classroom management, enrolment codes, apprentice monitoring, progress tracking, and academic traceability for pedagogical intervention.', '📊', 'morado');

INSERT INTO pasos_ruta (titulo, icono) VALUES
('Access and classroom enrolment', '🚪'),
('CEFR diagnostic and level assignment', '📋'),
('Personalised route and module practice', '🧭'),
('Feedback, progress, and continuous improvement', '📈');

INSERT INTO terminos_tecnicos (texto, tipo) VALUES
('async "await"', 'kw'),
('function debug()', 'kw'),
('const API_KEY', 'kw'),
('"pull request"', 'str'),
('class Developer', 'kw'),
('"merge conflict"', 'str'),
('try / catch', 'kw'),
('"code review"', 'str'),
('export default', 'kw'),
('"unit test"', 'str');
