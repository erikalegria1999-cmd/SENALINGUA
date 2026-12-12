// Sección de capacidades: las tarjetas vienen de la tabla capacidades
function Capacidades({ lista }) {
    return (
        <section className="bloque">
            <span className="etiqueta-seccion">Platform</span>
            <h2 className="titulo-seccion">Core Product Capabilities</h2>
            <div className="row g-4">
                {lista.map((capacidad) => (
                    <div className="col-md-6" key={capacidad.id}>
                        <article className={'tarjeta-capacidad tarjeta-' + capacidad.color}>
                            <div className="icono-capacidad">{capacidad.icono}</div>
                            <h3>{capacidad.titulo}</h3>
                            <p>{capacidad.descripcion}</p>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Capacidades
