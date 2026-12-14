import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { lecciones } from '../data/lecciones'
import "../Styles/panelAprendiz.css"

function Panel() {
    const navigate = useNavigate()
    const [progreso, setProgreso] = useState([])
    const [codigo, setCodigo] = useState('')

    const token = localStorage.getItem('token')
    const usuarioGuardado = localStorage.getItem('usuario')

    let nombreUsuario = 'Aprendiz'
    let nivel = localStorage.getItem('nivel') || 'A1'

    if (usuarioGuardado) {
        try {
            const parsed = JSON.parse(usuarioGuardado)
            if (parsed && parsed.nombre) {
                nombreUsuario = parsed.nombre
                if (parsed.nivel_cefr) {
                    nivel = parsed.nivel_cefr
                }
            } else if (parsed) {
                nombreUsuario = String(parsed)
            }
        } catch {
            nombreUsuario = usuarioGuardado
        }
    }

    const inicial = nombreUsuario[0] ? nombreUsuario[0].toUpperCase() : 'A'

    async function consultar() {
        try {
            const respuesta = await fetch('http://localhost:7000/api/progreso', {
                headers: {
                    'Authorization': 'Bearer ' + token
                }
            })
            const datos = await respuesta.json()

            if (datos.respuesta) {
                setProgreso(datos.respuesta)
            } else {
                // Swal.fire({
                //     title: 'Error',
                //     text: datos.mensaje || 'No se pudo cargar el progreso',
                //     icon: 'error',
                //     confirmButtonText: 'Aceptar'
                // })
            }
        } catch (error) {
            console.log('Error al consultar progreso:', error)
        }
    }

    // Si no ha iniciado sesión va al login; si no tiene nivel, a la prueba de diagnóstico
    useEffect(() => {
        if (!token || !usuarioGuardado) {
            navigate('/login')
            return
        }

        try {
            const parsed = JSON.parse(usuarioGuardado)
            if (parsed && !parsed.nivel_cefr) {
                navigate('/diagnostico')
            }
        } catch {
            navigate('/login')
        }
    }, [])

    useEffect(() => {
        consultar()
    }, [])

    async function unirse() {
        if (codigo === '') {
            Swal.fire({
                title: 'Atención',
                text: 'Escriba el código del aula',
                icon: 'warning',
                confirmButtonText: 'Aceptar'
            })
            return
        }

        try {
            const respuesta = await fetch('http://localhost:7000/api/aulas/unirse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + token
                },
                body: JSON.stringify({
                    codigo: codigo
                })
            })
            const datos = await respuesta.json()

            Swal.fire({
                title: 'Inscripción en aula',
                text: datos.mensaje,
                icon: 'info',
                confirmButtonText: 'Aceptar'
            })
            setCodigo('')
        } catch (error) {
            console.log('Error al unirse al aula:', error)
            Swal.fire({
                title: 'Error',
                text: 'No se pudo conectar con el servidor',
                icon: 'error',
                confirmButtonText: 'Aceptar'
            })
        }
    }

    function buscarResultado(idLeccion) {
        for (let i = 0; i < progreso.length; i++) {
            if (progreso[i].leccion === idLeccion) {
                return progreso[i]
            }
        }
        return undefined
    }

    const completadas = lecciones.filter((leccion) => buscarResultado(leccion.id)).length
    const puntajeTotal = progreso.reduce((suma, item) => suma + (item.puntaje || 0), 0)

    return (
        <div className="panelAprendiz-wrapper">
            <section className="encabezado-panel">
                <span className="avatar">{inicial}</span>
                <div>
                    <span className="badge-sena">Nivel {nivel}</span>
                    <h1>Bienvenido, {nombreUsuario}</h1>
                    <p className="texto-suave mb-0">Su ruta personalizada de inglés técnico</p>
                </div>
            </section>

            <div className="estadisticas">
                <div className="estadistica">
                    <div className="icono">★</div>
                    <div className="valor">{puntajeTotal}</div>
                    <div className="rotulo">Puntos de aprendizaje</div>
                </div>
                <div className="estadistica">
                    <div className="icono">✔</div>
                    <div className="valor">{completadas}</div>
                    <div className="rotulo">Lecciones presentadas</div>
                </div>
                <div className="estadistica">
                    <div className="icono">◎</div>
                    <div className="valor">{nivel}</div>
                    <div className="rotulo">Nivel CEFR</div>
                </div>
            </div>

            <div className="rejilla-dos">
                <div className="card-sena">
                    <h3 className="card-sena-titulo">Inscripción en aula</h3>
                    <p className="card-sena-sub">Escriba el código que le dio su instructor.</p>
                    <input
                        className="form-control mb-3"
                        type="text"
                        placeholder="Por ejemplo ADSO331"
                        value={codigo}
                        onChange={(e) => setCodigo(e.target.value)}
                    />
                    <button type="button" className="btn-sena btn-sena-primario btn-ancho" onClick={unirse}>
                        Unirme al aula
                    </button>
                </div>

                <div>
                    <h3 className="card-sena-titulo mb-3">Lecciones</h3>
                    {lecciones.map((leccion) => {
                        const resultado = buscarResultado(leccion.id)
                        return (
                            <div className="leccion-tarjeta" key={leccion.id}>
                                <div>
                                    <div className="modulo">{leccion.modulo}</div>
                                    <div className="titulo">{leccion.titulo}</div>
                                    <span className={'estado' + (resultado ? ' completada' : '')}>
                                        {resultado ? 'Puntaje: ' + resultado.puntaje + ' de ' + resultado.total : 'Sin presentar'}
                                    </span>
                                </div>
                                <Link to={'/leccion/' + leccion.id} className="btn-sena btn-sena-primario">
                                    {resultado ? 'Repetir' : 'Iniciar'}
                                </Link>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Panel