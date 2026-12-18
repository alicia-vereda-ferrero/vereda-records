// ===== Vídeos que se reproducen al verse en pantalla =====
// Cada vez que se hace scroll se comprueba si el vídeo está dentro de la ventana.

function comprobarVideos() {
  let videos = document.querySelectorAll(".video-scroll");

  for (let i = 0; i < videos.length; i++) {
    let posicion = videos[i].getBoundingClientRect();
    let visible = posicion.top < window.innerHeight && posicion.bottom > 0;

    if (visible) {
      videos[i].play();
    } else {
      videos[i].pause();
    }
  }
}

document.addEventListener("scroll", comprobarVideos);
document.addEventListener("DOMContentLoaded", comprobarVideos);
