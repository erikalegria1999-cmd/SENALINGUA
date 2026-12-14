create database senalingua;
use senalingua;
#emmanuel
create table roles(
idrol int unsigned auto_increment primary key not null,
nombrerol varchar(30) not null);
desc roles;
create table usuarios(
idusuario int unsigned auto_increment primary key not null,
correo varchar(150) not null,
id_rol int unsigned not null,
contraseña varchar(255) not null,
nombre varchar(60) not null,
apellidos varchar(60) not null,
fecha_registro datetime not null, 
foreign key (id_rol) references roles(idrol)); 
desc usuarios;
#andres
CREATE TABLE pruebasDiagnosticas (
    id_prueba INT AUTO_INCREMENT,
    titulo_prueba VARCHAR(100) NOT NULL,
    PRIMARY KEY (id_prueba)
);
CREATE TABLE preguntas (
    id_pregunta INT AUTO_INCREMENT,
    id_prueba INT NOT NULL,
    enunciado TEXT NOT NULL,
    opcion_a VARCHAR(255) NOT NULL,
    opcion_b VARCHAR(255) NOT NULL,
    opcion_c VARCHAR(255) NOT NULL,
    opcion_d VARCHAR(255) NOT NULL,
    respuesta_correcta ENUM('A', 'B', 'C', 'D') NOT NULL,
    habilidad_MCER ENUM('Reading', 'Listening', 'Speaking', 'Writing') NOT NULL,
    PRIMARY KEY (id_pregunta),
    CONSTRAINT fk_preguntas_pruebas FOREIGN KEY (id_prueba) REFERENCES pruebasDiagnosticas(id_prueba) 
);
CREATE TABLE resultadosDiagnosticos (
    id_resultado INT AUTO_INCREMENT,
    id_usuario INT NOT NULL, 
    id_prueba INT NOT NULL,
    puntaje_global DECIMAL(5,2) NOT NULL,
    nivel_sugerido ENUM('A1', 'A2', 'B1') NOT NULL,
    fecha_evaluacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_resultado),
    CONSTRAINT fk_resultados_pruebas FOREIGN KEY (id_prueba) REFERENCES pruebasDiagnosticas(id_prueba) 
);
#cristian }
create table Aulas (
	id_aula int unsigned auto_increment primary key,
	codigo_aula varchar(10) unique not null,
	nombre_aula varchar(100) not null,
	ficha_SENA varchar(20) not null,
	id_instructor int unsigned,
	fecha_creacion datetime,
    foreign key (id_instructor) references usuarios(idusuario)
);

create table matriculaAula (
    id_usuario int unsigned,
    id_aula int unsigned,
    fecha_inscripcion datetime,
    primary key (id_usuario, id_aula),
    foreign key (id_usuario) references usuarios(idusuario),
    foreign key (id_aula) references Aulas(id_aula)
);
#erik Santiago Alegria 
create table rutaAprendizaje (
    id_ruta int auto_increment primary key,
    id_usuario int unsigned not null,
    fecha_asignacion datetime,
    foreign key (id_usuario) references usuarios(idusuario)
);
 create table modulosTematicos (
 id_modulo int auto_increment primary key,
 codigo_modulo varchar(20) unique,
 titulo_modulo varchar (100),
 nivel_MCER enum ("A1","A2","B1") 
 );
 create table rutaModulo (
    id_ruta int,
    id_modulo int,
    posición_secuencial int,
    primary key (id_ruta, id_modulo),
    foreign key (id_ruta) references rutaAprendizaje(id_ruta),
    foreign key (id_modulo) references modulosTematicos(id_modulo)
);
 create table lecciones (
 primary key(id_leccion,id_modulo),
 id_leccion int auto_increment,
 id_modulo int,
 titulo_leccion varchar(150),
 orden int
 );
 create table actividades(
 id_actividad int auto_increment primary key,
 id_leccion int,
 nombre_actividad varchar(150),
 tipo_habilidad enum ("reading","listening","speaking","writing"),
 foreign key (id_leccion) references lecciones(id_leccion)
 );
 
create table progresoLecciones (
    id_progreso int auto_increment primary key,
    id_usuario int unsigned,
    id_leccion int,
    completado tinyint(1),
    fecha_cambio datetime,
    foreign key (id_usuario) references usuarios(idusuario),
    foreign key (id_leccion) references lecciones(id_leccion)
);
create table  retosAplicados(
id_reto int auto_increment primary key,
id_modulo int,
titulo_reto varchar(150),
foreign key (id_modulo) references modulosTematicos(id_modulo)
);
create table intentosReto (
id_intento int primary key,
id_usuario int,
id_reto int,
nota_intento decimal(5,2),
fecha_intento datetime,
foreign key(id_usuario) references usuarios(idusuario),
foreign key(id_reto) references retosAplicados(id_reto)
);
create table historialPuntos  (
id_historial int auto_increment primary key,
id_usuario int unsigned,
puntos_obtenidos int,
racha_actual int,
logro_desbloqueado varchar(500),
racha_registro datetime,
foreign key (id_usuario) references usuarios(idusuario)
);

use senalingua;

-- 1) Columnas que el codigo usa
ALTER TABLE usuarios ADD COLUMN genero ENUM('masculino','femenino','otro') NULL;
ALTER TABLE usuarios ADD COLUMN nivel_cefr VARCHAR(2) NULL;   -- vacío hasta hacer el diagnóstico

-- 2) Roles 
INSERT INTO roles (nombrerol) VALUES ('Instructor'), ('Aprendiz');

-- 3) Resultado de cada leccion 
CREATE TABLE IF NOT EXISTS progreso_lecciones (
    id_progreso INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    id_usuario  INT NOT NULL,
    leccion     VARCHAR(20) NOT NULL,
    puntaje     INT NOT NULL,
    total       INT NOT NULL
);

-- 4) Tablas de la portada
CREATE TABLE IF NOT EXISTS capacidades (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descripcion VARCHAR(300) NOT NULL,
    icono VARCHAR(10) NOT NULL,
    color VARCHAR(20) NOT NULL 
);
CREATE TABLE IF NOT EXISTS pasos_ruta (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(120) NOT NULL,
    icono VARCHAR(10) NOT NULL
);
CREATE TABLE IF NOT EXISTS terminos_tecnicos (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    texto VARCHAR(60) NOT NULL,
    tipo VARCHAR(10) NOT NULL
);

select * from roles;
use senalingua;
set sql_safe_updates = 0;

update usuarios set id_rol = 1 where id_rol = 3;
update usuarios set id_rol = 2 where id_rol = 4;
delete from roles where idrol in (3, 4);
update roles set nombrerol = 'aprendiz' where idrol = 2;
alter table roles add unique (nombrerol);

INSERT INTO capacidades (titulo, descripcion, icono, color) VALUES
('CEFR Diagnostic Test', 'Find out your starting level, from A1 to B1, with a short technical English test.', '📋', 'verde'),
('Technical Reading', 'Understand documentation, error messages and API responses in English.', '📖', 'azul'),
('Classrooms', 'Join your instructor''s class with a code and follow your progress.', '🏫', 'morado'),
('Progress Tracking', 'Earn points for every lesson and see your level grow.', '🏆', 'naranja');

INSERT INTO pasos_ruta (titulo, icono) VALUES
('Create your account', '📝'),
('Take the diagnostic test', '🎯'),
('Complete your lessons', '📚'),
('Track your progress', '📈');

INSERT INTO terminos_tecnicos (texto, tipo) VALUES
('commit', 'kw'), ('branch', 'kw'), ('deploy', 'kw'), ('bug', 'kw'),
('"File not found"', 'str'), ('"Unauthorized"', 'str'), ('"Build failed"', 'str');