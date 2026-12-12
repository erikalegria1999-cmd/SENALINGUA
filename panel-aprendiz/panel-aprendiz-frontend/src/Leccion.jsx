import { useState } from 'react'
import Swal from 'sweetalert2'
import { useParams, useNavigate } from 'react-router-dom'
import { buscarLeccion } from './data/lecciones'

function Leccion() {
    const { id } = useParams()
    const navigate = useNavigate()
    const leccion = buscarLeccion(id)

    const [paso, setPaso] = useState(0)
    const [aciertos, setAciertos] = useState(0)
    const [seleccion, setSeleccion] = useState(null)

    if (!leccion) {
        return <p>La lección no existe.</p>
    }

    let pregunta = leccion.preguntas[paso]
    let esUltima = paso + 1 === leccion.preguntas.length
    let porcentaje = Math.round((paso / leccion.preguntas.length) * 100)

    // Revisa la respuesta y avanza; al final guarda el progreso en la API
    async function siguiente() {
        if (seleccion === null) {
            Swal.fire({
                title: 'Atención',
                text: 'Seleccione una opción',
                icon: 'warning',
                confirmButtonText: 'Aceptar'
            })
            return
        }

        let nuevosAciertos = seleccion === pregunta.correcta ? aciertos + 1 : aciertos
        setAciertos(nuevosAciertos)
        setSeleccion(null)

        if (!esUltima) {
            setPaso(paso + 1)
            return
        }

        await fetch('http://localhost:3000/api/progreso', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            },
            body: JSON.stringify({
                leccion: leccion.id,
                puntaje: nuevosAciertos,
                total: leccion.preguntas.length
            })
        })

        await Swal.fire({
            title: '¡Lección terminada!',
            text: 'Obtuviste ' + nuevosAciertos + ' de ' + leccion.preguntas.length,
            icon: 'success',
            confirmButtonText: 'Continuar'
        })
        navigate('/')
    }

    return (
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            <div className="encabezado-seccion" style={{ margin: '0 0 1.25rem' }}>
                <span className="badge-sena">{leccion.modulo}</span>
                <h2>{leccion.titulo}</h2>
            </div>

            <div className="progress barra-progreso">
                <div className="progress-bar" style={{ width: porcentaje + '%' }}></div>
            </div>

            <div className="pregunta-caja">
                <span className="badge-sena">Pregunta {paso + 1} de {leccion.preguntas.length}</span>
                <p className="enunciado">{pregunta.pregunta}</p>

                {pregunta.opciones.map((opcion, indice) => (
                    <label
                        key={indice}
                        className={'opcion d-block' + (seleccion === indice ? ' seleccionada' : '')}
                    >
                        <input
                            type="radio"
                            name="respuesta"
                            className="me-2"
                            checked={seleccion === indice}
                            onChange={() => setSeleccion(indice)}
                        />
                        {opcion}
                    </label>
                ))}

                <button type="button" className="btn-sena btn-sena-primario mt-3" onClick={siguiente}>
                    {esUltima ? 'Terminar' : 'Siguiente'}
                </button>
            </div>
        </div>
    )
}

export default Leccion