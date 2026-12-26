
import { useState } from 'react'
import './App.css'

function App() {
  const [mensaje, setMensaje] = useState('')

  async function conectarBackend() {
    try {
      const respuesta = await fetch('/api/test')

      if (!respuesta.ok) {
        throw new Error('Error de conexión')
      }

      const datos = await respuesta.text()
      setMensaje(datos)

    } catch (error) {
      setMensaje('Error al conectar con el backend')
      console.error(error)
    }
  }

  return (
    <div>
      <h1>Handball Manager</h1>
      <h2>Proyecto TFG</h2>

      <button onClick={conectarBackend}>
        Conectar con el backend
      </button>

      <p>{mensaje}</p>
    </div>
  )
}

export default App
