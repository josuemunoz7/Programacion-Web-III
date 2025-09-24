function tarea1() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Tarea 1"), 1000);
  });
}
function tarea2() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Tarea 2"), 1000);
  });
}
function tarea3() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Tarea 3"), 1000);
  });
}
tarea1()
  .then((resultado1) => {
    console.log(resultado1);
    return tarea2();
  })
  .then((resultado2) => {
    console.log(resultado2);
    return tarea3();
  })
  .then((resultado3) => {
    console.log(resultado3);
  });
