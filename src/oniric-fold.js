// NightShift-Compression v1
// Reversible binary folding codec (k=2)
// Invented during sleep. Implemented awake.

// RLE helpers
function rleEncode(arr) {
  const out = [];
  let c = 1;
  for (let i = 1; i <= arr.length; i++) {
    if (arr[i] === arr[i - 1]) c++;
    else {
      out.push([arr[i - 1], c]);
      c = 1;
    }
  }
  return out;
}
function rleDecode(rle) {
  const out = [];
  for (const [v, c] of rle) for (let i = 0; i < c; i++) out.push(v);
  return out;
}

// COMPRESS
export function compressOniricFold(binStr) {
  if (!/^[01]+$/.test(binStr)) throw new Error("Solo binario (0/1).");

  let padded = false;
  if (binStr.length % 2 !== 0) {
    binStr = "0" + binStr;
    padded = true;
  }

  const mid = binStr.length / 2;
  const A = binStr.slice(0, mid).split("").map(Number);
  const B = binStr.slice(mid).split("").reverse().map(Number);

  const mask = [];
  const LA = [];
  const LB = [];

  for (let i = 0; i < mid; i++) {
    const a = A[i],
      b = B[i];
    if (a === 0 && b === 0) mask.push(0);
    else if (a === 1 && b === 0) {
      mask.push(1);
      LA.push(1);
    } else if (a === 0 && b === 1) {
      mask.push(2);
      LB.push(1);
    } else {
      mask.push(3);
      LA.push(1);
      LB.push(1);
    }
  }

  return {
    version: 1,
    padded,
    maskRLE: rleEncode(mask),
    LA,
    LB,
  };
}

//DECOMPRESS
export function decompressOniricFold({ version, padded, maskRLE, LA, LB }) {
  if (version !== 1) throw new Error("Versión no compatible.");

  const mask = rleDecode(maskRLE);
  const A = [],
    B = [];
  let ia = 0,
    ib = 0;

  for (const code of mask) {
    if (code === 0) {
      A.push(0);
      B.push(0);
    } else if (code === 1) {
      A.push(LA[ia++]);
      B.push(0);
    } else if (code === 2) {
      A.push(0);
      B.push(LB[ib++]);
    } else {
      A.push(LA[ia++]);
      B.push(LB[ib++]);
    }
  }

  let out = A.join("") + B.reverse().join("");
  if (padded) out = out.slice(1);
  return out;
}

// Utility (optional for benchmarks)
export function ratioApprox(comp, originalLen) {
  const metaSize = JSON.stringify(comp.maskRLE).length;
  const streams = comp.LA.length + comp.LB.length;
  return ((100 * (metaSize + streams)) / originalLen).toFixed(2) + "%";
}
