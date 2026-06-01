// cinta.js — unica responsabilidad: dibujar la cinta animada

const cinta = {
  dibujar(ventana) {
    const fila = document.getElementById("celdas");
    fila.innerHTML = "";
    ventana.forEach((c) => {
      const div = document.createElement("div");
      let cls = "celda";
      if (c.active)        cls += " activa";
      else if (c.sym === "◆") cls += " marcada";
      else if (c.sym === "□") cls += " vacia";
      div.className = cls;
      div.textContent = c.sym;
      fila.appendChild(div);
    });
  },
};

export default cinta;
