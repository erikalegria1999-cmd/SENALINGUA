DROP DATABASE IF EXISTS panel_aprendiz_limpio;
CREATE DATABASE panel_aprendiz_limpio;
USE panel_aprendiz_limpio;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(20) NOT NULL DEFAULT 'aprendiz',
    nivel_cefr VARCHAR(2),
    id_aula INT
);

CREATE TABLE aulas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ficha VARCHAR(20) NOT NULL,
    programa VARCHAR(150) NOT NULL,
    codigo_acceso VARCHAR(10) NOT NULL UNIQUE,
    id_instructor INT NOT NULL,
    FOREIGN KEY (id_instructor) REFERENCES usuarios(id)
);

ALTER TABLE usuarios
    ADD FOREIGN KEY (id_aula) REFERENCES aulas(id);

CREATE TABLE progreso (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    leccion VARCHAR(50) NOT NULL,
    puntaje INT NOT NULL DEFAULT 0,
    total INT NOT NULL,
    UNIQUE KEY uk_usuario_leccion (id_usuario, leccion),
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id)
);

-- Datos de prueba. La contraseña de los dos usuarios es aprendiz123
INSERT INTO usuarios (nombre, correo, password, rol, nivel_cefr) VALUES
('Instructor de prueba', 'instructor@senalingua.test', '$2b$10$fLAYyrgFGk8bvbrXGTpDK.hN32NDYtlaaBD96TNEFFtnmNtGvUxjy', 'instructor', NULL),
('Santiago Alegría', 'aprendiz@senalingua.test', '$2b$10$fLAYyrgFGk8bvbrXGTpDK.hN32NDYtlaaBD96TNEFFtnmNtGvUxjy', 'aprendiz', 'A1');

INSERT INTO aulas (ficha, programa, codigo_acceso, id_instructor) VALUES
('0000001', 'Análisis y Desarrollo de Software', 'ADSO331', 1);