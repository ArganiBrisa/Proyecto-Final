import { Link } from "react-router-dom";
import "./Opcion.css";

export default function Opcion() {
return (
    <>
    <section className="Opcion_contenedor" >
        <div className="Opcion">
            <div className="bienvenida">
                <h2>Tu puente entre educación y el laboral</h2>
                <p>Aquí podés encontrar empresas que buscan tu talento o descubrir estudiantes listos para aportar nuevas ideas. <br /> Elegí tu perfil y conectá con quienes te están buscando.</p>
            </div>
            <div className="opciones">
            <Link to="/form-estudiante">
                <button>Soy estudiante egresado</button>
            </Link>
            <Link to="/form-empresario">
                <button>Soy empresario</button>
            </Link>
            </div>
        </div>
    </section>
    </>
    );
}
