import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 translate="on" >Next Tech Network</h2>
        <ul>
          <li className="icono-cambiable">
            <NavLink to="/">
              <span className="icono">
                <i className="bi bi-house-door-fill normal"></i>
              </span>
            </NavLink>
          </li>

          <li className="icono-cambiable">
            <NavLink to="/ListaEstudiantes">
              <span className="icono">
                <i className="bi bi-person-fill normal"></i>
              </span>
            </NavLink>
          </li>

          <li className="icono-cambiable">
            <NavLink to="/ListaEmpresarios">
              <span className="icono">
                <i className="bi bi-briefcase-fill normal"></i>
              </span>
            </NavLink>
          </li>
        </ul>


    </nav>
  );
}
