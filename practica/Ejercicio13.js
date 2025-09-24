function tarea1() {
  return new Promise(resolve =>
    setTimeout(() => resolve("Tarea 1 completada"), 500)
  );
}
function tarea2() {
  return new Promise(resolve =>
    setTimeout(() => resolve("Tarea 2 completada"), 500)
  );
}
function tarea3() {
  return new Promise(resolve =>
    setTimeout(() => resolve("Tarea 3 completada"), 500)
  );
}
async function ejecutar() {
  const res1 = await tarea1();
  console.log(res1);

  const res2 = await tarea2();
  console.log(res2);

  const res3 = await tarea3();
  console.log(res3);

  console.log("Todas listas");
}
ejecutar();
