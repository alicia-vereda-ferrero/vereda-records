// ===== Banner: la "X" lo oculta =====
function cerrarBanner() {
  document.getElementById("bannerOferta").classList.add("d-none");
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("cerrarBanner").addEventListener("click", cerrarBanner);
});
