
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { House, Users } from 'lucide-react'
import Inicio from './pages/Inicio'
import Plantilla from './pages/Plantilla'
import './App.css'

function App() {
  return (
    <BrowserRouter>

      <nav>
        <Link to="/">
          <House size={20} /> Inicio
        </Link>

        {' | '}

        <Link to="/plantilla">
          <Users size={20} /> Plantilla
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/plantilla" element={<Plantilla />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
