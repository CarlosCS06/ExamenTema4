import { cookies } from "next/headers";

const EXPIRE_TIME = 5 * 60 * 1000; // 5 minutos (en ms)


// ========================================================
//               Obtener cookie de sesión
// ========================================================

export async function getCookie(name) {
  const cookieStore = await cookies();   // NextJS 15 → await cookies()

  const session = cookieStore.get(name)?.value;
  if (!session) return null;

  try {
    return JSON.parse(session);
  } catch (e) {
    return null;
  }
}



// ========================================================
//               Crear cookie de sesión
// ========================================================

export async function setCookie(name, value) {
  const cookieStore = await cookies();

  const expires = new Date(Date.now() + EXPIRE_TIME);

  cookieStore.set({
    name,
    value: JSON.stringify(value),   // ⬅ Solo guardamos lo necesario (usuario)
    expires,
    httpOnly: true,
    path: "/"
  });
}



// ========================================================
//      Generar nueva cookie para renovar la sesión
// ========================================================

export function updateCookie(name, value) {
  const expires = new Date(Date.now() + EXPIRE_TIME);

  return {
    name,
    value: JSON.stringify(value),  // ⬅ No metemos el expires dentro del JSON
    expires,
    httpOnly: true,
    path: "/"
  };
}



// ========================================================
//                  Borrar cookie de sesión
// ========================================================

export async function deleteCookie(name) {
  const cookieStore = await cookies();

  cookieStore.set({
    name,
    value: "",
    maxAge: 0,
    httpOnly: true,
    path: "/"
  });
}
