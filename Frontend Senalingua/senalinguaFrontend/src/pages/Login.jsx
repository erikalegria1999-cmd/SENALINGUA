import { useState } from "react"
import { alertaError, alertaExito } from "../Components/Alerta"

export default function Login() {
    const [correo, setCorreo] = useState("")
    const [contraseña, setContraseña] = useState("")
    const [cargado, setCargado] = useState(false)

    const manejoLogin = async (e) => {
        e.preventDefault()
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

            if (respuesta.ok && datos.token) {
                localStorage.setItem("token", datos.token)
                localStorage.setItem("usuario", JSON.stringify(datos.usuario || correo))
                await alertaExito(
                    "¡Bienvenido!",
                    datos.mensaje || "Inicio de sesión exitoso"
                )
                setCorreo("")
                setContraseña("")
            } else {
                await alertaError(
                    "Error al iniciar sesión",
                    datos.mensaje || "Credenciales inválidas"
                )
            }
        } catch {
            await alertaError(
                "Error de conexión",
                "No fue posible conectar con el servidor"
            )
        } finally {
            setCargado(false)
        }
    }

    return (
        <form className="auth-form" onSubmit={manejoLogin}>
            <h2>Iniciar sesión</h2>
            <p className="auth-subtitle">Accede a tu cuenta de SeñaLingua</p>

            <input
                className="auth-input"
                type="email"
                placeholder="Correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
            />
            <input
                className="auth-input"
                type="password"
                placeholder="Contraseña"
                value={contraseña}
                onChange={(e) => setContraseña(e.target.value)}
            />

            <button className="auth-btn" type="submit" disabled={cargado}>
                {cargado ? "Ingresando..." : "Iniciar sesión"}
            </button>
        </form>
    )
}