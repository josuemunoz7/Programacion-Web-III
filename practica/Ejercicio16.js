function traer() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Dato listo");
    }, 1000);
  });
}
async function usar() {
  try {
    const dato = await traer();
    console.log(dato);
  }
  catch (error) {
    console.log("Error:", error);
  }
}
usar();
