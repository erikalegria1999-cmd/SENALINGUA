import { useEffect, useState } from "react"
import { alertaError, alertaExito } from "../Components/Alerta"

export default function Register() {
    const [nombre, setNombre] = useState("")
    const [apellidos, setApellidos] = useState("")
    const [correo, setCorreo] = useState("")
    const [contraseña, setContraseña] = useState("")
    const [genero, setGenero] = useState("")
    const [id_rol, setId_rol] = useState("")
    const [fecha_registro, setFecha_registro] = useState("")
    const [roles, setRoles] = useState([])
    const [cargandoRoles, setCargandoRoles] = useState(true)
    const [cargado, setCargado] = useState(false)

    useEffect(() => {
        const obtenerRoles = async () => {
            try {
                const respuesta = await fetch("http://localhost:7000/roles/verRoles")
                const datos = await respuesta.json()

                if (respuesta.ok && Array.isArray(datos.resultado)) {
                    setRoles(datos.resultado)
                }
            } catch {
                alertaError(
                    "Error al cargar roles",
                    "No se pudieron cargar los roles desde el servidor"
                )
            } finally {
                setCargandoRoles(false)
            }
        }
        obtenerRoles()
    }, [])

    const manejarRegistro = async (e) => {
        e.preventDefault()

        if (!nombre || !apellidos || !correo || !contraseña || !genero || !id_rol) {
            await alertaError(
                "Campos incompletos",
                "Por favor completa todos los campos obligatorios"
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
                    id_rol: Number(id_rol),
                    fecha_registro
                })
            })
            const datos = await respuesta.json()

            if (!respuesta.ok) {
                await alertaError(
                    "No se pudo registrar",
                    datos.mensaje || "Revisa los datos e inténtalo de nuevo"
                )
            } else {
                await alertaExito(
                    "¡Registro exitoso!",
                    datos.mensaje || "Usuario registrado correctamente"
                )
                setNombre("")
                setApellidos("")
                setCorreo("")
                setContraseña("")
                setGenero("")
                setId_rol("")
                setFecha_registro("")
            }
        } catch {
            await alertaError(
                "Error de conexión",
                "No fue posible comunicarse con el servidor"
            )
        } finally {
            setCargado(false)
        }
    }

    return (
        <form className="auth-form" onSubmit={manejarRegistro}>
            <h2>Crear cuenta</h2>
            <p className="auth-subtitle">Regístrate para comenzar en SeñaLingua</p>

            <input
                className="auth-input"
                type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            <input
                className="auth-input"
                type="text"
                placeholder="Apellidos"
                value={apellidos}
                onChange={(e) => setApellidos(e.target.value)}
            />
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
            <select
                className="auth-select"
                value={genero}
                onChange={(e) => setGenero(e.target.value)}
            >
                <option value="">Selecciona tu género</option>
                <option value="masculino">Masculino</option>
                <option value="femenino">Femenino</option>
                <option value="otro">Otro</option>
            </select>
            <select
                className="auth-select"
                value={id_rol}
                onChange={(e) => setId_rol(e.target.value)}
                disabled={cargandoRoles}
            >
                <option value="">
                    {cargandoRoles ? "Cargando roles..." : "Selecciona un rol"}
                </option>
                {roles.map((rol) => (
                    <option key={rol.idrol} value={rol.idrol}>
                        {rol.nombrerol}
                    </option>
                ))}
            </select>
            
            <button className="auth-btn" type="submit" disabled={cargado}>
                {cargado ? "Registrando..." : "Registrarse"}
            </button>
        </form>
    )
}