import { useEffect, useState } from "react"

export default function Register() {
    const [nombre, setNombre] = useState("")
    const [apellidos, setApellidos] = useState("")
    const [correo, setCorreo] = useState("")
    const [contraseña, setContraseña] = useState("")
    const [id_rol, setId_rol] = useState("")
    const [fecha_registro, setFecha_registro] = useState("")
    const [roles, setRoles] = useState([])
    const [cargandoRoles, setCargandoRoles] = useState(true)
    const [error, setError] = useState("")
    const [cargado, setCargado] = useState(false)
    const [mensaje, setMensaje] = useState("")

    useEffect(() => {
        const obtenerRoles = async () => {
            try {
                const token = localStorage.getItem("token")
                const headers = {}
                if (token) {
                    headers.Authorization = `Bearer ${token}`
                }

                const respuesta = await fetch("http://localhost:7000/roles/verComida", {
                    headers
                })
                const datos = await respuesta.json()

                if (respuesta.ok && Array.isArray(datos.resultado)) {
                    setRoles(datos.resultado)
                } else {
                    setError(datos.mensaje || "No se pudieron cargar los roles")
                }
            } catch {
                setError("Error al cargar los roles desde el servidor")
            } finally {
                setCargandoRoles(false)
            }
        }

        obtenerRoles()
    }, [])

    const manejarRegistro = async (e) => {
        e.preventDefault()
        setMensaje("")
        setError("")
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
                    id_rol: Number(id_rol),
                    fecha_registro
                })
            })

            const datos = await respuesta.json()

            if (!respuesta.ok) {
                setError(datos.mensaje || "No se pudo completar el registro")
            } else {
                setMensaje(datos.mensaje || "Usuario registrado correctamente")
                setNombre("")
                setApellidos("")
                setCorreo("")
                setContraseña("")
                setId_rol("")
                setFecha_registro("")
            }
        } catch {
            setError("Error de conexión con el servidor")
        } finally {
            setCargado(false)
        }
    }

    return (
        <form onSubmit={manejarRegistro}>
            <input
                type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            <input
                type="text"
                placeholder="Apellidos"
                value={apellidos}
                onChange={(e) => setApellidos(e.target.value)}
            />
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

            <select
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

            <input
                type="date"
                value={fecha_registro}
                onChange={(e) => setFecha_registro(e.target.value)}
            />

            <button type="submit" disabled={cargado}>
                {cargado ? "Registrando..." : "Registrarse"}
            </button>

            {error && <p>{error}</p>}
            {mensaje && <p>{mensaje}</p>}
        </form>
    )
}