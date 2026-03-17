const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const moment = require('moment');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Base de datos SQLite
const db = new sqlite3.Database('agua_guarico.db');

// Crear tablas
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS valvulas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    zona TEXT NOT NULL,
    latitud REAL,
    longitud REAL,
    estado TEXT DEFAULT 'cerrada',
    fecha_apertura DATE,
    fecha_cierre DATE,
    dias_sin_agua INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS historial (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    valvula_id INTEGER,
    accion TEXT,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (valvula_id) REFERENCES valvulas (id)
  )`);
});

// Zonas del Estado Guárico
const ZONAS_GUARICO = [
  'San Juan de los Morros', 'Calabozo', 'Tucupita', 'Zaraza', 
  'Camaguán', 'El Socorro', 'Las Mercedes', 'Lezama',
  'Piar', 'Ortíz', 'José Félix Ribas', 'José Tadeo Monagas'
];

// Rutas API
app.get('/api/valvulas', (req, res) => {
  const { zona, estado } = req.query;
  let sql = `SELECT *, 
    CASE 
      WHEN estado = 'abierta' THEN 0 
      WHEN fecha_cierre IS NOT NULL THEN julianday('now') - julianday(fecha_cierre)
      ELSE 0 
    END as dias_sin_agua_real
    FROM valvulas`;
  let params = [];

  if (zona) {
    sql += ' WHERE zona = ?';
    params.push(zona);
  }
  if (estado) {
    sql += params.length ? ' AND estado = ?' : ' WHERE estado = ?';
    params.push(estado);
  }

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/valvulas', (req, res) => {
  const { nombre, zona, latitud, longitud } = req.body;
  // CORRECCIÓN: Se agregaron comillas al SQL
  const sql = `INSERT INTO valvulas (nombre, zona, latitud, longitud) VALUES (?, ?, ?, ?)`;
  db.run(sql, [nombre, zona, latitud || null, longitud || null], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    
    // CORRECCIÓN: Se agregaron comillas al SQL
    db.run(`INSERT INTO historial (valvula_id, accion) VALUES (?, ?)`, 
      [this.lastID, 'Creada']);
    
    res.json({ id: this.lastID });
  });
});

app.put('/api/valvulas/:id/estado', (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;
  const fecha = estado === 'abierta' ? moment().format('YYYY-MM-DD') : null;
  const fecha_cierre = estado === 'cerrada' ? moment().format('YYYY-MM-DD') : null;

  const sql = `UPDATE valvulas SET 
    estado = ?, 
    fecha_apertura = CASE WHEN ? = 'abierta' THEN ? ELSE fecha_apertura END,
    fecha_cierre = CASE WHEN ? = 'cerrada' THEN ? ELSE fecha_cierre END
    WHERE id = ?`;

  db.run(sql, [estado, estado, fecha, estado, fecha_cierre, id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    
    // CORRECCIÓN: Se agregaron backticks y comillas
    db.run(`INSERT INTO historial (valvula_id, accion) VALUES (?, ?)`, 
      [id, `Estado cambiado a: ${estado}`]);
    
    res.json({ affectedRows: this.changes });
  });
});

app.get('/api/historial/:valvula_id', (req, res) => {
  const { valvula_id } = req.params;
  // CORRECCIÓN: Se agregaron comillas al SQL
  db.all(`SELECT * FROM historial WHERE valvula_id = ? ORDER BY fecha DESC LIMIT 50`, 
    [valvula_id], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
});

app.get('/api/zonas', (req, res) => {
  res.json(ZONAS_GUARICO);
});

app.get('/api/estadisticas', (req, res) => {
  db.get(`SELECT 
    COUNT(*) as total_valvulas,
    SUM(CASE WHEN estado = 'abierta' THEN 1 ELSE 0 END) as valvulas_abiertas,
    SUM(CASE WHEN estado = 'cerrada' THEN 1 ELSE 0 END) as valvulas_cerradas
    FROM valvulas`, (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(row);
    });
});

// Datos de ejemplo
app.get('/api/datos-ejemplo', (req, res) => {
  const ejemplos = ZONAS_GUARICO.slice(0, 8).map((zona, i) => ({
    // CORRECCIÓN: Se usaron backticks para el template string
    nombre: `Válvula Principal ${zona}`,
    zona,
    latitud: 9.341 + (Math.random() - 0.5) * 0.5,
    longitud: -67.361 + (Math.random() - 0.5) * 0.5,
    estado: ['abierta', 'cerrada'][Math.floor(Math.random() * 2)]
  }));

  ejemplos.forEach(ejemplo => {
    db.run(`INSERT OR IGNORE INTO valvulas (nombre, zona, latitud, longitud, estado) 
      VALUES (?, ?, ?, ?, ?)`, 
      [ejemplo.nombre, ejemplo.zona, ejemplo.latitud, ejemplo.longitud, ejemplo.estado]);
  });

  res.json({ message: 'Datos de ejemplo cargados' });
});

// Servir archivos estáticos del Frontend en producción
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
  });
}

app.listen(PORT, () => {
  // CORRECCIÓN: Se usaron backticks para el mensaje del puerto
  console.log(`🚰 Servidor AGUA GUÁRICO corriendo en puerto ${PORT}`);
});