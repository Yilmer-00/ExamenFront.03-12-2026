
    import { useEffect } from 'react';
    import { useNavigate } from 'react-router-dom';

    import logo from '../assets/logo.jpg';
    import { useCarritoStore } from '../store/useCarritoStore.js';

    function Header() {
    const navigate = useNavigate();


    const totalUnidades = useCarritoStore((state) =>
        state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0)
    );

    useEffect(() => {
        document.title =
        totalUnidades > 0 ? `(${totalUnidades}) Market SENA` : 'Market SENA';
    }, [totalUnidades]);

    return (
        <header className="header">
        <div className="header__marca">
            <img src={logo} alt="Logo de Market SENA" className="header__logo" />
            <div>
            <h1 className="header__titulo">FrutiValle</h1>
            <p className="header__lema">Ahorra tiempo con un solo click</p>
            </div>
        </div>

        <button
            type="button"
            className="header__carrito"
            onClick={() => navigate('/compras')}
            aria-label={`Ver carrito, ${totalUnidades} productos`}
        > 🛒
        {/* muestra cuantas unidades lleva*/}
            {totalUnidades > 0 && (
            <span className="header__burbuja">{totalUnidades}</span>
            )}
        </button>
        </header>
    );
    }

    export default Header;
