// ===== Filas horizontales de discos con flechas =====
// Cada botón tiene data-fila con el id de la fila que mueve y data-direccion (1 o -1).

function moverFila(event) {
  let boton = event.currentTarget;
  let fila = document.getElementById(boton.dataset.fila);
  let direccion = Number(boton.dataset.direccion);
  // Se desplaza casi una pantalla de discos cada vez
  fila.scrollBy({ left: fila.clientWidth * 0.8 * direccion, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", function () {
  let botones = document.querySelectorAll(".flecha-fila");
  for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", moverFila);
  }
});
