function traer() {
  return new Promise((xd, dx) => {
    setTimeout(() => {
      xd("Dato listo");
    }, 1000);
  });
}
function usar(cb) {
  traer()
    .then(dato => cb(null, dato))
    .catch(error => cb(error, null));
}
usar((error, dato) => {
  if (error) {
    console.log("Error:", error);
  }
  else {
    console.log(dato);
  }
});
