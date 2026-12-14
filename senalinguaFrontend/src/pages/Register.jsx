import { useEffect, useState } from "react"
import { alertaError, alertaExito } from "../Components/Alerta"

export default function Register() {
    const [nombre, setNombre] = useState("")
    const [apellidos, setApellidos] = useState("")
    const [correo, setCorreo] = useState("")
    const [contraseña, setContraseña] = useState("")
    const [genero, setGenero] = useState("")
    const [id_rol, setId_rol] = useState("")
    const [roles, setRoles] = useState([])
    const [cargandoRoles, setCargandoRoles] = useState(true)
    const [cargado, setCargado] = useState(false)

    useEffect(() => {
        const obtenerRoles = async () => {
            try {
                const respuesta = await fetch("http://localhost:7000/roles/verRoles")
                const datos = await respuesta.json()

                if (datos.resultado) {
                    setRoles(datos.resultado)
                }
            } catch (error) {
                console.log("Error cargando roles:", error)
                alertaError(
                    "Error loading roles",
                    "Could not load roles from the server"
                )
            } finally {
                setCargandoRoles(false)
            }
        }
        obtenerRoles()
    }, [])

    const manejarRegistro = async () => {
        if (!nombre || !apellidos || !correo || !contraseña || !genero || !id_rol) {
            await alertaError(
                "Incomplete fields",
                "Please fill in all required fields"
            )
            return
        }

        setCargado(true)
        try {
            const respuesta = await fetch("http://localhost:7000/usuario/registrarUsuario", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nombre,
                    apellidos,
                    correo,
                    contraseña,
                    genero,
                    id_rol: Number(id_rol)
                })
            })
            const datos = await respuesta.json()

            if (respuesta.status === 201 || respuesta.status === 200) {
                await alertaExito(
                    "Registration successful!",
                    datos.mensaje || "User registered successfully"
                )
                setNombre("")
                setApellidos("")
                setCorreo("")
                setContraseña("")
                setGenero("")
                setId_rol("")
            } else {
                await alertaError(
                    "Registration failed",
                    datos.mensaje || "Check your details and try again"
                )
            }
        } catch (error) {
            console.log("Error en registro:", error)
            await alertaError(
                "Connection error",
                "Could not communicate with the server"
            )
        } finally {
            setCargado(false)
        }
    }

    let textoOpcionRol = "Select a role"
    if (cargandoRoles) {
        textoOpcionRol = "Loading roles..."
    }

    let textoBoton = "Sign up"
    if (cargado) {
        textoBoton = "Signing up..."
    }

    return (
        <div className="auth-form">
            <h2>Create account</h2>
            <p className="auth-subtitle">Sign up to get started on SeñaLingua</p>

            <input
                className="auth-input"
                type="text"
                placeholder="First name"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            <input
                className="auth-input"
                type="text"
                placeholder="Last name"
                value={apellidos}
                onChange={(e) => setApellidos(e.target.value)}
            />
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
            <select
                className="auth-select"
                value={genero}
                onChange={(e) => setGenero(e.target.value)}
            >
                <option value="">Select your gender</option>
                <option value="masculino">Male</option>
                <option value="femenino">Female</option>
                <option value="otro">Other</option>
            </select>
            <select
                className="auth-select"
                value={id_rol}
                onChange={(e) => setId_rol(e.target.value)}
                disabled={cargandoRoles}
            >
                <option value="">{textoOpcionRol}</option>
                {roles.map((rol) => (
                    <option key={rol.idrol} value={rol.idrol}>
                        {rol.nombrerol}
                    </option>
                ))}
            </select>

            <button
                className="auth-btn"
                type="button"
                disabled={cargado}
                onClick={manejarRegistro}
            >
                {textoBoton}
            </button>
        </div>
    )
}