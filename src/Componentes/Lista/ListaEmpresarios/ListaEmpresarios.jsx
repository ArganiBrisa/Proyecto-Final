import "./ListaEmpresarios.css"

export default function ListaEmpresarios() {
  const lista = JSON.parse(localStorage.getItem("empresarios")) || [];

  return (
    <>
      <section className="lista_contenedor_empresario">
        <div className="titulo_lista_empresarios">
          <h2>Lista de Empresarios</h2>
        </div>

        {lista.length === 0 ? (
          <div className="no_hay_contenedor_em">
            <p className="no_hay">No hay estudiantes registrados.</p>
          </div>
        ) : (
          <>
          <div className="contenedor-empresario">
            {lista.map((e, i) => (
              <section key={i} className="empresario">
                <article className="nombre_lista_empresario">
                  <h3>{e.perfil}</h3>
                </article>
                <article>
                  <label>Nombre:</label>
                  <p>{e.nombre}</p>
                </article>
                <article>
                  <label>Ubicacion:</label>
                  <p>{e.ubicacion}</p>
                </article>
                <article>
                  <label>Jornada:</label>
                  <p>{e.jornada}</p>
                </article>
                <article>
                  <label>Disponibilidad:
                  </label>
                  <p>{e.disponibilidad}</p>
                </article>
                <article>
                  <label>Trabajo:</label>
                  <p>{e.trabajo}</p>
                </article>
                <article>
                  <label>Salario:</label>
                  <p>{e.salario}</p>
                </article>
                <article>
                  <label>Contacto:</label>
                  <p>{e.contacto} </p>
                </article>
              </section>
            ))}
          </div>
          </>
        )}
      </section>
    </>
  )
}
