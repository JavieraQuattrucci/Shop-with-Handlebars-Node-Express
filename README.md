#  MiniShop: Express + Handlebars

---

## Contexto

Solución utilizando **Express** como servidor web y **express-handlebars** como motor de plantillas. El resultado es una app multi-página con layout compartido, parciales reutilizables (navbar, footer), helpers personalizados y procesamiento de formularios POST.

![Home](./web/public/img/pantallazo01.jpg)


---

## Características Proyecto

- Configura **express-handlebars** 
- Integra concepto de **layout** (`main.handlebars`) y Handlebars inserta el contenido de cada vista con `{{{body}}}`
- Crea **parciales** (navbar, footer) para reutilizar fragmentos de HTML
- Usa directivas `{{#each}}`, `{{#if}}`, `{{#unless}}` para renderizado dinámico
- Define **helpers** personalizados (funciones que transforman datos en las vistas)
- Maneja rutas **GET** y **POST** en Express
- Implementa control de métodos HTTP
- Usa archivos estáticos (CSS) con `express.static`
- Lee datos de formularios POST con `express.urlencoded`

---

## Requisitos

 Node.js     
 npm         
 express    
 express-handlebars

---

## Instala dependencias:

"express"
"express-handlebars"


## Cómo Ejecutar

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor
npm start

**Directivas clave:**
| Directiva | Uso en esta vista |
|-----------|-------------------|
| `{{#each array}}` | Itera `productos` del servidor |
| `{{nombre}}`, `{{precio}}` | Accede a propiedades de cada objeto |
| `{{#if disponible}}` | Muestra badge/botón según disponibilidad |
| `{{#unless disponible}}` | Añade clase CSS `agotado` |
| `{{mayusculas tienda}}` | Aplica helper: "MiniShop" → "MINISHOP" |


## Handlebars: Referencia Rápida

| Sintaxis | Descripción | Ejemplo |
|----------|-------------|---------|
| `{{variable}}` | Interpola variable (escapa HTML) | `{{tienda}}` → "MiniShop" |
| `{{{variable}}}` | Interpola sin escapar HTML | `{{{body}}}` en el layout |
| `{{#each array}}` | Itera sobre un array | `{{#each productos}}` |
| `{{#if condición}}` | Bloque condicional | `{{#if disponible}}` |
| `{{else}}` | Rama else del if | dentro de `{{#if}}` |
| `{{/if}}` | Cierra el bloque if | obligatorio |
| `{{#unless cond}}` | Inverso de `{{#if}}` | `{{#unless disponible}}` |
| `{{> parcial}}` | Incluye un parcial | `{{> navbar}}` |
| `{{{body}}}` | Contenido de la vista actual | solo en layouts |
| `{{helper arg}}` | Helper personalizado | `{{mayusculas nombre}}` |


## Recursos de Referencia

- [Express.js — Documentación oficial](https://expressjs.com/)
- [express-handlebars — GitHub](https://github.com/express-handlebars/express-handlebars)
- [Handlebars.js — Guía de sintaxis](https://handlebarsjs.com/guide/)
- [MDN — HTML Forms](https://developer.mozilla.org/es/docs/Learn/Forms)
- [Node.js — path.join](https://nodejs.org/api/path.html#pathjoinpaths)
