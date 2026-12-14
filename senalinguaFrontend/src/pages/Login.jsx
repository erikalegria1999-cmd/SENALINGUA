import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { alertaError, alertaExito } from "../Components/Alerta"

export default function Login() {
    const [correo, setCorreo] = useState("")
    const [contraseña, setContraseña] = useState("")
    const [cargado, setCargado] = useState(false)
    const navigate = useNavigate()

    const manejoLogin = async () => {
        if (!correo || !contraseña) {
            await alertaError(
                "Missing fields",
                "Please enter your email and password"
            )
            return
        }

        setCargado(true)

        try {
            const respuesta = await fetch("http://localhost:7000/acceso/inicio", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ correo, contraseña })
            })

            const datos = await respuesta.json()

            if ((respuesta.status === 200 || respuesta.status === 201) && datos.token) {
                localStorage.setItem("token", datos.token)
                localStorage.setItem("usuario", JSON.stringify(datos.usuario))

                await alertaExito(
                    "Welcome!",
                    datos.mensaje || "Logged in successfully"
                )

                setCorreo("")
                setContraseña("")

                let rolTexto = ""
                if (datos.usuario && datos.usuario.rol) {
                    rolTexto = String(datos.usuario.rol).toLowerCase()
                }

                if (rolTexto.includes("instructor")) {
                    // El instructor entra directo a su dashboard
                    navigate("/panel-instructor")
                } else if (datos.usuario && datos.usuario.nivel_cefr) {
                    navigate("/panel-aprendiz")
                } else {
                    // El aprendiz sin nivel debe hacer primero la prueba de diagnóstico
                    navigate("/diagnostico")
                }
            } else {
                await alertaError(
                    "Sign-in error",
                    datos.mensaje || "Invalid credentials"
                )
            }
        } catch (error) {
            console.log("Error en login:", error)
            await alertaError(
                "Connection error",
                "Could not connect to the server"
            )
        } finally {
            setCargado(false)
        }
    }

    return (
        <div className="auth-form">
            <h2>Sign in</h2>
            <p className="auth-subtitle">Access your SeñaLingua account</p>

            <input
                className="auth-input"
                type="email"
                placeholder="Email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
            />
            <input
                className="auth-input"
                type="password"
                placeholder="Password"
                value={contraseña}
                onChange={(e) => setContraseña(e.target.value)}
            />

            <button
                className="auth-btn"
                type="button"
                disabled={cargado}
                onClick={manejoLogin}
            >
                {cargado ? "Signing in..." : "Sign in"}
            </button>
        </div>
    )
}