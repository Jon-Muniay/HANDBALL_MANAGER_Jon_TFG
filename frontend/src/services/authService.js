const API_URL = '/api/auth'

// Obtener el token CSRF
async function obtenerCsrf() {
  const respuesta = await fetch(`${API_URL}/csrf`, {
    credentials: 'include',
    cache: 'no-store'
  })

  if (!respuesta.ok) {
    throw new Error('Error al obtener el token CSRF')
  }

  return await respuesta.json()
}

// Registrar un nuevo usuario
export async function registrarUsuario(datos) {

  const csrf = await obtenerCsrf()

  const respuesta = await fetch(`${API_URL}/registro`, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/json',
      [csrf.headerName]: csrf.token
    },

    credentials: 'include',

    body: JSON.stringify(datos)
  })

  if (!respuesta.ok) {

    if (respuesta.status === 400) {
      const tipo = respuesta.headers.get('content-type')

      if (tipo?.includes('application/json')) {
        throw new Error('Revisa los datos introducidos')
      }

      const mensaje = await respuesta.text()
      throw new Error(mensaje)
    }

    if (respuesta.status === 403) {
      throw new Error('Error de seguridad. Vuelve a intentarlo')
    }

    throw new Error('No se pudo registrar el usuario')
  }

  return await respuesta.text()
}
// Iniciar sesión
export async function iniciarSesion(email, password) {

  const csrf = await obtenerCsrf()

  const datos = new URLSearchParams()
  datos.append('email', email)
  datos.append('password', password)

  const respuesta = await fetch(`${API_URL}/login`, {
    method: 'POST',

    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      [csrf.headerName]: csrf.token
    },

    credentials: 'include',

    body: datos
  })

  if (!respuesta.ok) {

    if (respuesta.status === 401) {
      throw new Error('Correo electrónico o contraseña incorrectos')
    }

    if (respuesta.status === 403) {
      throw new Error('Error de seguridad. Vuelve a intentarlo')
    }

    throw new Error('No se pudo iniciar sesión')
  }

  return true
}
// Obtener los datos del usuario autenticado
export async function obtenerUsuarioActual() {

  const respuesta = await fetch(`${API_URL}/me`, {
    method: 'GET',
    credentials: 'include',
    cache: 'no-store'
  })

  if (respuesta.status === 401) {
    return null
  }

  if (!respuesta.ok) {
    throw new Error('Error al obtener el usuario')
  }

  return await respuesta.json()
}
// Cerrar sesión
export async function cerrarSesion() {

  const csrf = await obtenerCsrf()

  const respuesta = await fetch(`${API_URL}/logout`, {
    method: 'POST',

    headers: {
      [csrf.headerName]: csrf.token
    },

    credentials: 'include'
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo cerrar la sesión')
  }
}