function miFuncion(texto) {
  texto = texto.toLowerCase();
  let conteo = { a: 0, e: 0, i: 0, o: 0, u: 0 };
  for (let i = 0; i < texto.length; i++) {
    let letra = texto[i];
    if (conteo.hasOwnProperty(letra)) {
      conteo[letra]++;
    }
  }
  return conteo;
}
let obj = miFuncion("euforia");
console
