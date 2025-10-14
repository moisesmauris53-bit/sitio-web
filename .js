function filtrarPropiedades() {
  const tipo = document.getElementById("tipo").value;
  const propiedades = document.querySelectorAll(".propiedad");

  propiedades.forEach((item) => {
    const coincide = tipo === "todos" || item.classList.contains(tipo);

    if (coincide) {
      item.classList.remove("oculta");
      item.style.animation = "none";
      void item.offsetWidth; // Reinicia animación
      item.style.animation = "fadeInUp 0.6s ease forwards";
    } else {
      item.classList.add("oculta");
    }
  });
}
