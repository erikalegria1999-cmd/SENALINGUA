import { useState } from "react"

export default function Login() {
    const [correo, setCorreo] = useState("")
    const [contraseña, setContraseña] = useState("")
    const [error, setError] = useState("")
    const [cargado, setCargado] = useState(false)
    const [mensaje, setMensaje] = useState("")

    const manejoLogin = async (e) => {
        e.preventDefault()
        setError("")
        setMensaje("")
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
                setMensaje(datos.mensaje || "Inicio de sesión exitoso")
                setCorreo("")
                setContraseña("")
            } else {
                setError(datos.mensaje || "Credenciales inválidas")
            }
        } catch {
            setError("Error de conexión con el servidor")
        } finally {
            setCargado(false)
        }
    }

    return (
        <form onSubmit={manejoLogin}>
            <input
                type="email"
                placeholder="Correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
            />
            <input
                type="password"
                placeholder="Contraseña"
                value={contraseña}
                onChange={(e) => setContraseña(e.target.value)}
            />

            <button type="submit" disabled={cargado}>
                {cargado ? "Ingresando..." : "Iniciar sesión"}
            </button>

            {error && <p>{error}</p>}
            {mensaje && <p>{mensaje}</p>}
        </form>
    )
}