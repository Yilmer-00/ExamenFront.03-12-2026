//importamos Oulet
import { Outlet } from 'react-router-dom';

//importamos los componetes 
import Navbar from '../components/Navbar.jsx'
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

//la estructura siempre va a mostrar los componentes
function Layout() {
  return (
    <div className="app">
      <Header />
      <Navbar />

      <main className="contenido">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
