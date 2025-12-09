import { Route, Routes, Link } from 'react-router-dom';
import './App.css';
import Principal from './Principal';
import Cursos from './Cursos';
import Perfil from './Perfil';
import Bartty from './Bartty';
function App() {
  return (
    <> 
      <div className='container'>
        
       
        <nav className="navbar navbar-expand-lg navbar-dark christmas-navbar">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              🎄 NAVIDAD EN BOLIVIA 
            </a>
          </div>
        </nav>

        
        <nav className="navbar navbar-expand-lg christmas-subnav">
          <div className="container-fluid">
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">

                <li className="nav-item">
                  <Link className="nav-link nav-text" to="/cursos">NAVIDAD BO</Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link nav-text" to="/perfil">DECORACIONES</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-text" to="/">ACERCA DE</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link nav-text" to="bartty">ANIMALES EN NAVIDAD</Link>
                </li>


              </ul>
            </div>
          </div>
        </nav>

      
        <Routes>
          <Route path='/' element={<Principal />} />
          <Route path='/cursos' element={<Cursos />} />
          <Route path='/perfil' element={<Perfil />} />
          <Route path='/bartty' element={<Bartty />} />
        </Routes>

      </div>
      <footer style={{
    width: "100%",
    background: "linear-gradient(120deg, #0f8a2d, #b30000)", // verde y rojo navideño
    color: "white",
    textAlign: "center",
    padding: "20px",
    borderTop: "4px solid gold",
    boxShadow: "0 -5px 15px rgba(0,0,0,0.3)",
    position: "relative",
    marginTop: "40px",
    borderRadius: "10px 10px 0 0"
}}>
  <p style={{ fontSize: "1rem", fontWeight: "bold", margin: "0" }}>
    🎄 Proyecto realizado por el estudiante: Cash Israel Gomez Blanco 2025 🎄
  </p>

  {/* Opcional: efecto nieve como en el carousel */}
  <div style={{
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundImage: 'url("https://i.imgur.com/9N4Uke8.png")', // nieve
      backgroundSize: "cover",
      opacity: 0.2,
      pointerEvents: "none",
      zIndex: 0
  }}></div>
</footer>

    </>
  );
}

export default App;

