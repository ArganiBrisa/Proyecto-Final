import "./Bienvenida.css";

export default function Bienvenida(){
    return(
        <>
        <section className="Bienvenida_contenedor">
            <article className="bienvenida_titulo">
                <h1>Next Tech Network<br /> Prototipo Interactivo</h1>
            </article>
            <article className="bienvenida_p">
                <p className="visible_bienvenida">"Una red que impulsa el crecimiento profesional conectando a estudiantes con empresas mediante perfiles digitales y ofertas de trabajo."</p>
                <p className="invisible_bienvenida">"Una red que une a estudiantes y empresas mediante perfiles y empleos."</p>
            </article>
            
            
        </section>
        </>
    )
}