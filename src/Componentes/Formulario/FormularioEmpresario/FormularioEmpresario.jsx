import { useState } from "react";
import Modal from "../../Modal/Modal";

import "./FormularioEmpresario.css"

export default function FormularioEmpresario() {
  const [nombre, setNombre] = useState("");
  const [perfil, setPerfil] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [jornada, setJornada] = useState("");
  const [disponibilidad, setDisponibilidad] = useState("");
  const [trabajo, setTrabajo] = useState("");
  const [salario, setSalario] = useState("");
  const [contacto, setContacto] = useState("");

  const [modal, setModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const empresario = { nombre, perfil, ubicacion, disponibilidad, trabajo, salario, contacto, jornada};
    let lista = JSON.parse(localStorage.getItem("empresarios")) || [];
    lista.push(empresario);
    localStorage.setItem("empresarios", JSON.stringify(lista));

    setNombre("");
    setPerfil("");
    setUbicacion("");
    setJornada("");
    setDisponibilidad("");
    setTrabajo("");
    setSalario("");
    setContacto("")

    setModal(true);
  };

  return (
    <>
    <section className="formulario_empresarios">

      <form className="llenar_form_empresa" onSubmit={handleSubmit} >

        <h3>Informacion basica</h3>

        <div>
          <label>Nombre de la empresa o empresario</label>
          <input
            type="text"
            placeholder="Alicia/Generacion T"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Contacto</label>
          <input type="email" 
          placeholder="micorreo@gmail.com"
          value={contacto}
          onChange={(e)=> setContacto(e.target.value)}
          autoComplete="email"
          required
          />
        </div>

        <h3>Datos de ofertas de Trabajo</h3>

        <div>
          <label>Puesto/Perfil requerido</label>
          <input type="text"
          placeholder="Ejecutivo/a de cuentas y Marketing Digital"
          value={perfil}
          onChange={(e)=> setPerfil(e.target.value)}
          required
          />
        </div>

        <div>
          <label>Ubicacion Laboral</label>
          <input type="text" 
          placeholder="La matanza"
          value={ubicacion}
          onChange={(e)=> setUbicacion(e.target.value)}
          required
          />
        </div>

        <div>
          <label>Tipo de Jornada</label>
          <select
            value={jornada}
            onChange={(e) => setJornada(e.target.value)}
          >
            <option value="">Seleccionar</option>
            <option value="completa">Completa</option>
            <option value="media">Media</option>
            <option value="temporal">Temporal</option>
          </select>
        </div>

        <div>
          <label>Modalidad de trabajo</label>
          <select
            value={trabajo}
            onChange={(e) => setTrabajo(e.target.value)}
          >
            <option value="">Seleccionar</option>
            <option value="Presencial">Presencial</option>
            <option value="Remoto">Remoto</option>
            <option value="Hibrido">Hibrido</option>
          </select>
        </div>

        <div>
          <label>Disponibilidad requerida</label>
          <input type="text" 
          placeholder="Fines de semana"
          value={disponibilidad}
          onChange={(e)=> setDisponibilidad(e.target.value)}
          required
          />
        </div>

        <div>
          <label>Salario</label>
          <input type="number" 
          placeholder="5000"
          value={salario}
          onChange={(e)=> setSalario(e.target.value)}
          required
          />
        </div>

        <div className="form_btn_empre" >
          <button type="submit" className="btn_empre" >Guardar</button>
        </div>

      </form>

      <div className="form_info_empresa">
        <h2>Publicar Oportunidad Educativa/Laboral:</h2>
        <p>Espacio donde las empresas pueden ofrecer puestos, pasantías o colaboraciones. <br /> <br /> Objetivo: conectar a empleadores con perfiles educativos calificados.</p>
        <p className="parrafo_extra">Publicá vacantes o pasantías y encontrá perfiles técnicos adecuados.</p>
      </div>

      {modal && (
        <Modal mensaje="Empresario guardado correctamente" onClose={() => setModal(false)} />
      )}
    </section>
    </>
  );
}
