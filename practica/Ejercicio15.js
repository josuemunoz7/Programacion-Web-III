function traer(cb) {
  setTimeout(() => {
    cb(null, "Dato listo");
  }, 1000);
}
function traerPromesa() {
  return new Promise((xd, dx) => {
    traer((error, dato) => {
      if (error) {
        dx(error);
      }
      else {
        xd(dato);
      }
    });
  });
}
traerPromesa()
  .then(dato => console.log(dato))
  .catch(error => console.log("Error:", error));
