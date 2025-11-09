import {
  compressOniricFold,
  decompressOniricFold,
  ratioApprox,
} from "../src/oniric-fold.js";

function randomBinary(len, zeroChance = 0.75) {
  let s = "";
  for (let i = 0; i < len; i++) {
    s += Math.random() < zeroChance ? "0" : "1";
  }
  return s;
}

function runBenchmark(samples = 50) {
  let total = 0;
  let ok = 0;

  for (let i = 0; i < samples; i++) {
    const bin = randomBinary(Math.floor(Math.random() * 180) + 40, 0.8);
    const comp = compressOniricFold(bin);
    const resto = decompressOniricFold(comp);

    if (resto !== bin) {
      console.log("❌ ERROR DE RECONSTRUCCIÓN");
      return;
    }

    const r = parseFloat(ratioApprox(comp, bin.length));
    total += r;
    ok++;
  }

  console.log(`✅ Reconstrucción OK en ${ok}/${samples}`);
  console.log(`📊 Ratio promedio: ${(total / samples).toFixed(2)}%`);
}

runBenchmark();
