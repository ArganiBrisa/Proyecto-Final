import "./ListaEstudiantes.css"

export default function ListaEstudiantes() {
  const lista = JSON.parse(localStorage.getItem("estudiantes")) || [];
  return (
    <>
      <section className="lista_contenedor">
        <div className="titulo_lista_estudiantes">
          <h2>Lista de Estudiantes</h2>
        </div>

        {lista.length === 0 ? (
          <div className="no_hay_contenedor">
            <p className="no_hay">No hay estudiantes registrados.</p>
          </div>
        ) : (
          <>
          <div className="contenedor-estudiantes">
            {lista.map((e, i) => (
              <div key={i} className="estudiante">
                <section className="nombre_lista">
                  <h3>{e.nombre}</h3>
                </section>
                <div>
                  <label>Especialidad:</label>
                  <div>{e.especialidad}</div>
                </div>
                <div>
                  <label>Localidad:</label>
                  <div>{e.localidad}</div>
                </div>
                <div>
                  <label>Conocimiento:</label>
                  <div>{e.conocimientos}</div>
                </div>
                <div>
                  <label>Habilidades:</label>
                  <div>{e.habilidades}</div>
                </div>
                <div>
                  <label>Disponibilidad:
                  </label>
                  <div>{e.disponibilidad}</div>
                </div>
                <div>
                  <label>Correo:</label>
                  <div>{e.email}</div>
                </div>
              </div>
            ))}
          </div>
          </>
        )}
      </section>
    </>
  );
}
