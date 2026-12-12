import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Swal from 'sweetalert2'
import Panel from './Panel'
import Leccion from './Leccion'
import PiePagina from './components/PiePagina'

function App() {
    const [listo, setListo] = useState(false)
    const [mensaje, setMensaje] = useState('')

    // Al abrir la página inicia sesión con el aprendiz de prueba (no hay pantalla de login)
    async function login() {
        let respuesta = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                correo: 'aprendiz@senalingua.test',
                password: 'aprendiz123'
            })
        })
        let resp = await respuesta.json()

        if (resp.token) {
            localStorage.setItem('token', resp.token)
            localStorage.setItem('usuario', resp.usuario)
            localStorage.setItem('nivel', resp.nivel)
            setListo(true)
        } else {
            setMensaje(resp.mensaje)
            Swal.fire({
                title: 'No se pudo iniciar sesión',
                text: resp.mensaje,
                icon: 'error',
                confirmButtonText: 'Aceptar'
            })
        }
    }

    useEffect(() => {
        login()
    }, [])

    return (
        <BrowserRouter>
            <div className="ambient" aria-hidden="true"></div>

            <header className="global-header">
                <div className="header-container">
                    <Link to="/" className="logo-brand">
                        <span className="logo-mark">{'</>'}</span>
                        <span>SENA<span className="logo-accent">Lingua</span></span>
                    </Link>
                    <nav className="nav-links">
                        <Link to="/" className="nav-link activo">Mi ruta</Link>
                        <span className="nombre-usuario">{localStorage.getItem('usuario')}</span>
                    </nav>
                </div>
            </header>

            <main className="app-root">
                {listo ? (
                    <Routes>
                        <Route path="/" element={<Panel />} />
                        <Route path="/leccion/:id" element={<Leccion />} />
                    </Routes>
                ) : (
                    <p>{mensaje || 'Cargando...'}</p>
                )}
            </main>

            <PiePagina />
        </BrowserRouter>
    )
}

export default App