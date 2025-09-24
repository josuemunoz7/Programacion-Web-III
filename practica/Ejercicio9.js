function miPromesa() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Se cumplio despues de 3 segundos");
    }, 3000);
  });
}
miPromesa().then((mensaje) => {
  console.log(mensaje);
});
