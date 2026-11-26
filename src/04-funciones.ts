function presentar(nombre: string, apellido?: string): string {
  const nombreCompleto = apellido ? `${nombre} ${apellido}` : nombre;
  return `Hola, ${nombreCompleto}`;
}

function convertirAMayusculas(texto: string): string {
  return texto.toUpperCase();
}

function saludar(nombre: string, idioma: string = "es"): string {
  return idioma === "es" ? `¡Hola, ${nombre}!` : `Hello, ${nombre}!`;
}

console.log(presentar("Ana"));
console.log(presentar("Ana", "López"));
console.log(convertirAMayusculas("TypeScript"));
console.log(saludar("Luis"));
console.log(saludar("Alex", "en"));
