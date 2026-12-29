import { Link } from 'react-router-dom'
import { useState } from 'react'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import hansen from '../assets/images/hansen.webp'
import '../styles/Login.css'

function Login() {
  const [mostrarPassword, setMostrarPassword] = useState(false)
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
          onSubmit={(e) => e.preventDefault()}
        >

          {/* Correo electrónico */}
          <div className="login-campo">
            <label htmlFor="email">Usuario o Correo electrónico</label>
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

        
  <label htmlFor="password">Contraseña</label>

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
      aria-label={mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
    >
      {mostrarPassword ? <EyeOff size={26} /> : <Eye size={26} />}
    </button>
  </div>
</div>

          {/* Botón de entrar */}
          <button type="submit" className="login-boton">
            <span>Entrar</span>
            <ArrowRight size={36} strokeWidth={2.5} />
          </button>

        </form>
        <Link to="/registro" className="login-registro">
  Crear cuenta
</Link>

      </div>

    </main>
  )
}

export default Login