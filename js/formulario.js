// ===== Validación del formulario de contacto =====
// Si un campo está vacío o es incorrecto, se pone el borde en rojo
// y se muestra un mensaje en rojo debajo.

function marcarError(campo, mensaje) {
  campo.style.borderColor = "red";
  campo.style.backgroundColor = "#fdecea";
  let error = document.getElementById("error-" + campo.id);
  error.textContent = mensaje;
  error.style.display = "block";
}

function quitarError(campo) {
  campo.style.borderColor = "green";
  campo.style.backgroundColor = "";
  document.getElementById("error-" + campo.id).style.display = "none";
}

function validacion(event) {
  let correcto = true;

  let nombre = document.getElementById("nombre");
  let apellidos = document.getElementById("apellidos");
  let email = document.getElementById("email");
  let telefono = document.getElementById("telefono");
  let genero = document.getElementById("genero");
  let mensaje = document.getElementById("mensaje");

  let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let regexTelefono = /^[6789][0-9]{8}$/;

  if (nombre.value.trim() === "") {
    marcarError(nombre, "Escribe tu nombre.");
    correcto = false;
  } else {
    quitarError(nombre);
  }

  if (apellidos.value.trim() === "") {
    marcarError(apellidos, "Escribe tus apellidos.");
    correcto = false;
  } else {
    quitarError(apellidos);
  }

  if (email.value.trim() === "") {
    marcarError(email, "Escribe tu email.");
    correcto = false;
  } else if (!regexEmail.test(email.value)) {
    marcarError(email, "El email no es válido (ejemplo: nombre@correo.com).");
    correcto = false;
  } else {
    quitarError(email);
  }

  if (telefono.value.trim() === "") {
    marcarError(telefono, "Escribe tu teléfono.");
    correcto = false;
  } else if (!regexTelefono.test(telefono.value)) {
    marcarError(telefono, "El teléfono debe tener 9 cifras y empezar por 6, 7, 8 o 9.");
    correcto = false;
  } else {
    quitarError(telefono);
  }

  if (genero.value.trim() === "") {
    marcarError(genero, "Elige o escribe un género musical.");
    correcto = false;
  } else {
    quitarError(genero);
  }

  if (mensaje.value.trim() === "") {
    marcarError(mensaje, "Escribe tu mensaje.");
    correcto = false;
  } else {
    quitarError(mensaje);
  }

  if (!correcto) {
    event.preventDefault();
  }
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("formularioContacto").addEventListener("submit", validacion);
});
