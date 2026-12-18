// ===== Vista rápida de un disco =====
// Al pulsar "Vista rápida" se rellena el modal con los datos guardados
// en los atributos data-* de la tarjeta del disco.

function abrirVistaRapida(event) {
  let tarjeta = event.currentTarget.closest(".producto");

  document.getElementById("vrPortada").src = tarjeta.querySelector("img").src;
  document.getElementById("vrPortada").alt = tarjeta.querySelector("img").alt;
  document.getElementById("vrArtista").textContent = tarjeta.dataset.artista;
  document.getElementById("vrTitulo").textContent = tarjeta.dataset.titulo;
  document.getElementById("vrPrecio").textContent = tarjeta.dataset.precio + " €";
  document.getElementById("vrEstado").textContent = tarjeta.dataset.estado;
  document.getElementById("vrGenero").textContent = tarjeta.dataset.genero;
  document.getElementById("vrDescripcion").textContent = tarjeta.dataset.descripcion;
  document.getElementById("vrBuscar").href = "catalogo.html?q=" + encodeURIComponent(tarjeta.dataset.artista);
}

document.addEventListener("DOMContentLoaded", function () {
  let botones = document.querySelectorAll(".boton-vista-rapida");
  for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", abrirVistaRapida);
  }
});
