import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import Capacidades from './components/Capacidades'
import Ruta from './components/Ruta'
import PiePagina from './components/PiePagina'

function App() {
    const [capacidades, setCapacidades] = useState([])
    const [pasos, setPasos] = useState([])
    const [terminos, setTerminos] = useState([])

    // Consulta el contenido de la portada en la API
    async function consultar() {
        let respuestaCapacidades = await fetch('http://localhost:3001/api/capacidades')
        let datosCapacidades = await respuestaCapacidades.json()
        setCapacidades(datosCapacidades.respuesta)

        let respuestaPasos = await fetch('http://localhost:3001/api/pasos')
        let datosPasos = await respuestaPasos.json()
        setPasos(datosPasos.respuesta)

        let respuestaTerminos = await fetch('http://localhost:3001/api/terminos')
        let datosTerminos = await respuestaTerminos.json()
        setTerminos(datosTerminos.respuesta)
    }

    useEffect(() => {
        consultar()
    }, [])

    return (
        <div>
            <div className="ambient" aria-hidden="true"></div>

            <header className="global-header">
                <div className="header-container">
                    <span className="logo-brand">
                        <span className="logo-mark">{'</>'}</span>
                        <span><span className="corchete">&lt;</span>SENA<span className="logo-accent">Lingua</span><span className="corchete">/&gt;</span></span>
                    </span>
                    <nav className="nav-acciones">
                        <span className="pildora d-none d-md-inline-flex">ADSO · Technical English</span>
                        <span className="pildora pildora-neutra">🇬🇧 English (UK)</span>
                    </nav>
                </div>
            </header>

            <main className="app-root">
                <Hero />

                <div className="cinta" aria-hidden="true">
                    {terminos.map((termino) => (
                        <span className={'termino termino-' + termino.tipo} key={termino.id}>{termino.texto}</span>
                    ))}
                </div>

                <section className="bloque">
                    <div className="caja-contexto">
                        <h2>Built for the Software Development Ecosystem</h2>
                        <p>Many ADSO apprentices struggle to understand technical documentation, system messages, APIs, and professional communication in English. SENALingua is not a general language application — it is an EdTech platform that connects linguistic learning with technical performance in software development scenarios.</p>
                    </div>
                </section>

                <Capacidades lista={capacidades} />
                <Ruta lista={pasos} />
            </main>

            <PiePagina />
        </div>
    )
}

export default App
