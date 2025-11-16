import Bienvenida from "./Bienvenida/Bienvenida";
import Opcion from "./Opcion/Opcion";
import Comentario from "./Comentario/Comentario";

import "./Inicio.css"

export function Inicio() {
  return (
    <>
      <Bienvenida/>
      <Opcion/> 
      <Comentario/>{/* sugerencias <Comentario/>*/}
      {/* agradecimiento
      contactos */}
    </>
  );
}
