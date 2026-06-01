// estados.js — unica responsabilidad: panel de tarjetas de estados

import api from "./api.js";

const panelEstados = {
  datos: [],

  async cargar() {
    this.datos = await api.obtenerEstados();
    this.dibujar(null);
  },

  dibujar(estadoActivo) {
    const grilla = document.getElementById("grillaEstados");
    grilla.innerHTML = "";
    this.datos.forEach((e) => {
      const activo =
        estadoActivo &&
        (estadoActivo === e.nombre ||
          (e.nombre === "buscar:<c>"    && estadoActivo.startsWith("buscar:")) ||
          (e.nombre === "verificar:<c>" && estadoActivo.startsWith("verificar:")));
      const div = document.createElement("div");
      div.className = "estado-card" + (activo ? " activo" : "");
      div.innerHTML = `<div class="estado-nombre">${e.nombre}</div>
                       <div class="estado-desc">${e.desc}</div>`;
      grilla.appendChild(div);
    });
  },
};

export default panelEstados;
