import { useEffect, useState } from "react"
import "../Styles/PanelInstructor.css"
import { useNavigate } from "react-router-dom"

export default function PanelInstructor() {
    const [pestana, setPestana] = useState("aulas")
    const [aulas, setAulas] = useState([])
    const [personas, setPersonas] = useState([])
    const [invitaciones, setInvitaciones] = useState([])
    const [nombreAula, setNombreAula] = useState("")
    const [codigoAula, setCodigoAula] = useState("")
    const [usuario, setUsuario] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        const datosGuardados = localStorage.getItem("usuario")
        const token = localStorage.getItem("token")

        if (!token || !datosGuardados) {
            navigate("/login")
            return
        }

        const userObj = JSON.parse(datosGuardados)
        const rolUsuario = String(userObj.rol || "").toLowerCase()

        if (!rolUsuario.includes("instructor")) {
            navigate("/login")
            return
        }

        setUsuario(userObj)
    }, [navigate])

    const cerrarSesion = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("usuario")
        navigate("/login")
    }

    const nombreCompleto = usuario
        ? usuario.nombre + " " + usuario.apellidos
        : "Instructor"

    return (
        <div className="inst-layout">
            <header className="inst-navbar">
                <div className="inst-brand">
                    <div className="inst-logo-badge">SL</div>
                    <span className="inst-brand-title">
                        Seña<span>Lingua</span>
                    </span>
                    <span className="inst-role-pill">Instructor</span>
                </div>

                <div className="inst-user-actions">
                    <div className="inst-user-info">
                        <div className="inst-user-name">{nombreCompleto}</div>
                        <div className="inst-user-sub">{usuario ? usuario.correo : ""}</div>
                    </div>
                    <button
                        type="button"
                        className="inst-logout-btn"
                        onClick={cerrarSesion}
                    >
                        Log out
                    </button>
                </div>
            </header>

            <main className="inst-main">
                <section className="inst-hero">
                    <div>
                        <h1>Welcome, {usuario ? usuario.nombre : "Instructor"}</h1>
                        <p>
                            The classroom is empty for now. Create your first class to get started.
                        </p>
                    </div>
                    <button type="button" className="inst-primary-btn">
                        + New class
                    </button>
                </section>

                <section className="inst-stats-grid">
                    <div className="inst-stat-card">
                        <span className="inst-stat-label">Classes created</span>
                        <span className="inst-stat-value">{aulas.length}</span>
                    </div>
                    <div className="inst-stat-card">
                        <span className="inst-stat-label">People registered</span>
                        <span className="inst-stat-value">{personas.length}</span>
                    </div>
                    <div className="inst-stat-card">
                        <span className="inst-stat-label">Email invitations</span>
                        <span className="inst-stat-value">{invitaciones.length}</span>
                    </div>
                </section>

                <nav className="inst-tabs">
                    <button
                        type="button"
                        className={pestana === "aulas" ? "inst-tab active" : "inst-tab"}
                        onClick={() => setPestana("aulas")}
                    >
                        Classes
                    </button>
                    <button
                        type="button"
                        className={pestana === "personas" ? "inst-tab active" : "inst-tab"}
                        onClick={() => setPestana("personas")}
                    >
                        People
                    </button>
                    <button
                        type="button"
                        className={pestana === "invitaciones" ? "inst-tab active" : "inst-tab"}
                        onClick={() => setPestana("invitaciones")}
                    >
                        Email invitations
                    </button>
                </nav>

                {pestana === "aulas" && (
                    <section className="inst-content-grid">
                        <div className="inst-card">
                            <h2>Create class</h2>
                            <p className="inst-card-sub">
                                Add a new learning space.
                            </p>

                            <div className="inst-form">
                                <div>
                                    <label className="inst-label" htmlFor="nombre-aula">
                                        Class name
                                    </label>
                                    <input
                                        id="nombre-aula"
                                        className="inst-input"
                                        type="text"
                                        placeholder="e.g. English Level 1"
                                        value={nombreAula}
                                        onChange={(e) => setNombreAula(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="inst-label" htmlFor="codigo-aula">
                                        Class code (optional)
                                    </label>
                                    <input
                                        id="codigo-aula"
                                        className="inst-input"
                                        type="text"
                                        placeholder="e.g. 3312932"
                                        value={codigoAula}
                                        onChange={(e) => setCodigoAula(e.target.value)}
                                    />
                                </div>

                                <button type="button" className="inst-primary-btn">
                                    Save class
                                </button>
                            </div>
                        </div>

                        <div className="inst-card">
                            <h2>Your classes</h2>
                            <p className="inst-card-sub">You have not created any classes yet.</p>
                            <p className="inst-class-meta">The classroom is empty for now.</p>
                        </div>
                    </section>
                )}

                {pestana === "personas" && (
                    <div className="inst-card">
                        <h2>People</h2>
                        <p className="inst-card-sub">The classroom is empty for now.</p>
                    </div>
                )}

                {pestana === "invitaciones" && (
                    <div className="inst-card">
                        <h2>Email invitations</h2>
                        <p className="inst-card-sub">You have not sent any invitations yet.</p>
                    </div>
                )}
            </main>

            <footer className="inst-footer">
                <span>SeñaLingua</span> — Instructor Dashboard
            </footer>
        </div>
    )
}