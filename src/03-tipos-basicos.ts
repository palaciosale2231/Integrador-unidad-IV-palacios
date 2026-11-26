const ciudad: string = "Buenos Aires";
const temperatura: number = 24;
const estaSoleado: boolean = true;
const temperaturasSemanales: number[] = [22, 24, 21, 25];

function describirId(id: string | number): string {
  return `Identificador: ${id}`;
}

console.log("Ciudad:", ciudad);
console.log("Temperatura:", temperatura);
console.log("¿Está soleado?:", estaSoleado);
console.log("Temperaturas semanales:", temperaturasSemanales);
console.log(describirId(42));
console.log(describirId("A-42"));
