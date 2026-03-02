# 🗂️ Sistema de Gestión de Inventario — BroadSonick

Evaluación Modular | Módulo 3
---

## 📋 Descripción

Sistema de gestión de inventario desarrollado en JavaScript para la empresa BroadSonick. Permite administrar productos mediante un arreglo de objetos, implementando funciones para agregar, eliminar, modificar, buscar y calcular el valor total del inventario.

---

## 📦 Estructura de cada producto

Cada producto es representado como un objeto JavaScript con 4 propiedades:

```javascript
{
  nombre: "Monitor",        // Nombre del producto
  categoria: "electronico", // Categoría del producto
  precio: 189990,           // Precio en pesos chilenos
  stock: 10                 // Unidades disponibles
}
```

---

## ⚙️ Funciones Implementadas

### `agregarProductos(nombre, categoria, precio, stock)`
Agrega un nuevo producto al final del inventario usando `.push()`.
```javascript
agregarProductos("Parlante", "electronico", 34990, 20);
```

### `eliminarProductos(nombre)`
Busca un producto por nombre con `.findIndex()` y lo elimina con `.splice()`. Valida si el producto existe antes de eliminarlo.
```javascript
eliminarProductos("Cable USB-C");
```

### `modificarProducto(nombre, nuevoPrecio, nuevoStock)`
Busca un producto por nombre y actualiza su precio y stock. Valida si el producto existe antes de modificarlo.
```javascript
modificarProducto("Monitor", 150000, 8);
```

### `calcularTotal()`
Recorre el inventario con un ciclo `for`, multiplica precio × stock de cada producto y acumula el total. Usa `Math.round()` para calcular el total con IVA (19%).
```javascript
calcularTotal();
// El total es 7085330
// Total con IVA: 8431543
```

### `buscarPorCategoria(categoria)`
Filtra productos por categoría con `.filter()` y recorre los resultados con un ciclo `while` para mostrarlos.
```javascript
buscarPorCategoria("electronico");
```

### `formatearNombre(nombre)`
Aplica métodos del objeto String para formatear nombres: `.toUpperCase()`, `.toLowerCase()` y `.trim()`.
```javascript
formatearNombre("  Teclado  ");
// TECLADO
// teclado
// Teclado
```

---

## 🧠 Conceptos de JavaScript Aplicados

| Concepto | Aplicación |
|---|---|
| Variables y objetos | Cada producto es un objeto con 4 propiedades |
| Arreglos | El inventario es un arreglo de objetos |
| Ciclo `for` | Recorre el inventario en `calcularTotal()` |
| Ciclo `while` | Recorre resultados en `buscarPorCategoria()` |
| `if/else` | Valida si un producto existe antes de operar |
| Funciones | 6 funciones personalizadas |
| Objeto Math | `Math.round()` para redondear el total con IVA |
| Métodos String | `toUpperCase()`, `toLowerCase()`, `trim()` |

---

## 🚀 Cómo ejecutar

**Con Node.js:**
```bash
node inventario.js
```

**Con el navegador:**
1. Abrir el navegador
2. Presionar `F12` para abrir DevTools
3. Ir a la pestaña **Console**
4. Pegar el contenido de `inventario.js` y presionar Enter

---

## 📁 Estructura de archivos

```
broadsonick-inventario/
├── inventario.js       ← Código principal del sistema
├── README.md           ← Este archivo
└── README.docx         ← Documento explicativo formal
```
