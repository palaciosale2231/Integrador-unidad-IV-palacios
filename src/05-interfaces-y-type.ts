interface Persona {
  nombre: string;
  edad: number;
  ciudad?: string;
}

type Identificador = number | string;

type Producto = {
  nombre: string;
  precio: number;
};

function describirPersona(persona: Persona): string {
  const ubicacion = persona.ciudad ?? "ciudad no indicada";
  return `${persona.nombre}, ${persona.edad} años; ${ubicacion}`;
}

function describirProducto(producto: Producto, id: Identificador): string {
  return `${producto.nombre} (ID ${id}): $${producto.precio}`;
}

console.log(describirPersona({ nombre: "Mara", edad: 28 }));
console.log(describirPersona({ nombre: "Tomás", edad: 35, ciudad: "Córdoba" }));
console.log(describirProducto({ nombre: "Cuaderno", precio: 1200 }, "P-10"));
