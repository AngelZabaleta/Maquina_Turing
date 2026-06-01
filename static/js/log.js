// log.js — unica responsabilidad: construir y resaltar el registro de pasos

const log = {
  construir(historial) {
    const el = document.getElementById("log");
    el.innerHTML = "";
    historial.forEach((h, i) => {
      const p = document.createElement("div");
      p.className = "linea";
      p.id = "linea-" + i;
      if (h.estado === "ACEPTAR")  p.classList.add("ok");
      if (h.estado === "RECHAZAR") p.classList.add("mal");
      p.textContent = `${String(h.paso).padStart(3)} | ${h.estado.padEnd(13)} | ${h.desc}`;
      el.appendChild(p);
    });
  },

  resaltar(i) {
    document.querySelectorAll(".linea.actual").forEach((e) => e.classList.remove("actual"));
    const linea = document.getElementById("linea-" + i);
    if (!linea) return;
    linea.classList.add("actual");

    // Scroll DENTRO del contenedor #log sin mover la pagina
    const cont = document.getElementById("log");
    const relTop = linea.getBoundingClientRect().top
                 - cont.getBoundingClientRect().top
                 + cont.scrollTop;
    cont.scrollTop = relTop - cont.clientHeight / 2 + linea.offsetHeight / 2;
  },
};

export default log;
