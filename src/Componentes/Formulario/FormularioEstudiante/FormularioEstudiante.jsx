import { useState } from "react";
import Modal from "../../Modal/Modal";

import "./FormularioEstudiante.css"

export default function FormularioEstudiante() {
  const [nombre, setNombre] = useState("");
  const [email,setEmail] = useState("");
  const [localidad, setLocalidad] = useState("");

  const [especialidad, setEspecialidad] = useState("");
  const [conocimientos ,setConocimientos] = useState("");
  const [habilidades ,setHabilidades] = useState("");
  const [disponibilidad ,setDisponibilidad] = useState("");

  const [modal, setModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const estudiante = { nombre, email, localidad, especialidad, conocimientos, habilidades, disponibilidad };
    let lista = JSON.parse(localStorage.getItem("estudiantes")) || [];
    lista.push(estudiante);
    localStorage.setItem("estudiantes", JSON.stringify(lista));

    setNombre("");
    setEmail("");
    setLocalidad("");
    setEspecialidad("");
    setConocimientos("");
    setHabilidades("");
    setDisponibilidad("");

    setModal(true);
  };

  return (
    <div className="formulario_Estudiantes">

      <div className="form_info">
        <h2>SUBIR CURRÍCULUM:</h2>
        <p>Permite registrar datos académicos y habilidades para mostrarse ante empresas o instituciones. <br /> <br />

Objetivo: facilitar la inserción laboral y destacar el talento técnico.</p>
        <p className="parrafo_extra_estudiante">Registrá tu perfil técnico para acercarte a oportunidades laborales.</p>
      </div>

      <form className="llenar_form" onSubmit={handleSubmit}>

        <h3>Datos del estudiante</h3>

        <div>
          <label>Nombre y Apellido del estudiante:</label>
          <input
              type="text"
              placeholder="Juan Rosas"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
        </div>
        <div>
          <label>Correo Electronico:</label>
          <input
              type="email"
              placeholder="micorreo@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
        </div>
        <div>
          <label>Localidad</label>
          <input
              type="text"
              placeholder="villa madero"
              value={localidad}
              onChange={(e) => setLocalidad(e.target.value)}
              required
            />
        </div>

        <h3>Formacion tecnica</h3>

        <div>
          <label>Especialidad:</label>
          <input
            type="text"
            placeholder="Maestro Mayor de Obras"
            value={especialidad}
            onChange={(e) => setEspecialidad(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Conocimientos:</label>
          <textarea
            placeholder="Reparación de equipos informáticos"
            value={conocimientos}
            onChange={(e) => setConocimientos(e.target.value)}
            required
          ></textarea>
        </div>
        <div>
          <label>Habilidades Personales</label>

          <textarea
            placeholder="Compromiso, iniciativa, organización"
            value={habilidades}
            onChange={(e) => setHabilidades(e.target.value)}
            required
          ></textarea>
        </div>
        <div>
          <label>Disponibilidad:</label>
          <input
            type="text"
            placeholder="Toda la semana"
            value={disponibilidad}
            onChange={(e) => setDisponibilidad(e.target.value)}
            required
          />
        </div>

        <div className="form_btn_estudiante">
          <button className="btn_estudiante" type="submit">Guardar</button>
        </div>
          
      </form>

      {modal && (
        <Modal mensaje="Estudiante guardado correctamente" onClose={() => setModal(false)} />
      )}
    </div>
  );
}
