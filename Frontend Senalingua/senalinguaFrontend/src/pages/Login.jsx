import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { alertaError, alertaExito } from "../Components/Alerta"

export default function Login() {
    const [correo, setCorreo] = useState("")
    const [contraseña, setContraseña] = useState("")
    const [cargado, setCargado] = useState(false)
    const navigate = useNavigate()

    const manejoLogin = async (e) => {
        e.preventDefault()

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

                const rolTexto = datos.usuario && datos.usuario.rol ? String(datos.usuario.rol).toLowerCase() : ""

                if (rolTexto.includes("instructor")) {
                    navigate("/panel-instructor")
                } else {
                    navigate("/panel-aprendiz")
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
        <form className="auth-form" onSubmit={manejoLogin}>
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

            <button className="auth-btn" type="submit" disabled={cargado}>
                {cargado ? "Signing in..." : "Sign in"}
            </button>
        </form>
    )
}