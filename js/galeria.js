// ===== Galería sin librerías =====
// Al pulsar una miniatura se abre el modal con la imagen grande.
// Los botones permiten pasar a la anterior o a la siguiente.

let imagenesGaleria;
let posicionActual = 0;

function mostrarImagen(posicion) {
  let imagen = imagenesGaleria[posicion];
  document.getElementById("imagenGrande").src = imagen.src;
  document.getElementById("imagenGrande").alt = imagen.alt;
  document.getElementById("textoImagenGrande").textContent = imagen.alt;
  posicionActual = posicion;
}

function imagenSiguiente() {
  let nueva = posicionActual + 1;
  if (nueva === imagenesGaleria.length) {
    nueva = 0;
  }
  mostrarImagen(nueva);
}

function imagenAnterior() {
  let nueva = posicionActual - 1;
  if (nueva < 0) {
    nueva = imagenesGaleria.length - 1;
  }
  mostrarImagen(nueva);
}

function inicioGaleria() {
  imagenesGaleria = document.querySelectorAll(".galeria img");

  for (let i = 0; i < imagenesGaleria.length; i++) {
    imagenesGaleria[i].addEventListener("click", function () {
      mostrarImagen(i);
    });
  }

  document.getElementById("botonSiguiente").addEventListener("click", imagenSiguiente);
  document.getElementById("botonAnterior").addEventListener("click", imagenAnterior);
}

document.addEventListener("DOMContentLoaded", inicioGaleria);
