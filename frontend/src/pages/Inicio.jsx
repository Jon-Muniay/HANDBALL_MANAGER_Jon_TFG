import { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
import { cerrarSesion } from '../services/authService'

function Inicio() {

  const navigate = useNavigate()
  const usuario = useOutletContext()

  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  // Gestionar el cierre de sesión
  async function manejarCierreSesion() {

    try {
      setCargando(true)
      setError('')

      await cerrarSesion()

      navigate('/', { replace: true })

    } catch {
      setError('Error al cerrar la sesión')
    } finally {
      setCargando(false)
    }
  }

  return (
    <main>
      <h1>Handball Manager</h1>

      <h2>Bienvenido, {usuario.nombreUsuario}</h2>

      <p>Correo electrónico: {usuario.email}</p>

      <button
        onClick={manejarCierreSesion}
        disabled={cargando}
      >
        {cargando ? 'Cerrando sesión...' : 'Cerrar sesión'}
      </button>

      {error && <p role="alert">{error}</p>}
    </main>
  )
}
export default Inicio