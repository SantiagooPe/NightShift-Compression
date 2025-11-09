# NightShift-Compression

Un códec binario reversible basado en "plegado" de datos.  
Sí, literalmente lo soñé dormido, y al despertar lo programé.  
Resultó que funciona.

---

## 🧠 Historia breve

Soñé con un número muy largo que no cabía en una calculadora.  
En el sueño lo doblaba por la mitad como si fuera una soga,  
comparaba los dígitos, ignoraba los ceros, y solo guardaba lo necesario.

Cuando me desperté dije:  
“ok, esto es raro… pero voy a probarlo en código”.

No solo anduvo: **comprime de verdad cuando los 0 dominan la cadena**.

---

## ✨ ¿Qué hace este códec?

NightShift-Compression toma una cadena binaria (`0` y `1`) y la comprime si tiene muchos ceros.

✅ Es **reversible (lossless)**  
✅ No usa tablas, ni probabilidad, ni Huffman, ni ZIP  
✅ Solo aprovecha simetría, posición y RLE  
✅ Ideal para flujos binarios muy dispersos en 1s

No sirve para: texto, JSON, JPGs, memes, PDFs, gatos, etc.

---

## 🧩 Cómo funciona (versión simple)

1. Si hay una cantidad impar de bits → se agrega un `0` al principio
2. Se corta en dos mitades: `A` y `B`
3. Se invierte `B` (como doblar una soga)
4. Cada par `(A[i],B[i])` se convierte en un código del 0 al 3
5. Esa secuencia se comprime con RLE
6. Se guardan solo los `1` que importan
7. Para descomprimir, se hace exactamente lo inverso

No hay magia. Solo álgebra y simetría.

---

## 🧪 Ejemplo rápido

```js
import {
  compressOniricFold,
  decompressOniricFold,
  ratioApprox,
} from "./src/oniric-fold.js";

const original = "101000000010010000000100010000";
const comp = compressOniricFold(original);
const restored = decompressOniricFold(comp);

console.log("OK?", restored === original); // true
console.log("Ratio:", ratioApprox(comp, original.length)); // ~18%
```
