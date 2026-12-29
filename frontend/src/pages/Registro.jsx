import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import alex from '../assets/images/alex.webp'
import '../styles/Registro.css'

function Registro() {

  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [mostrarConfirmarPassword, setMostrarConfirmarPassword] = useState(false)

  return (
    <main className="registro">

      {/* Contenido del registro */}
      <div className="registro-contenido">

        <h1>Crear cuenta</h1>

        <form
          className="registro-formulario"
          onSubmit={(e) => e.preventDefault()}
        >

          {/* Nombre de usuario */}
          <div className="registro-campo">
            <label htmlFor="nombreUsuario">Nombre de usuario</label>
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
            <label htmlFor="email">Correo electrónico</label>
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
            <label htmlFor="password">Contraseña</label>

            <div className="registro-password">
              <input
                type={mostrarPassword ? 'text' : 'password'}
                id="password"
                name="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={64}
                required
              />

              <button
                type="button"
                className="registro-ojo"
                onClick={() => setMostrarPassword(!mostrarPassword)}
                aria-label={mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {mostrarPassword ? <EyeOff size={26} /> : <Eye size={26} />}
              </button>
            </div>
          </div>

          {/* Confirmar contraseña */}
          <div className="registro-campo">
            <label htmlFor="confirmarPassword">Confirmar contraseña</label>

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
                onClick={() => setMostrarConfirmarPassword(!mostrarConfirmarPassword)}
                aria-label={mostrarConfirmarPassword ? 'Ocultar confirmación' : 'Mostrar confirmación'}
              >
                {mostrarConfirmarPassword ? <EyeOff size={26} /> : <Eye size={26} />}
              </button>
            </div>
          </div>

          {/* Botón de registro */}
          <button type="submit" className="registro-boton">
            <span>Crear cuenta</span>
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