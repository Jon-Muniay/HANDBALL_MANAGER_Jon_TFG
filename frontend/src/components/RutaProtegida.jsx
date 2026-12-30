import { useState, useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { obtenerUsuarioActual } from '../services/authService'

function RutaProtegida() {

  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  // Comprobar si existe una sesión activa
  useEffect(() => {

    let activo = true

    async function comprobarSesion() {

      try {
        const datos = await obtenerUsuarioActual()

        if (activo) {
          setUsuario(datos)
        }

      } catch {
        if (activo) {
          setError('No se pudo conectar con el servidor')
        }

      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    comprobarSesion()

    return () => {
      activo = false
    }

  }, [])

  // Mientras se comprueba la sesión
  if (cargando) {
    return <p>Comprobando sesión...</p>
  }

  // Error de conexión
  if (error) {
    return <p>{error}</p>
  }

  // Si no ha iniciado sesión, volver al login
  if (!usuario) {
    return <Navigate to="/" replace />
  }

  // Si está autenticado, permitir el acceso
  return <Outlet context={usuario} />
}

export default RutaProtegida