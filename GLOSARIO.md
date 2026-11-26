# Glosario de TypeScript

Cada término incluye una definición breve y un ejemplo. Los fragmentos son ejemplos de sintaxis TypeScript.

## 1. TypeScript

Lenguaje que amplía JavaScript con un sistema de tipos estático.

```ts
const mensaje: string = "Hola, TypeScript";
```

## 2. JavaScript

Lenguaje de programación que se ejecuta en navegadores y en entornos como Node.js. El compilador de TypeScript puede generar JavaScript.

```ts
const resultado = 2 + 3;
```

## 3. Tipo

Describe qué clase de valor puede almacenarse o pasarse a una operación.

```ts
let puntaje: number = 100;
```

## 4. `string`

Tipo primitivo para representar texto.

```ts
const saludo: string = "Buen día";
```

## 5. `number`

Tipo primitivo para representar números, tanto enteros como decimales.

```ts
const precio: number = 9.5;
```

## 6. `boolean`

Tipo primitivo cuyos únicos valores son `true` y `false`.

```ts
const estaActivo: boolean = true;
```

## 7. Array tipado

Colección cuyos elementos comparten un tipo, escrito como `Tipo[]`.

```ts
const nombres: string[] = ["Eva", "Noé"];
```

## 8. Unión

Tipo que permite a un valor pertenecer a una de varias alternativas.

```ts
let codigo: string | number = 25;
codigo = "A25";
```

## 9. Función tipada

Función cuyos parámetros y, opcionalmente, valor de retorno tienen tipos declarados.

```ts
function duplicar(valor: number): number {
  return valor * 2;
}
```

## 10. Parámetro opcional

Parámetro que puede omitirse al llamar una función; se indica con `?`.

```ts
function saludar(nombre: string, formal?: boolean): string {
  return formal ? `Buen día, ${nombre}` : `Hola, ${nombre}`;
}
```

## 11. Interfaz

Contrato con nombre que describe las propiedades que debe tener un objeto.

```ts
interface Libro {
  titulo: string;
  paginas: number;
}
```

## 12. Alias de tipo (`type`)

Nombre asignado a un tipo, que puede representar objetos, uniones y otras formas.

```ts
type Resultado = "correcto" | "error";
```

## 13. `enum`

Conjunto nombrado de constantes relacionadas.

```ts
enum Direccion {
  Norte = "N",
  Sur = "S",
}
```

## 14. Tipo literal

Tipo cuyo valor permitido es una constante específica; se puede combinar en una unión.

```ts
type Semaforo = "rojo" | "amarillo" | "verde";
```

## 15. Compilador `tsc`

Herramienta oficial que comprueba tipos y compila archivos TypeScript a JavaScript.

```bash
npx tsc --noEmit
```
