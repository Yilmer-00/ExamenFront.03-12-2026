  import { useState } from 'react'
  import { Routes, Route } from 'react-router-dom';
  import Layout from './layouts/Layout.jsx';

  import SectionCatalogo from './sections/SectionCatalogo.jsx';
  // import SectionCompras from './sections/SectionCompras.jsx';

  import Inicio from './pages/Inicio.jsx';
  import ProductosFetch from './pages/ProductosFetch.jsx';
  // import ProductosAxios from './pages/ProductosAxios.jsx';
  // import Carrito from './pages/Carrito.jsx';
  // import Resumen from './pages/Resumen.jsx';
  // import NoEncontrado from './pages/NoEncontrado.jsx';

  import './App.css'

  function App() {

    return (
      <Routes>
        {/* Ruta padre: el Layout siempre se ve; su Outlet cambia */}
        <Route path="/" element={<Layout />}>
          {/* index = lo que se muestra en "/" exactamente */}
          <Route index element={<Inicio />} />

          {/* ---------- SECTION 1: CATÁLOGO ---------- */}
          <Route path="catalogo" element={<SectionCatalogo />}>
            <Route index element={<ProductosFetch />} />
            <Route path="axios" element={<ProductosAxios />} />
          </Route>

          {/* ---------- SECTION 2: COMPRAS ---------- */}
          <Route path="compras" element={<SectionCompras />}>
            <Route index element={<Carrito />} />
            <Route path="resumen" element={<Resumen />} />
          </Route>

          {/* Cualquier otra URL que no exista */}
          <Route path="*" element={<NoEncontrado />} />
        </Route>
      </Routes>
    );
  }
  

  export default App;


