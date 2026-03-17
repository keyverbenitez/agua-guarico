import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AguaProvider } from './context/AguaContext';
import Dashboard from './pages/Dashboard';
import Valvulas from './pages/Valvulas';
import Navbar from './components/Navbar';
import NuevaValvula from './pages/NuevaValvula';
import Estadisticas from './pages/Estadisticas';
import './App.css';

// Asegúrate de que solo exista UNA función App
function App() {
  return (
    <AguaProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/valvulas" element={<Valvulas />} />
            {/* Las rutas de abajo darán error hasta que crees los archivos en /pages */}
            {<Route path="/nueva-valvula" element={<NuevaValvula />} />} 
            {<Route path="/estadisticas" element={<Estadisticas />} />}
          </Routes>
        </div>
      </Router>
    </AguaProvider>
  );
}

export default App;
