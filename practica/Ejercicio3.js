function separarParesImpares(arreglo) {
  let resultado = { pares: [], impares: [] };

  for (let i = 0; i < arreglo.length; i++) {
    let numero = arreglo[i];

    if (numero % 2 === 0) {
      resultado.pares.push(numero);
    }
    else {
      resultado.impares.push(numero);
    }
  }

  return resultado;
}
let numeros = [1, 2, 3, 4, 5, 6, 7];
let obj = separarParesImpares(numeros);
console.log(obj);
