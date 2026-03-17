import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaTint, FaChartLine, FaPlusCircle, FaHome } from 'react-icons/fa';
import Logo from '../assets/logo-agua-guarico.jpg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          <img src={Logo} alt="Logo" className="nav-logo-img" />
          <span>AGUA <strong>GUÁRICO</strong></span>
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <Link to="/" className={`nav-links ${isActive('/')}`} onClick={toggleMenu}>
              <FaHome /> Inicio
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/valvulas" className={`nav-links ${isActive('/valvulas')}`} onClick={toggleMenu}>
              <FaTint /> Válvulas
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/nueva-valvula" className={`nav-links ${isActive('/nueva-valvula')}`} onClick={toggleMenu}>
              <FaPlusCircle /> Nueva
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/estadisticas" className={`nav-links ${isActive('/estadisticas')}`} onClick={toggleMenu}>
              <FaChartLine /> Reportes
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;