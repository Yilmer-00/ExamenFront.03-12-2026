    //importamos UseNcvigate y el use location
    import { useNavigate, useLocation } from "react-router-dom";
    
    //definimos los botones con sus rutas
    const BOTONES = [
    { texto: "Inicio", ruta: "/", exacta: true },
    { texto: "vitrina", ruta: "/catalogo", exacta: false },
    { texto: "Mi canasta",  ruta: "/compras", exacta: true },
    { texto: "Mi pedido", ruta: "/compras/resumen", exacta: true },
    ];


    function Navbar() {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const estaActivo = (boton) =>
        boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);
    //hacemos que todo lo definido anterior mente funcione
    
    return (
        <nav className="navbar" aria-label="Navegación principal">
        {BOTONES.map((boton) => (
            <button
            key={boton.ruta}
            type="button"
            className={`navbar__btn ${estaActivo(boton) ? "navbar__btn--activo" : ""}`}
            onClick={() => navigate(boton.ruta)}
            >
            <span aria-hidden="true">{boton.icono}</span> {boton.texto}
            </button>
        ))}
        </nav>
    );
    }

    export default Navbar;
