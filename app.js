/* TEXTOS */
const textos = {
  pe: {
    titulo: "☕ Para el emoliente",
    descripcion: "Si mi contenido te ayuda, puedes apoyarme con lo que gustes 🙌",
    apoyar: "Apoyar ☕",
    ocultar: "Ocultar opciones",
    sepLocal: "Perú 🇵🇪",
    sepInt: "Internacional 🌍"
  },
  en: {
    titulo: "☕ Support my work",
    descripcion: "If my content helps you, you can support it in any way 🙌",
    apoyar: "Support ☕",
    ocultar: "Hide options",
    sepLocal: "Local 🇵🇪",
    sepInt: "International 🌍"
  }
};

/* ESTADOS */
let modo = localStorage.getItem("modo") || "pe";
let qrAbierto = false;

/* APLICAR IDIOMA */
function aplicarModo() {
  document.getElementById("titulo").textContent = textos[modo].titulo;
  document.getElementById("descripcion").textContent = textos[modo].descripcion;
  document.getElementById("sepLocal").textContent = textos[modo].sepLocal;
  document.getElementById("sepInt").textContent = textos[modo].sepInt;

  document.getElementById("btnIdioma").textContent =
    modo === "pe" ? "ES" : "EN";

  actualizarTextoBoton();
  localStorage.setItem("modo", modo);
}


/* CAMBIAR IDIOMA */
function cambiarModo() {
  modo = modo === "pe" ? "en" : "pe";
  aplicarModo();
}

/* MOSTRAR / OCULTAR QR */
function mostrarQR() {
  qrAbierto = !qrAbierto;
  document.getElementById("qr").classList.toggle("activo", qrAbierto);
  actualizarTextoBoton();
}

/* TEXTO DEL BOTÓN SEGÚN ESTADO */
function actualizarTextoBoton() {
  const btn = document.getElementById("btnQR");
  btn.textContent = qrAbierto
    ? textos[modo].ocultar
    : textos[modo].apoyar;
}

/* INIT */
aplicarModo();
