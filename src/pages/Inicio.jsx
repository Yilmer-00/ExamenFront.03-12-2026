    //importamos UseNcvigate
    import { useNavigate } from 'react-router-dom';

    import bannerCatalogo from '../assets/banner-catalogo.svg';
    import bannerCompras from '../assets/banner-compras.svg';

    function Inicio() {
    const navigate = useNavigate();

    return (
        <div className="inicio">
        <h2 className="inicio__titulo">Bienvenido a Frutivalle</h2>
        <p className="inicio__texto">
            Lo mejor de Cali en un solo Click, Empezamos?
        </p>

        <div className="inicio__tarjetas">
            {/* Tarjeta de la Section 1  */}
            <article className="tarjeta-inicio">
            <img src={bannerCatalogo} alt="Vista previa del catálogo" />
            <h3>Vitrina</h3>
            {/* <p>Productos con fetch (FakeStoreAPI) y con Axios (DummyJSON).</p> */}
            <button
                type="button"
                className="btn btn--primario"
                onClick={() => navigate('/catalogo')}
            >
                Ver Vitrina
            </button>
            </article>

            {/* Tarjeta de la Section 2 */}
            <article className="tarjeta-inicio">
            <img src={bannerCompras} alt="Vista previa del carrito" />
            <h3>Mi Canasta</h3>
            <p>Mira tu canasta que te parece</p>
            <button
                type="button"
                className="btn btn--secundario"
                onClick={() => navigate('/compras')}
            >
                Ir al canasta
            </button>
            </article>
        </div>
        </div>
    );
    }

    export default Inicio;
