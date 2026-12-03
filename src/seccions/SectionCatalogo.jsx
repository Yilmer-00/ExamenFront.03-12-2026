//empezamos importado Nav y Outlet
import { NavLink, Outlet } from 'react-router-dom';
// se llama a la imagen de la portada
import banner from '../assets/portada.svg';

function SectionCatalogo() {
  return (
    <section className="seccion">
      {/* aqui se desplega la imagen*/}
      <img
        src={banner}
        alt="Portada de la canasta "
        className="seccion__banner"
      />
      {/* funciones de la canasta */}
      <div className="pestanas">
        <NavLink to="/catalogo" end className="pestanas__item">
          Cargados con fetch
        </NavLink>
        <NavLink to="/catalogo/axios" className="pestanas__item">
          Cargados con Axios
        </NavLink>
      </div>

      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;
