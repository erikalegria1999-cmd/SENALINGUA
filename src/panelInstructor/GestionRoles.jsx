import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function PanelInstructor() {
    const [usuarios, setUsuarios] = useState([]);
    
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        traerUsuarios();
    }, []);

    async function traerUsuarios() {
        let respuesta = await fetch("http://localhost:7000/usuario/verUsuario", {
            headers: { "Authorization": "Bearer " + token }
        });
        let datos = await respuesta.json();
        console.log(datos);
        setUsuarios(datos.respuesta || []);
    }

    function agregarUsuario(){
        navigate("/nuevoUser");
    }

    function ActualizarUser(id) {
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

            <h1>Usuarios</h1>
            <div>
                <button onClick={agregarUsuario}>AGREGAR APRENDIZ</button>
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
                            <td><button onClick={() => ActualizarUser(item.idusuario)}>actualizar</button></td>
                            <td><button onClick={() => eliminarUsuario(item.idusuario)}>eliminar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default PanelInstructor;
