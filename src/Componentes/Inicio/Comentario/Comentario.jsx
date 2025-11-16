import "./Comentario.css";

export default function Comentario(){
    return(
        <>
        <section className="comentario-form">
            <header className="principal_form">
                <h2>Queremos saber tu opinión :D</h2>
                <p>
                    Completá este formulario para compartir tus sugerencias, dudas o experiencias. Cada mensaje cuenta.
                </p>
            </header>
            <form action="https://formspree.io/f/xldpynjp" method="POST" noValidate className="formulario">
                <div className="nombre_form">
                    <label htmlFor="nombre">Nombres y Apellidos:</label>
                    <input name="Nombre y Apellido completo:" type="text" placeholder="Tu nombre completo" required autoComplete="name" />
                </div>

                <div>
                    <label htmlFor="Correo">Correo Electronico:</label>
                    <input type="email:" name="email" placeholder="micorreo@gmail.com" required autoComplete="email"/>
                </div>
                
                <div>
                <label htmlFor="nacimiento">Fecha de nacimiento:</label>
                <input id="nacimiento" name="Fecha de nacimiento:" type="date" required />
                </div>

                <div >
                <label htmlFor="comentario">Comentario:</label>
                <textarea className="comentario" name="comentario:" placeholder="Escribí tu mensaje…" maxLength="1000" required></textarea>
                </div>

                <div>
                <label className="aceptar_terminos">
                <input type="checkbox" name="acepto?" required/>
                <span>Acepto los términos y autorizo el envío del formulario.</span>
                </label>
                </div>

                <div className="form_btn">
                <button className="btn" type="submit">ENVIAR</button>
                </div>
            </form>
        </section>
        </>
    )
}