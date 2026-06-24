import { engine } from 'express-handlebars';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3004;

// ── Motor de plantillas Handlebars ─────────────────────────────────────────
// engine() configura Handlebars con:
//   defaultLayout: qué layout usar por defecto ('main' → views/layouts/main.handlebars)
//   partialsDir:   dónde buscar los parciales (navbar, footer)
//   helpers:       funciones personalizadas que se pueden usar en las vistas

app.engine('handlebars', engine({
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views/layouts'),
  partialsDir: path.join(__dirname, 'views/partials'),
  helpers: {
    // Helper "mayusculas": convierte texto a mayúsculas
    // Uso en vista: {{mayusculas nombre}}
    mayusculas: (str) => (str ? String(str).toUpperCase() : '')
  }
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// ── Archivos estáticos (CSS, imágenes) ────────────────────────────────────
// Express sirve automáticamente los archivos de la carpeta "public"
// Ejemplo: public/css/style.css → accesible como /css/style.css
app.use(express.static(path.join(__dirname, 'public')));

// ── Body parser: leer datos enviados por formularios HTML (POST) ──────────
app.use(express.urlencoded({ extended: false }));

// ── Datos del negocio ─────────────────────────────────────────────────────
const tienda    = 'MiniShop';
const bienvenida = '¡Descubre nuestra colección de temporada!';

const productos = [
  { nombre: 'Camiseta Básica',     precio: 15, disponible: true,  imagen: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=400' },
  { nombre: 'Pantalón Jeans',      precio: 30, disponible: false, imagen: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400' },
  { nombre: 'Zapatos Deportivos',  precio: 50, disponible: true,  imagen: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
  { nombre: 'Chaqueta de Cuero',   precio: 80, disponible: true,  imagen: 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=400' },
  { nombre: 'Gorra Clásica',       precio: 12, disponible: true,  imagen: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400' },
  { nombre: 'Bolso de Mano',       precio: 45, disponible: false, imagen: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400' },
  { nombre: 'Reloj Digital',       precio: 60, disponible: true,  imagen: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
  { nombre: 'Bufanda de Lana',     precio: 18, disponible: true,  imagen: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400' },
  { nombre: 'Sudadera Hoodie',     precio: 35, disponible: false, imagen: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400' },
  { nombre: 'Gafas de Sol',        precio: 25, disponible: true,  imagen: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400' }
];

// ── Helper: guardar para 405 ──────────────────────────────────────────────
// Solo permite los métodos indicados; si otro llega, responde 405
function soloMetodos(metodos) {
  return (req, res, next) => {
    if (!metodos.includes(req.method)) {
      return res.status(405).type('text/plain').send('Método no permitido');
    }
    next();
  };
}

// ── Rutas ─────────────────────────────────────────────────────────────────

// GET / → página principal con lista de productos
app.all('/', soloMetodos(['GET']), (req, res) => {
  res.render('home', { tienda, bienvenida, productos });
});

// GET /about → información de la tienda
app.all('/about', soloMetodos(['GET']), (req, res) => {
  res.render('about', { tienda });
});

// GET /contact → formulario de contacto
// POST /contact → procesar formulario y mostrar confirmación
app.all('/contact', soloMetodos(['GET', 'POST']), (req, res) => {
  if (req.method === 'GET') {
    return res.render('contact', { tienda });
  }
  // POST: procesar datos del formulario
  const { nombre, email, mensaje } = req.body;
  res.render('success', { nombre, tienda });
});

// 404 → ruta no encontrada
app.use((req, res) => {
  res.status(404).type('text/plain').send('Ruta no encontrada');
});

// ── Iniciar servidor ──────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`MiniShop corriendo en http://localhost:${PORT}`);
  console.log('Rutas disponibles:');
  console.log('  GET  /          → Página principal (lista de productos)');
  console.log('  GET  /about     → Información de la tienda');
  console.log('  GET  /contact   → Formulario de contacto');
  console.log('  POST /contact   → Procesar formulario');
});
