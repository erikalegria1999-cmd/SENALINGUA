import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AgregarUser() {
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [id_rol, setId_rol] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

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

    if (respuesta.ok) {
      navigate("/rol");
    }
  }

  return (
    <div>
      <h1>registrar usuario</h1>
      <div>
        <input placeholder="escribe nombre" onChange={(e) => setNombre(e.target.value)} />
        <input placeholder="escribe apellidos" onChange={(e) => setApellidos(e.target.value)} />
        <input placeholder="escribe tu correo" onChange={(e) => setCorreo(e.target.value)} />
        <input type="password" placeholder="escribe tu contraseña" onChange={(e) => setContraseña(e.target.value)} />
        <input placeholder="escribe el id del rol" onChange={(e) => setId_rol(e.target.value)} />
        <button onClick={guardarUsuario}>guardar</button>
      </div>
    </div>
  );
}

export default AgregarUser;
