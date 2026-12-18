// ===== Aviso de cookies =====
// Se guarda una cookie "cookiesAceptadas" durante un año.
// Mientras no exista, el modal (con fondo estático) impide usar la página.

function existeCookie(nombre) {
  let cookies = document.cookie.split("; ");
  for (let i = 0; i < cookies.length; i++) {
    let partes = cookies[i].split("=");
    if (partes[0] === nombre) {
      return true;
    }
  }
  return false;
}

function aceptarCookies() {
  // max-age en segundos: 60 * 60 * 24 * 365 = un año
  document.cookie = "cookiesAceptadas=si; max-age=31536000; path=/";
}

function inicioCookies() {
  let modalCookies = new bootstrap.Modal(document.getElementById("modalCookies"));

  if (!existeCookie("cookiesAceptadas")) {
    modalCookies.show();
  }

  document.getElementById("botonAceptarCookies").addEventListener("click", function () {
    aceptarCookies();
    modalCookies.hide();
  });
}

document.addEventListener("DOMContentLoaded", inicioCookies);
