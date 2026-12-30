import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/Login'
import Registro from './pages/Registro'
import Inicio from './pages/Inicio'
import Plantilla from './pages/Plantilla'

import RutaProtegida from './components/RutaProtegida.jsx'

import './App.css'

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Rutas públicas */}
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        {/* Rutas privadas */}
        <Route element={<RutaProtegida />}>

          <Route path="/inicio" element={<Inicio />} />
          <Route path="/plantilla" element={<Plantilla />} />

        </Route>

      </Routes>

    </BrowserRouter>
  )
}

export default App