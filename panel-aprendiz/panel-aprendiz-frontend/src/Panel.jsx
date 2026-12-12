import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2'
import { lecciones } from './data/lecciones'

function Panel() {
    const [progreso, setProgreso] = useState([])
    const [codigo, setCodigo] = useState('')

    let token = localStorage.getItem('token')
    let usuario = localStorage.getItem('usuario')
    let nivel = localStorage.getItem('nivel')

    // Consulta las lecciones que el aprendiz ya presentó
    async function consultar() {
        let respuesta = await fetch('http://localhost:3000/api/progreso', {
            headers: {
                'Authorization': 'Bearer ' + token
            }
        })
        let datos = await respuesta.json()

        if (datos.respuesta) {
            setProgreso(datos.respuesta)
        } else {
            Swal.fire({
                title: 'Error',
                text: datos.mensaje,
                icon: 'error',
                confirmButtonText: 'Aceptar'
            })
        }
    }

    useEffect(() => {
        consultar()
    }, [])

    // Se une al aula con el código que dio el instructor
    async function unirse() {
        let respuesta = await fetch('http://localhost:3000/api/aulas/unirse', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token
            },
            body: JSON.stringify({
                codigo: codigo
            })
        })
        let datos = await respuesta.json()
        Swal.fire({
            title: 'Inscripción en aula',
            text: datos.mensaje,
            icon: 'info',
            confirmButtonText: 'Aceptar'
        })
    }

    // Busca el resultado de una lección, si ya la presentó
    function buscarResultado(idLeccion) {
        return progreso.find((item) => item.leccion === idLeccion)
    }

    let completadas = lecciones.filter((leccion) => buscarResultado(leccion.id)).length
    let puntajeTotal = progreso.reduce((suma, item) => suma + item.puntaje, 0)

    return (
        <div>
            <section className="encabezado-panel">
                <span className="avatar">{usuario.charAt(0).toUpperCase()}</span>
                <div>
                    <span className="badge-sena">Nivel {nivel}</span>
                    <h1>Bienvenido, {usuario}</h1>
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
                    <input className="form-control mb-3" type="text" placeholder="Por ejemplo ADSO331" onChange={(e) => setCodigo(e.target.value)} />
                    <button type="button" className="btn-sena btn-sena-primario btn-ancho" onClick={unirse}>
                        Unirme al aula
                    </button>
                </div>

                <div>
                    <h3 className="card-sena-titulo mb-3">Lecciones</h3>
                    {lecciones.map((leccion) => {
                        let resultado = buscarResultado(leccion.id)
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