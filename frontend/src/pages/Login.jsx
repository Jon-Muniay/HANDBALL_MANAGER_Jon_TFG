import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import { iniciarSesion } from '../services/authService'
import hansen from '../assets/images/hansen.webp'
import '../styles/Login.css'

function Login() {

  const navigate = useNavigate()

  // Estado para mostrar y ocultar la contraseña
  const [mostrarPassword, setMostrarPassword] = useState(false)

  // Estados del inicio de sesión
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  // Gestionar el inicio de sesión
  async function manejarLogin(e) {
    e.preventDefault()

    if (cargando) return

    setError('')

    // Recoger los datos del formulario
    const formulario = e.currentTarget
    const datos = new FormData(formulario)

    const email = datos.get('email')
    const password = datos.get('password')

    try {
      setCargando(true)

      // Enviar las credenciales al backend
      await iniciarSesion(email, password)

      // Redirigir al menú principal
      navigate('/inicio', { replace: true })

    } catch (error) {

      if (error instanceof TypeError) {
        setError('No se pudo conectar con el servidor')
      } else {
        setError(error.message)
      }

    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="login">

      {/* Imagen principal */}
      <div className="login-imagen">
        <img src={hansen} alt="Mikkel Hansen" />
      </div>

      {/* Contenido del inicio de sesión */}
      <div className="login-contenido">

        <h1>Iniciar sesión</h1>

        <form
          className="login-formulario"
          onSubmit={manejarLogin}
        >

          {/* Correo electrónico */}
          <div className="login-campo">
            <label htmlFor="email">
              Correo electrónico
            </label>

            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              required
            />
          </div>

          {/* Contraseña */}
          <div className="login-campo">
            <label htmlFor="password">
              Contraseña
            </label>

            <div className="login-password">

              <input
                type={mostrarPassword ? 'text' : 'password'}
                id="password"
                name="password"
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="login-ojo"
                onClick={() => setMostrarPassword(!mostrarPassword)}
                aria-label={
                  mostrarPassword
                    ? 'Ocultar contraseña'
                    : 'Mostrar contraseña'
                }
              >
                {mostrarPassword
                  ? <EyeOff size={26} />
                  : <Eye size={26} />
                }
              </button>

            </div>
          </div>

          {/* Mensaje de error */}
          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          {/* Botón de entrar */}
          <button
            type="submit"
            className="login-boton"
            disabled={cargando}
          >
            <span>
              {cargando ? 'Entrando...' : 'Entrar'}
            </span>

            <ArrowRight size={36} strokeWidth={2.5} />
          </button>

        </form>

        {/* Enlace de registro */}
        <Link to="/registro" className="login-registro">
          Crear cuenta
        </Link>

      </div>

    </main>
  )
}

export default Login