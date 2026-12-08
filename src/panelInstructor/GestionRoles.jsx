import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function PanelInstructor() {
    const [roles, setRoles] = useState([]);
    const [nombrerol, setNombrerol] = useState("");

    const [usuarios, setUsuarios] = useState([]);
    const [nombre, setNombre] = useState("");
    const [apellidos, setApellidos] = useState("");
    const [correo, setCorreo] = useState("");
    const [contraseña, setContraseña] = useState("");
    const [id_rol, setId_rol] = useState("");

    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        traerRoles();
        traerUsuarios();
    }, []);

    // ================= ROLES =================
    async function traerRoles() {
        let respuesta = await fetch("http://localhost:7000/roles/verRol", {
            headers: { "Authorization": "Bearer " + token }
        });
        let datos = await respuesta.json();
        setRoles(datos.resultado || []);
    }

    async function guardarRol() {
        let respuesta = await fetch("http://localhost:7000/roles/registrarRol", {
            method: "POST",
            headers: {
                "content-type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                nombrerol: nombrerol
            })
        });
        let datos = await respuesta.json();
        alert(datos.mensaje);
        setNombrerol("");
        traerRoles();
    }

    function actualizarRol(id) {
        navigate("/editarRol/" + id);
    }

    async function eliminarRol(id) {
        let respuesta = await fetch("http://localhost:7000/roles/eliminarRol/" + id, {
            method: "DELETE",
            headers: { "Authorization": "Bearer " + token }
        });
        let mr = await respuesta.json();
        alert(mr.mensaje);
        traerRoles();
    }

    // ================= USUARIOS =================
    async function traerUsuarios() {
        let respuesta = await fetch("http://localhost:7000/usuario/verUsuario", {
            headers: { "Authorization": "Bearer " + token }
        });
        let datos = await respuesta.json();
        setUsuarios(datos.respuesta || []);
    }

    async function guardarUsuario() {
        let respuesta = await fetch("http://localhost:7000/usuario/registrarUsuario", {
            method: "POST",
            headers: {
                "content-type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                nombre: nombre,
                apellidos: apellidos,
                correo: correo,
                contraseña: contraseña,
                id_rol: id_rol
            })
        });
        let datos = await respuesta.json();
        alert(datos.mensaje);
        traerUsuarios();
    }

    function actualizarUsuario(id) {
        navigate("/actualizarUsuario/" + id);
    }

    async function eliminarUsuario(id) {
        let respuesta = await fetch("http://localhost:7000/usuario/eliminarUsuario/" + id, {
            method: "DELETE",
            headers: { "Authorization": "Bearer " + token }
        });
        let mr = await respuesta.json();
        alert(mr.mensaje);
        traerUsuarios();
    }

    return (
        <div>
            <h1>Roles</h1>
            <div>
                <input
                    placeholder="escribe nombre del rol"
                    value={nombrerol}
                    onChange={(e) => setNombrerol(e.target.value)}
                />
                <button onClick={guardarRol}>guardar</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>nombre rol</th>
                        <th>actualizar</th>
                        <th>eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    {roles.map((item) => (
                        <tr key={item.idrol}>
                            <td>{item.idrol}</td>
                            <td>{item.nombrerol}</td>
                            <td><button onClick={() => actualizarRol(item.idrol)}>actualizar</button></td>
                            <td><button onClick={() => eliminarRol(item.idrol)}>eliminar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h1>Usuario</h1>
            <div>
                <input placeholder="escribe nombre" onChange={(e) => setNombre(e.target.value)} />
                <input placeholder="escribe apellidos" onChange={(e) => setApellidos(e.target.value)} />
                <input placeholder="escribe tu correo" onChange={(e) => setCorreo(e.target.value)} />
                <input type="password" placeholder="escribe tu contraseña" onChange={(e) => setContraseña(e.target.value)} />
                <input placeholder="escribe el id del rol" onChange={(e) => setId_rol(e.target.value)} />
                <button onClick={guardarUsuario}>guardar</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>nombre</th>
                        <th>apellidos</th>
                        <th>correo</th>
                        <th>id rol</th>
                        <th>actualizar</th>
                        <th>eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map((item) => (
                        <tr key={item.idusuario}>
                            <td>{item.idusuario}</td>
                            <td>{item.nombre}</td>
                            <td>{item.apellidos}</td>
                            <td>{item.correo}</td>
                            <td>{item.id_rol}</td>
                            <td><button onClick={() => actualizarUsuario(item.idusuario)}>actualizar</button></td>
                            <td><button onClick={() => eliminarUsuario(item.idusuario)}>eliminar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default PanelInstructor;
