import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ActualizarUser() {
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [id_rol, setId_rol] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    traerUsuarioPorId();
  }, []);

  async function traerUsuarioPorId() {
    let respuesta = await fetch("http://localhost:7000/usuario/verUsuario/" + id, {
      headers: { "Authorization": "Bearer " + token }
    });
    let datos = await respuesta.json();
    // Ajusta datos.respuesta según cómo te responda tu backend
    if (datos.respuesta) {
      setNombre(datos.respuesta.nombre);
      setApellidos(datos.respuesta.apellidos);
      setCorreo(datos.respuesta.correo);
      setId_rol(datos.respuesta.id_rol);
    }
  }

  async function editarUsuario() {
    let respuesta = await fetch("http://localhost:7000/usuario/actualizarUsuario/" + id, {
      method: "PUT",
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

    if (respuesta.ok) {
      navigate("/rol");
    }
  }

  return (
    <div>
      <h1>actualizar usuario</h1>
      <div>
        <input value={nombre} placeholder="escribe nombre" onChange={(e) => setNombre(e.target.value)} />
        <input value={apellidos} placeholder="escribe apellidos" onChange={(e) => setApellidos(e.target.value)} />
        <input value={correo} placeholder="escribe tu correo" onChange={(e) => setCorreo(e.target.value)} />
        <input type="password" value={contraseña} placeholder="nueva contraseña" onChange={(e) => setContraseña(e.target.value)} />
        <input value={id_rol} placeholder="escribe el id del rol" onChange={(e) => setId_rol(e.target.value)} />
        <button onClick={editarUsuario}>actualizar</button>
      </div>
    </div>
  );
}

export default ActualizarUser;
