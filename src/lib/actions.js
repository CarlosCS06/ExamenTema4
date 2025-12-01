'use server'

import { db } from '@/lib/db'
import { revalidatePath } from 'next/cache'
import { redirect } from "next/navigation";
import { deleteCookie, setCookie } from "@/lib/cookies";


// =====================================================
//                   BASE DE DATOS – AUTORES
// =====================================================

export async function nuevoAutorDB(formData) {

    await new Promise(r => setTimeout(r, 2000)); 

    const nombre = formData.get('nombre')
    const lugar_nacimiento = formData.get('lugar_nacimiento')
    const premio_nobel = formData.get('premio_nobel') === "on"

    const sql = 'INSERT INTO autores (nombre, lugar_nacimiento, premio_nobel) VALUES (?, ?, ?)'
    const values = [nombre, lugar_nacimiento, premio_nobel]

    await db.query(sql, values)
    revalidatePath('/autores-db')
}


export async function editarAutorDB(formData) {

    await new Promise(r => setTimeout(r, 2000)); 

    const id = formData.get('id')
    const nombre = formData.get('nombre')
    const lugar_nacimiento = formData.get('lugar_nacimiento')
    const premio_nobel = formData.get('premio_nobel') === "on"

    const sql = 'UPDATE autores SET nombre=?, lugar_nacimiento=?, premio_nobel=? WHERE id=?'
    const values = [nombre, lugar_nacimiento, premio_nobel, id]

    await db.query(sql, values)
    revalidatePath('/autores-db')
}


export async function eliminarAutorDB(formData) {
    const id = formData.get('id')

    const sql = 'DELETE FROM autores WHERE id=?'
    await db.query(sql, [id])

    revalidatePath('/autores-db')
}



// =====================================================
//                   BASE DE DATOS – LIBROS
// =====================================================

export async function nuevoLibroDB(formData) {

    await new Promise(r => setTimeout(r, 2000)); // ← Retardo obligatorio examen

    const titulo = formData.get('titulo')
    const editorial = formData.get('editorial')
    const fecha_publicacion = formData.get('fecha_publicacion')

    const sql = 'INSERT INTO libros (titulo, editorial, fecha_publicacion) VALUES (?, ?, ?)'
    const values = [titulo, editorial, fecha_publicacion]

    await db.query(sql, values)
    revalidatePath('/libros-db')
}


export async function editarLibroDB(formData) {

    await new Promise(r => setTimeout(r, 2000)); 

    const id = formData.get('id')
    const titulo = formData.get('titulo')
    const editorial = formData.get('editorial')
    const fecha_publicacion = formData.get('fecha_publicacion')

    const sql = 'UPDATE libros SET titulo=?, editorial=?, fecha_publicacion=? WHERE id=?'
    const values = [titulo, editorial, fecha_publicacion, id]

    await db.query(sql, values)
    revalidatePath('/libros-db')
}


export async function eliminarLibroDB(formData) {
    const id = formData.get('id')

    const sql = 'DELETE FROM libros WHERE id=?'
    await db.query(sql, [id])

    revalidatePath('/libros-db')
}







// =====================================================
//                           API – AUTORES
// =====================================================

export async function nuevoAutorAPI(formData) {

    await new Promise(r => setTimeout(r, 2000));  

    const nombre = formData.get('nombre')
    const lugar_nacimiento = formData.get('lugar_nacimiento')
    const premio_nobel = formData.get('premio_nobel') === "on"

    await fetch('http://localhost:3001/autores', {
        method: 'POST',
        body: JSON.stringify({
            nombre,
            lugar_nacimiento,
            premio_nobel,
            createdAt: new Date().toISOString()
        }),
        headers: { "Content-Type": "application/json" }
    })

    revalidatePath('/autores-api')
}



export async function editarAutorAPI(formData) {

    await new Promise(r => setTimeout(r, 2000)); 

    const id = formData.get('id')
    const nombre = formData.get('nombre')
    const lugar_nacimiento = formData.get('lugar_nacimiento')
    const premio_nobel = formData.get('premio_nobel') === "on"

    await fetch('http://localhost:3001/autores/' + id, {
        method: 'PUT',
        body: JSON.stringify({
            nombre,
            lugar_nacimiento,
            premio_nobel,
            createdAt: new Date().toISOString()
        }),
        headers: { "Content-Type": "application/json" }
    })

    revalidatePath('/autores-api')
}



export async function eliminarAutorAPI(formData) {
    const id = formData.get('id')

    await fetch('http://localhost:3001/autores/' + id, {
        method: 'DELETE'
    })

    revalidatePath('/autores-api')
}








// =====================================================
//                           API – LIBROS
// =====================================================

export async function nuevoLibroAPI(formData) {

    await new Promise(r => setTimeout(r, 2000)); 

    const titulo = formData.get('titulo')
    const editorial = formData.get('editorial')
    const fecha_publicacion = formData.get('fecha_publicacion')

    await fetch('http://localhost:3001/libros', {
        method: 'POST',
        body: JSON.stringify({
            titulo,
            editorial,
            fecha_publicacion,
            createdAt: new Date().toISOString()
        }),
        headers: { "Content-Type": "application/json" }
    })

    revalidatePath('/libros-api')
}



export async function editarLibroAPI(formData) {

    await new Promise(r => setTimeout(r, 2000)); 

    const id = formData.get('id')
    const titulo = formData.get('titulo')
    const editorial = formData.get('editorial')
    const fecha_publicacion = formData.get('fecha_publicacion')

    await fetch('http://localhost:3001/libros/' + id, {
        method: 'PUT',
        body: JSON.stringify({
            titulo,
            editorial,
            fecha_publicacion,
            createdAt: new Date().toISOString()
        }),
        headers: { "Content-Type": "application/json" }
    })

    revalidatePath('/libros-api')
}



export async function eliminarLibroAPI(formData) {
    const id = formData.get('id')

    await fetch('http://localhost:3001/libros/' + id, {
        method: 'DELETE'
    })

    revalidatePath('/libros-api')
}







// =====================================================
//                   AUTENTICACIÓN (ana/eva)
// =====================================================

const usuarios = [
    { nombre: 'ana', key: 'ana' },
    { nombre: 'eva', key: 'eva' },
]

export async function login(formData) {

    const LOGIN_URL = '/'

    const name = formData.get('name')
    const key = formData.get('key')
    const callbackUrl = formData.get('callbackUrl') || LOGIN_URL

    const encontrado = usuarios.find(usuario =>
        name === usuario.nombre && key === usuario.key
    )

    if (!encontrado) return

    await setCookie('session', { name })

    redirect(callbackUrl)
}



export async function logout() {
    await deleteCookie('session')
    redirect('/?' + Math.random())
}
