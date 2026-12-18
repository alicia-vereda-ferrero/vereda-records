// ===== Novedades: filtros por género, orden y botón de guardar =====

function filtrar(genero) {
  let tarjetas = document.querySelectorAll(".tarjeta-disco");
  let visibles = 0;

  for (let i = 0; i < tarjetas.length; i++) {
    if (genero === "todos" || tarjetas[i].dataset.filtro === genero) {
      tarjetas[i].classList.remove("d-none");
      visibles++;
    } else {
      tarjetas[i].classList.add("d-none");
    }
  }
  document.getElementById("numeroResultados").textContent = visibles;

  // Se marca el botón del género elegido
  let botones = document.querySelectorAll(".filtro-genero");
  for (let i = 0; i < botones.length; i++) {
    botones[i].classList.toggle("activo", botones[i].dataset.genero === genero);
  }
}

function ordenar() {
  let criterio = document.getElementById("orden").value;
  let rejilla = document.getElementById("rejillaDiscos");
  let tarjetas = Array.from(rejilla.querySelectorAll(".tarjeta-disco"));

  tarjetas.sort(function (a, b) {
    let precioA = Number(a.dataset.precio.replace(",", "."));
    let precioB = Number(b.dataset.precio.replace(",", "."));
    if (criterio === "precio-asc") return precioA - precioB;
    if (criterio === "precio-desc") return precioB - precioA;
    if (criterio === "titulo") return a.dataset.titulo.localeCompare(b.dataset.titulo);
    return Number(a.dataset.orden) - Number(b.dataset.orden);
  });

  for (let i = 0; i < tarjetas.length; i++) {
    rejilla.appendChild(tarjetas[i]);
  }
}

function pulsarGuardar() {
  let icono = this.querySelector("i");
  this.classList.toggle("guardado");
  icono.classList.toggle("bi-heart");
  icono.classList.toggle("bi-heart-fill");
  document.getElementById("numeroGuardados").textContent =
    document.querySelectorAll(".boton-guardar.guardado").length;
}

function inicioNovedades() {
  let botones = document.querySelectorAll(".filtro-genero");
  for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", function () {
      filtrar(this.dataset.genero);
    });
  }

  let corazones = document.querySelectorAll(".boton-guardar");
  for (let i = 0; i < corazones.length; i++) {
    corazones[i].addEventListener("click", pulsarGuardar);
  }

  document.getElementById("orden").addEventListener("change", ordenar);

  // Si se llega desde el menú (novedades.html#rap) se filtra directamente
  let genero = window.location.hash.substring(1);
  if (genero !== "") {
    filtrar(genero);
  }
}

window.addEventListener("hashchange", function () {
  filtrar(window.location.hash.substring(1) || "todos");
});
document.addEventListener("DOMContentLoaded", inicioNovedades);
