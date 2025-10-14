function filtrarPropiedades() {
  const tipoSeleccionado = document.getElementById("tipo").value;
  const propiedades = document.querySelectorAll(".propiedad");

  propiedades.forEach((propiedad) => {
    if (tipoSeleccionado === "todos") {
      propiedad.style.display = "block";
    } else {
      propiedad.classList.contains(tipoSeleccionado)
        ? (propiedad.style.display = "block")
        : (propiedad.style.display = "none");
    }
  });
}


