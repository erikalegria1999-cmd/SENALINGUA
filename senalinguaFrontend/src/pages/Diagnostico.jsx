import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'
import { diagnostico } from '../data/diagnostico'
import "../Styles/panelAprendiz.css"

function Diagnostico() {
    const navigate = useNavigate()

    const [paso, setPaso] = useState(0)
    const [aciertos, setAciertos] = useState(0)
    const [seleccion, setSeleccion] = useState(null)

    // Solo el aprendiz que aún no tiene nivel puede hacer la prueba
    useEffect(() => {
        const token = localStorage.getItem('token')
        const usuarioGuardado = localStorage.getItem('usuario')

        if (!token || !usuarioGuardado) {
            navigate('/login')
            return
        }

        const usuario = JSON.parse(usuarioGuardado)
        let rolTexto = ''
        if (usuario && usuario.rol) {
            rolTexto = String(usuario.rol).toLowerCase()
        }

        if (rolTexto.includes('instructor')) {
            navigate('/panel-instructor')
            return
        }

        if (usuario && usuario.nivel_cefr) {
            navigate('/panel-aprendiz')
        }
    }, [])

    const pregunta = diagnostico.preguntas[paso]
    const esUltima = paso + 1 === diagnostico.preguntas.length
    const porcentaje = Math.round((paso / diagnostico.preguntas.length) * 100)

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

        const nuevosAciertos = seleccion === pregunta.correcta ? aciertos + 1 : aciertos
        setAciertos(nuevosAciertos)
        setSeleccion(null)

        if (!esUltima) {
            setPaso(paso + 1)
            return
        }

        try {
            const token = localStorage.getItem('token')

            const respuesta = await fetch('http://localhost:7000/api/diagnostico', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + token
                },
                body: JSON.stringify({
                    puntaje: nuevosAciertos,
                    total: diagnostico.preguntas.length
                })
            })
            const datos = await respuesta.json()

            if (respuesta.status !== 200) {
                await Swal.fire({
                    title: 'Error',
                    text: datos.mensaje || 'No se pudo guardar el diagnóstico',
                    icon: 'error',
                    confirmButtonText: 'Aceptar'
                })
                return
            }

            // Guardamos el nivel en el usuario para que el panel lo muestre
            const usuario = JSON.parse(localStorage.getItem('usuario'))
            usuario.nivel_cefr = datos.nivel
            localStorage.setItem('usuario', JSON.stringify(usuario))

            await Swal.fire({
                title: '¡Diagnóstico terminado!',
                text: 'Obtuviste ' + nuevosAciertos + ' de ' + diagnostico.preguntas.length + '. Tu nivel es ' + datos.nivel,
                icon: 'success',
                confirmButtonText: 'Continuar'
            })
            navigate('/panel-aprendiz')
        } catch (error) {
            console.log('Error al guardar diagnóstico:', error)
            await Swal.fire({
                title: 'Error',
                text: 'No se pudo guardar el diagnóstico en el servidor',
                icon: 'error',
                confirmButtonText: 'Aceptar'
            })
        }
    }

    return (
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            <div className="encabezado-seccion" style={{ margin: '0 0 1.25rem' }}>
                <span className="badge-sena">{diagnostico.modulo}</span>
                <h2>{diagnostico.titulo}</h2>
            </div>

            <div className="progress barra-progreso">
                <div className="progress-bar" style={{ width: porcentaje + '%' }}></div>
            </div>

            <div className="pregunta-caja">
                <span className="badge-sena">Pregunta {paso + 1} de {diagnostico.preguntas.length}</span>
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

export default Diagnostico
