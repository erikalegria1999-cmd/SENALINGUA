import { Link, useNavigate } from "react-router-dom";

function Menu() {
  const navigate = useNavigate();
  const nombre = localStorage.getItem("nombre");

  function cerrarSesion() {
    localStorage.removeItem("token");
    localStorage.removeItem("nombre");
    localStorage.removeItem("usuario");
    navigate("/login");
  }

  return (
    <nav>
      <div>
        <Link to="/rol">SenaLingua</Link>
      </div>

      <div>
        <div>
          <span>{nombre || "Instructor"}</span>
          <button onClick={cerrarSesion}>Cerrar sesión</button>
        </div>
      </div>
    </nav>
  );
}

export default Menu;
