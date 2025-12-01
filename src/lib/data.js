'use server'

import { db } from '@/lib/db'



// ---------------------------------------------------------
// BASE DE DATOS – AUTORES
// ---------------------------------------------------------

export async function obtenerAutoresDB(query) {
    const sql = 'SELECT * FROM `autores` WHERE nombre LIKE ?';
    const values = ["%" + query + "%"];
    const [autores] = await db.query(sql, values);

    // Retardo artificial (2 segundos)
    await new Promise(resolve => setTimeout(resolve, 2000));

    return autores;
}


export async function obtenerAutorDB(id) {
    const sql = 'SELECT * FROM autores WHERE id = ?';
    const values = [id];
    const [rows] = await db.query(sql, values);

    // Retardo artificial (2 segundos)
    await new Promise(resolve => setTimeout(resolve, 2000));

    return rows[0];
}



// ---------------------------------------------------------
// BASE DE DATOS – LIBROS
// ---------------------------------------------------------

export async function obtenerLibrosDB(query) {
    const sql = 'SELECT * FROM `libros` WHERE titulo LIKE ?';
    const values = ["%" + query + "%"];
    const [libros] = await db.query(sql, values);

    // Retardo artificial (2 segundos)
    await new Promise(resolve => setTimeout(resolve, 2000));

    return libros;
}


export async function obtenerLibroDB(id) {
    const sql = 'SELECT * FROM libros WHERE id = ?';
    const values = [id];
    const [rows] = await db.query(sql, values);

    // Retardo artificial (2 segundos)
    await new Promise(resolve => setTimeout(resolve, 2000));

    return rows[0];
}





// ---------------------------------------------------------
// API – AUTORES
// ---------------------------------------------------------

export async function obtenerAutoresAPI(query) {
    const response = await fetch('http://localhost:3001/autores');
    const autores = await response.json();

    // No hace falta retardo aquí (solo en insertar/modificar)
    return autores.filter(a => 
        a.nombre.toLowerCase().includes(query.toLowerCase())
    );
}


export async function obtenerAutorAPI(id) {
    const response = await fetch('http://localhost:3001/autores/' + id);
    if (!response.ok) return null;
    
    const autor = await response.json();

    // Retardo artificial
    await new Promise(resolve => setTimeout(resolve, 2000));

    return autor;
}





// ---------------------------------------------------------
// API – LIBROS
// ---------------------------------------------------------

export async function obtenerLibrosAPI(query) {
    const response = await fetch('http://localhost:3001/libros');
    const libros = await response.json();

    return libros.filter(l =>
        l.titulo.toLowerCase().includes(query.toLowerCase())
    );
}


export async function obtenerLibroAPI(id) {
    const response = await fetch('http://localhost:3001/libros/' + id);
    if (!response.ok) return null;

    const libro = await response.json();

    // Retardo artificial
    await new Promise(resolve => setTimeout(resolve, 2000));

    return libro;
}
