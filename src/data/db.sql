DROP DATABASE IF EXISTS biblioteca;

CREATE DATABASE IF NOT EXISTS biblioteca;
USE biblioteca;

CREATE TABLE autores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  lugar_nacimiento VARCHAR(150) NOT NULL,
  premio_nobel BOOLEAN NOT NULL
);

CREATE TABLE libros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  editorial VARCHAR(100) NOT NULL,
  fecha_publicacion DATE NOT NULL
);

INSERT INTO autores (nombre, lugar_nacimiento, premio_nobel) VALUES
('Gabriel García Márquez', 'Aracataca', 1),
('Miguel de Cervantes', 'Alcalá de Henares', 0),
('Toni Morrison', 'Lorain', 1);

INSERT INTO libros (titulo, editorial, fecha_publicacion) VALUES
('Cien años de soledad', 'Sudamericana', '1967-05-30'),
('Don Quijote de la Mancha', 'Francisco de Robles', '1605-01-16'),
('Beloved', 'Alfred A. Knopf', '1987-09-16');
