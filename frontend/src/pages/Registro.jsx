import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import { registrarUsuario } from '../services/authService'
import SeguridadPassword from '../components/SeguridadPassword'
import alex from '../assets/images/alex.webp'
import '../styles/Registro.css'

function Registro() {

  const navigate = useNavigate()

  // Estado de la contraseña
  const [password, setPassword] = useState('')

  // Estados para mostrar y ocultar las contraseñas
  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [mostrarConfirmarPassword, setMostrarConfirmarPassword] = useState(false)

  // Estados del registro
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [cargando, setCargando] = useState(false)

  // Gestionar el registro del usuario
  async function manejarRegistro(e) {
    e.preventDefault()

    if (cargando || mensaje) return

    setError('')
    setMensaje('')

    // Recoger los datos del formulario
    const formulario = e.currentTarget
    const datos = Object.fromEntries(new FormData(formulario))

    // Comprobar que las contraseñas coinciden
    if (datos.password !== datos.confirmarPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    try {
      setCargando(true)

      // Enviar los datos al backend
      const respuesta = await registrarUsuario(datos)

      // Mostrar mensaje de éxito
      setMensaje(respuesta)

      // Limpiar el formulario
      formulario.reset()
      setPassword('')

      // Ocultar las contraseñas
      setMostrarPassword(false)
      setMostrarConfirmarPassword(false)

      // Redirigir al inicio de sesión
      setTimeout(() => {
        navigate('/', { replace: true })
      }, 1500)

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
    <main className="registro">

      {/* Contenido del registro */}
      <div className="registro-contenido">

        <h1>Crear cuenta</h1>

        <form
          className="registro-formulario"
          onSubmit={manejarRegistro}
        >

          {/* Nombre de usuario */}
          <div className="registro-campo">

            <label htmlFor="nombreUsuario">
              Nombre de usuario
            </label>

            <input
              type="text"
              id="nombreUsuario"
              name="nombreUsuario"
              autoComplete="username"
              minLength={3}
              maxLength={30}
              required
            />

          </div>

          {/* Correo electrónico */}
          <div className="registro-campo">

            <label htmlFor="email">
              Correo electrónico
            </label>

            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              maxLength={100}
              required
            />

          </div>

          {/* Contraseña */}
          <div className="registro-campo">

            <label htmlFor="password">
              Contraseña
            </label>

            <div className="registro-password">

              <input
                type={mostrarPassword ? 'text' : 'password'}
                id="password"
                name="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={64}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="registro-ojo"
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

            {/* Indicador de seguridad con portería */}
            <SeguridadPassword password={password} />

          </div>

          {/* Confirmar contraseña */}
          <div className="registro-campo">

            <label htmlFor="confirmarPassword">
              Confirmar contraseña
            </label>

            <div className="registro-password">

              <input
                type={mostrarConfirmarPassword ? 'text' : 'password'}
                id="confirmarPassword"
                name="confirmarPassword"
                autoComplete="new-password"
                minLength={8}
                maxLength={64}
                required
              />

              <button
                type="button"
                className="registro-ojo"
                onClick={() =>
                  setMostrarConfirmarPassword(!mostrarConfirmarPassword)
                }
                aria-label={
                  mostrarConfirmarPassword
                    ? 'Ocultar confirmación'
                    : 'Mostrar confirmación'
                }
              >
                {mostrarConfirmarPassword
                  ? <EyeOff size={26} />
                  : <Eye size={26} />
                }
              </button>

            </div>

          </div>

          {/* Mensaje de error */}
          {error && (
            <p className="registro-error" role="alert">
              {error}
            </p>
          )}

          {/* Mensaje de éxito */}
          {mensaje && (
            <p className="registro-exito" role="status">
              {mensaje}
            </p>
          )}

          {/* Botón de registro */}
          <button
            type="submit"
            className="registro-boton"
            disabled={cargando || Boolean(mensaje)}
          >
            <span>
              {cargando
                ? 'Creando cuenta...'
                : mensaje
                  ? 'Cuenta creada'
                  : 'Crear cuenta'
              }
            </span>

            <ArrowRight size={36} strokeWidth={2.5} />
          </button>

        </form>

        {/* Volver al inicio de sesión */}
        <Link to="/" className="registro-login">
          Iniciar sesión
        </Link>

      </div>

      {/* Imagen de Álex Dujshebaev */}
      <div className="registro-imagen">
        <img src={alex} alt="Álex Dujshebaev" />
      </div>

    </main>
  )
}

export default Registro