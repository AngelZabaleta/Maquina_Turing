// grafo.js — unica responsabilidad: resaltar el nodo activo en el grafo SVG

const grafo = {
  resaltar(estadoActivo) {
    document.querySelectorAll(".gn").forEach((g) => g.classList.remove("gn-activo"));
    if (!estadoActivo) return;

    const mapa = {
      "ACEPTAR":  "gn-ACEPTAR",
      "RECHAZAR": "gn-RECHAZAR",
      "q0":       "gn-q0",
      "regresar": "gn-regresar",
    };

    let id = mapa[estadoActivo]
          ?? (estadoActivo.startsWith("buscar:")    ? "gn-buscar"    : null)
          ?? (estadoActivo.startsWith("verificar:") ? "gn-verificar" : null);

    if (id) document.getElementById(id)?.classList.add("gn-activo");
  },
};

export default grafo;
