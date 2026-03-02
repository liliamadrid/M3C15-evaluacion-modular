let inventario = [
  { nombre: "Carcasa iPhone", categoria: "accesorio", precio: 10990, stock: 30 },
  { nombre: "Teclado", categoria: "electronico", precio: 25990, stock: 15 },
  { nombre: "Monitor", categoria: "electronico", precio: 189990, stock: 10 },
  { nombre: "Audífonos Bluetooth", categoria: "electronico", precio: 49990, stock: 28 },
  { nombre: "Mouse Inalámbrico", categoria: "accesorio", precio: 15990, stock: 19 },
  { nombre: "Silla Gamer", categoria: "mueble", precio: 223000, stock: 5 },
  { nombre: "Webcam HD", categoria: "electronico", precio: 39990, stock: 14 },
  { nombre: "Pad Mouse XL", categoria: "accesorio", precio: 28990, stock: 12 },
  { nombre: "Escritorio Plegable", categoria: "mueble", precio: 59990, stock: 7 },
  { nombre: "Cable USB-C", categoria: "accesorio", precio: 9990, stock: 32 },
];

function agregarProductos(nombre, categoria, precio, stock) {
  inventario.push({ nombre, categoria, precio, stock });
  console.log("Producto agregado")
}

function eliminarProductos(nombre) {
  let posicion = inventario.findIndex(function (producto) {
    return producto.nombre === nombre;
  });

  if (posicion === -1) {
    console.log("El producto no existe");
  } else {
    inventario.splice(posicion, 1);
    console.log("Producto eliminado");
  }

};

function modificarProducto(nombre, nuevoPrecio, nuevoStock) {
  let posicion = inventario.findIndex(function (producto) {
    return producto.nombre === nombre;
  });

  if (posicion === -1) {
    console.log("El producto no existe");
  } else {
    inventario[posicion].precio = nuevoPrecio;
    inventario[posicion].stock = nuevoStock;
    console.log("Producto actualizado");
  }
};

function calcularTotal() {
  let total = 0

  for (let i = 0; i < inventario.length; i++) {
    let multiplicar = inventario[i].precio * inventario[i].stock
    total += multiplicar;
  }

  let totalConIva = Math.round(total * 1.19);
  console.log(`El total es ${total}`);
  console.log(`Total con IVA: ${totalConIva}`);

}

function buscarPorCategoria(categoria) {
  let resultado = inventario.filter(function (producto) {
    return producto.categoria === categoria;
  });

  console.log(`Productos en categoría ${categoria}:`);
  
  let i = 0;
  while (i < resultado.length) {
    console.log(resultado[i].nombre + " - $" + resultado[i].precio);
    i++;
  }
};

function formatearNombre(nombre) {
    console.log(nombre.toUpperCase());
    console.log(nombre.toLowerCase());
    console.log(nombre.trim());
}

// Para probar:
// agregarProductos("Parlante", "electronico", 34990, 20);
// eliminarProductos("Cable USB-C");
// modificarProducto("Monitor", 150000, 8);
// calcularTotal();
// buscarPorCategoria("electronico");
// formatearNombre("Teclado");