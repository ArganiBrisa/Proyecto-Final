import { BrowserRouter as Router,Routes,Route } from "react-router-dom";

import { Inicio } from "../Inicio/Inicio";
import ListaEmpresarios from "../Lista/ListaEmpresarios/ListaEmpresarios";
import ListaEstudiantes from "../Lista/ListaEstudiantes/ListaEstudiantes";
import NotFound from "./NotFound";

import FormularioEstudiante from "../Formulario/FormularioEstudiante/FormularioEstudiante";
import FormularioEmpresario from "../Formulario/FormularioEmpresario/FormularioEmpresario";

import Navbar from "./Navbar";

export const Routers = ()=>{
    return (
        <Router>
            <Navbar/>
            <Routes>
                <Route path="/" element={<Inicio/>}/>
                <Route path="/ListaEstudiantes" element={<ListaEstudiantes/>} />
                <Route path="/ListaEmpresarios" element={<ListaEmpresarios/>} />
                <Route path="*" element= {<NotFound/>} />
                {/*Rutas para formularios*/}
                <Route path="/form-estudiante" element={<FormularioEstudiante/>} />
                <Route path="/form-empresario" element={<FormularioEmpresario/>}/>

            </Routes>
        </Router> 
    )
}