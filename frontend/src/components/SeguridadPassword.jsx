import zxcvbn from 'zxcvbn'
import '../styles/SeguridadPassword.css'

function SeguridadPassword({ password }) {

  if (!password) {
    return null
  }

  // Calcular fortaleza de la contraseña
  const resultado = zxcvbn(password)
  const nivel = resultado.score

 

  // Posiciones del balón
  const posiciones = [
    { x: 15, y: 25 },
    { x: 65, y: 15 },
    { x: 120, y: 20 },
    { x: 175, y: 15 },
    { x: 232, y: 20 }
  ]

  const posicion = posiciones[nivel]

  return (
    <div className={`seguridad-password nivel-${nivel}`}>

      {/* Jugada de balonmano */}
      <svg
        className="seguridad-jugada"
        viewBox="0 0 260 40"
        aria-hidden="true"
      >

        {/* Trayectoria del balón */}
        <path
          d="M15 25 Q40 5 65 15
             Q92 28 120 20
             Q148 8 175 15
             Q200 22 232 20"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="2"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />

        {/* Puntos de la trayectoria */}
        {posiciones.slice(0, 4).map((punto, index) => (
          <circle
            key={index}
            cx={punto.x}
            cy={punto.y}
            r="3.5"
            fill="white"
            stroke={index <= nivel ? 'currentColor' : '#CBD5E1'}
            strokeWidth="2"
          />
        ))}

        {/* Red de la portería */}
        <g
          stroke="#CBD5E1"
          strokeWidth="0.8"
          opacity="0.7"
        >
          <path d="M216 12 H248" />
          <path d="M216 18 H248" />
          <path d="M216 24 H248" />
          <path d="M216 30 H248" />

          <path d="M222 6 V34" />
          <path d="M228 6 V34" />
          <path d="M234 6 V34" />
          <path d="M240 6 V34" />
          <path d="M246 6 V34" />
        </g>

        {/* Estructura de la portería */}
        <path
          d="M213 35 V5 H251 V35"
          fill="none"
          stroke="#1026E9"
          strokeWidth="4"
        />

        {/* Franjas blancas de la portería */}
        <path
          d="M213 35 V5 H251 V35"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeDasharray="5 5"
        />

        {/* Balón de balonmano */}
        <g
          className="seguridad-balon"
          style={{
            transform: `translate(${posicion.x}px, ${posicion.y}px)`
          }}
        >

          {/* Base del balón */}
          <circle
            cx="0"
            cy="0"
            r="10"
            fill="currentColor"
            stroke="white"
            strokeWidth="1.5"
          />

          {/* Paneles del balón */}
          <g
            fill="none"
            stroke="white"
            strokeWidth="1"
            strokeLinejoin="round"
          >
            <path d="M0 -4 L4 -1 L3 4 L-3 4 L-4 -1 Z" />

            <path d="M0 -4 L0 -9" />
            <path d="M4 -1 L9 -3" />
            <path d="M3 4 L5 7" />
            <path d="M-3 4 L-5 7" />
            <path d="M-4 -1 L-9 -3" />
          </g>

        </g>

      </svg>

      {/* Categoría de seguridad */}
      {nivel === 4 && (
      <span className="seguridad-nivel">
    ¡GOL!
  </span>
      )}

    </div>
  )
}

export default SeguridadPassword