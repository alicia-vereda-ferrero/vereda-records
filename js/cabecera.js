// ===== Cabecera fija que se hace más pequeña al bajar =====
function comprobarCabecera() {
  let cabecera = document.getElementById("cabecera");
  if (window.scrollY > 120) {
    cabecera.classList.add("compacta");
  } else {
    cabecera.classList.remove("compacta");
  }
}

document.addEventListener("scroll", comprobarCabecera);
document.addEventListener("DOMContentLoaded", comprobarCabecera);
