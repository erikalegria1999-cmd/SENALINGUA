// Sección principal: texto, botones y tarjeta de código
// Los botones llevan al panel del aprendiz (vite lo abre en el puerto 5173 por defecto)
const URL_PANEL = 'http://localhost:5173'

function Hero() {
    return (
        <section className="row align-items-center g-4 hero">
            <div className="col-lg-6">
                <span className="etiqueta-hero">Specialised Platform for Software Developers</span>
                <h1 className="titulo-hero">
                    Master Technical English
                    <span className="titulo-gradiente d-block">for Software Development</span>
                </h1>
                <p className="texto-hero">SENALingua helps ADSO apprentices build functional competence in technical English — reading documentation, interpreting error messages, collaborating in English-speaking teams, and performing in real software development contexts.</p>
                <div className="d-flex flex-wrap gap-3">
                    <a className="btn-sena btn-sena-primario" href={URL_PANEL}>Create Account</a>
                    <a className="btn-sena btn-sena-secundario" href={URL_PANEL}>Sign In</a>
                </div>
            </div>

            <div className="col-lg-6 position-relative">
                <div className="ventana-codigo">
                    <div className="barra-ventana">
                        <span className="punto punto-rojo"></span>
                        <span className="punto punto-amarillo"></span>
                        <span className="punto punto-verde"></span>
                        <span className="titulo-ventana">developer.js</span>
                    </div>
                    <pre className="codigo">
                        <span className="linea"><span className="cm">// SENALingua — your path to fluency</span></span>
                        <span className="linea"><span className="kw">const</span> developer = {'{'}</span>
                        <span className="linea">  name: <span className="str">"ADSO apprentice"</span>,</span>
                        <span className="linea">  skill: <span className="str">"technical English"</span>,</span>
                        <span className="linea">  context: <span className="str">"SENA"</span>,</span>
                        <span className="linea">  level: <span className="fn">upgrade</span>(<span className="str">"A1"</span>, <span className="str">"B1"</span>),</span>
                        <span className="linea">  speak: <span className="kw">async</span> () =&gt; <span className="kw">await</span> <span className="fn">practice</span>()</span>
                        <span className="linea">{'};'}</span>
                    </pre>
                </div>
                <span className="pildora-flotante pildora-arriba">🎯 Reading · Listening · Speaking · Writing</span>
                <span className="pildora-flotante pildora-abajo">📋 CEFR Diagnostic A1–B1</span>
            </div>
        </section>
    )
}

export default Hero
