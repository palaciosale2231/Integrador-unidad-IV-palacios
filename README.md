# Proyecto de introducción a TypeScript

Este repositorio contiene una guía breve de TypeScript y seis ejemplos ejecutables. Los ejemplos se encuentran en `src/`; se pueden compilar todos con `npm run build` o ejecutar individualmente con `npm run ejemplo -- src/01-que-es-typescript.ts`.

## Preparar y ejecutar el proyecto

Requisitos: Node.js y npm.

```bash
npm install
npm run build
node dist/01-que-es-typescript.js
```

También se puede ejecutar un archivo TypeScript directamente con `tsx`, que es útil durante el desarrollo:

```bash
npm run ejemplo -- src/01-que-es-typescript.ts
```

`npm run check` comprueba los tipos sin generar archivos. La guía y los ejemplos se probaron con TypeScript 7.0.2 (versión publicada en npm consultada el 26 de noviembre de 2026); la versión más reciente puede cambiar.

## Tema 1: ¿Qué es TypeScript?

### ¿Qué es TypeScript y quién lo desarrolla?

TypeScript es un lenguaje de programación de código abierto desarrollado por Microsoft. Amplía JavaScript con un sistema de tipos estático y herramientas de desarrollo. El compilador transforma el código TypeScript en JavaScript, que es el código que normalmente se ejecuta en navegadores y entornos como Node.js.

### ¿Qué diferencias tiene con JavaScript?

TypeScript agrega anotaciones y comprobación de tipos durante el desarrollo, además de características como interfaces y alias de tipos. JavaScript no exige declarar tipos y determina los tipos de los valores en tiempo de ejecución. Las anotaciones de TypeScript no suelen existir en el JavaScript emitido: los tipos ayudan a detectar errores antes de ejecutar, no validan por sí solos datos externos en tiempo de ejecución.

### ¿Qué ventajas ofrece?

- Detecta muchos errores de tipos antes de ejecutar el programa.
- Facilita la navegación, el autocompletado y la refactorización en el editor.
- Hace más explícitos los contratos de funciones y objetos.
- Se integra con JavaScript y permite adoptar tipos gradualmente.

### ¿Cuál es su versión actual?

Al consultar el registro de npm el 26 de noviembre de 2026, la versión publicada como más reciente era **7.0.2** (`npm view typescript version`). La versión cambia con el tiempo; se puede consultar de nuevo con ese comando o en el registro de npm.

## Tema 2: Crear y ejecutar un proyecto

### ¿Cómo se instala TypeScript en un proyecto?

Se necesita Node.js y se instala normalmente como dependencia de desarrollo local para que el proyecto y el equipo usen una versión reproducible:

```bash
npm install --save-dev typescript
```

En este proyecto también se incluye `tsx` como herramienta opcional de ejecución durante el desarrollo:

```bash
npm install --save-dev tsx
```

### ¿Para qué sirve `tsconfig.json`?

Es el archivo de configuración del compilador `tsc`. Permite definir opciones como el nivel de JavaScript de salida, el sistema de módulos, la comprobación estricta de tipos y las carpetas de entrada y salida. `tsc` utiliza este archivo cuando se ejecuta sin rutas de archivos explícitas.

### ¿Qué hace el comando `tsc`?

`tsc` es el compilador oficial de TypeScript. Comprueba los tipos y, si no hay errores, transforma los archivos `.ts` en JavaScript de acuerdo con la configuración del proyecto. `npx tsc` utiliza la versión local del proyecto; `npx tsc --noEmit` solo comprueba y no escribe los archivos de salida.

### ¿Qué diferencia hay entre ejecutar un archivo con `tsc`, `tsx` y `node`?

- **`tsc`** no es un ejecutor: comprueba y compila TypeScript a JavaScript. Luego se ejecuta el resultado, por ejemplo `node dist/01-que-es-typescript.js`.
- **`tsx`** ejecuta archivos `.ts` directamente durante el desarrollo, transformándolos al vuelo. No reemplaza la comprobación de tipos de `tsc`; para detectar errores se usa `npm run check`.
- **`node`** ejecuta JavaScript. En versiones recientes (Node.js 22.18 o superior) también puede quitar tipos de ciertos archivos TypeScript y ejecutarlos, pero no comprueba los tipos y no admite sintaxis que requiere generar JavaScript, como `enum`, mediante solo esa eliminación. Para este proyecto, compilar con `tsc` o usar `tsx` es más consistente.

## Tema 3: Tipos básicos

### ¿Qué son los tipos `string`, `number` y `boolean`?

Son tipos primitivos: `string` representa texto, `number` representa números (JavaScript no separa los tipos `int` y `float`) y `boolean` representa `true` o `false`.

### ¿Cómo se declara un array con tipo?

Se indica el tipo de sus elementos seguido de corchetes, por ejemplo `string[]` para una lista de textos o `number[]` para números. También existe la forma genérica `Array<number>`.

### ¿Qué es un tipo unión?

Es un tipo que permite que un valor sea de uno entre varios tipos. Se escribe con `|`, por ejemplo `string | number`. Antes de usar una operación específica, se debe determinar cuál de esos tipos tiene el valor.

### ¿Por qué se recomienda evitar `any`?

`any` desactiva la comprobación de tipos para ese valor y permite operaciones que podrían fallar durante la ejecución. Conviene usar un tipo concreto, una unión o `unknown` (que obliga a comprobar el valor antes de usarlo).

## Tema 4: Funciones

### ¿Cómo se indican los tipos de los parámetros?

Se agrega `: Tipo` después del nombre del parámetro, por ejemplo `function saludar(nombre: string)`.

### ¿Cómo se indica el tipo de retorno?

Se agrega `: Tipo` después de los paréntesis de los parámetros y antes del cuerpo, por ejemplo `function sumar(a: number, b: number): number`. TypeScript también puede inferirlo, pero declararlo puede hacer más claro el contrato.

### ¿Qué es un parámetro opcional?

Es un parámetro que se puede omitir al llamar la función. Se marca con `?`, como `apellido?: string`; su valor puede ser `undefined` si no se proporciona.

### ¿Qué es un parámetro por defecto?

Es un parámetro que recibe un valor cuando quien llama la función lo omite o le pasa `undefined`, como `idioma: string = "es"`. Su tipo se puede inferir del valor predeterminado.

## Tema 5: Interfaces y `type`

### ¿Qué es una interfaz y para qué sirve?

Una `interface` define la forma que deben cumplir los objetos: sus propiedades y sus tipos. Sirve para describir y reutilizar contratos de datos.

### ¿Qué es un `type`?

Un alias `type` da un nombre a un tipo. Puede representar la forma de un objeto, pero también un tipo unión, literal, primitivo u otras composiciones.

### ¿Cómo se declara una propiedad opcional?

Se escribe un signo de interrogación después del nombre de la propiedad, por ejemplo `telefono?: string`. Si se lee una propiedad opcional, puede ser `undefined`.

### ¿Cuándo conviene usar cada uno?

Ambos pueden describir la forma de un objeto. En general, se puede preferir `interface` para contratos de objetos que pueden extenderse o combinarse mediante declaración, y `type` cuando se necesitan uniones, tipos literales, primitivas o composiciones. Muchos objetos simples pueden expresarse con cualquiera de los dos.

## Tema 6: Enums y tipos literales

### ¿Qué es un `enum`?

Es una estructura de TypeScript que agrupa constantes con nombres bajo un mismo identificador. Puede tener valores numéricos o de texto; a diferencia de las interfaces y alias, normalmente genera código JavaScript.

### ¿Qué es un tipo literal?

Es un tipo que acepta un valor específico, como `"pendiente"` o `200`. Una unión de literales, por ejemplo `"pendiente" | "enviado"`, restringe un valor a esas alternativas.

### ¿En qué se parecen y en qué se diferencian?

Ambos permiten modelar conjuntos de alternativas conocidas. Un `enum` agrupa miembros con nombre y genera una estructura en tiempo de ejecución; una unión de tipos literales es una restricción de tipos que normalmente se elimina al compilar y se compara con sus valores directamente.

### ¿En qué situaciones se puede usar cada uno?

Se puede usar un `enum` cuando conviene una agrupación con nombre reutilizable en tiempo de ejecución o se necesita integrar con una API que espera valores de enum. Una unión de literales es apropiada para un conjunto pequeño y cerrado de valores de texto o número, especialmente cuando se quiere evitar código adicional en tiempo de ejecución.

## Ejemplos y glosario

- [Ejemplos de TypeScript](./src/): un archivo por cada uno de los seis temas, todos muestran resultados con `console.log`.
- [Glosario](./GLOSARIO.md): términos fundamentales con definiciones y ejemplos.

## Fuentes consultadas

Fuentes oficiales y documentación de las herramientas, consultadas el 26 de noviembre de 2026:

1. [Documentación oficial de TypeScript](https://www.typescriptlang.org/docs/)
2. [Descargar e instalar TypeScript](https://www.typescriptlang.org/download/)
3. [Manual: tipos cotidianos](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
4. [Manual: funciones](https://www.typescriptlang.org/docs/handbook/2/functions.html)
5. [Manual: tipos de objetos](https://www.typescriptlang.org/docs/handbook/2/objects.html)
6. [Manual: enums](https://www.typescriptlang.org/docs/handbook/enums.html)
7. [Documentación de Node.js: ejecutar TypeScript de forma nativa](https://nodejs.org/en/learn/typescript/run-natively)
8. [Registro npm: TypeScript](https://www.npmjs.com/package/typescript) (versión consultada con `npm view typescript version`).
9. [Documentación de tsx](https://tsx.is/) (ejecución de TypeScript durante el desarrollo).
