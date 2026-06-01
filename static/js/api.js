// api.js — unica responsabilidad: hablar con el servidor Flask

const api = {
  async verificar(palabra) {
    const r = await fetch("/verificar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ palabra }),
    });
    return r.json();
  },

  async obtenerEstados() {
    return (await fetch("/estados")).json();
  },
};

export default api;
