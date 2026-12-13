// Sección de proceso: los pasos vienen de la tabla pasos_ruta
function Ruta({ lista }) {
    return (
        <section className="bloque">
            <span className="etiqueta-seccion">Process</span>
            <h2 className="titulo-seccion">Learning Journey</h2>
            <div className="row g-4">
                {lista.map((paso, indice) => (
                    <div className="col-6 col-lg-3" key={paso.id}>
                        <div className="paso">
                            <span className="icono-paso">{paso.icono}</span>
                            <em className="numero-paso">0{indice + 1}</em>
                            <p>{paso.titulo}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Ruta
