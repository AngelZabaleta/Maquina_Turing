// app.js — coordinador principal
// Importa los modulos y los conecta con el DOM

import api          from "./api.js";
import cinta        from "./cinta.js";
import log          from "./log.js";
import panelEstados from "./estados.js";
import grafo        from "./grafo.js";

const app = {
  historial: [],
  indice: 0,
  reproduciendo: false,
  timer: null,

  async init() {
    await panelEstados.cargar();
    document.getElementById("seccionEstados").classList.remove("oculto");

    document.getElementById("btnVerificar").onclick  = () => this.verificar();
    document.getElementById("btnInicio").onclick     = () => { this.parar(); this.ir(0); };
    document.getElementById("btnAnterior").onclick   = () => { this.parar(); this.ir(this.indice - 1); };
    document.getElementById("btnSiguiente").onclick  = () => { this.parar(); this.ir(this.indice + 1); };
    document.getElementById("btnFinal").onclick      = () => { this.parar(); this.ir(this.historial.length - 1); };
    document.getElementById("btnPlay").onclick       = () => this.togglePlay();

    document.getElementById("campo").addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.verificar();
    });
    document.getElementById("campo").addEventListener("input", function () {
      this.value = this.value.replace(/[^a-zA-Z]/g, "").toLowerCase();
    });
    document.getElementById("vel").addEventListener("input", function () {
      document.getElementById("velVal").textContent = this.value;
    });
  },

  async verificar() {
    const palabra = document.getElementById("campo").value.trim().toLowerCase();
    document.getElementById("error").textContent = "";

    if (!palabra) {
      document.getElementById("error").textContent = "Escribe una palabra";
      return;
    }

    this.parar();
    const btn = document.getElementById("btnVerificar");
    btn.disabled = true;
    btn.textContent = "Calculando...";

    try {
      const datos = await api.verificar(palabra);
      if (datos.error) {
        document.getElementById("error").textContent = datos.error;
        return;
      }

      this.historial = datos.historial;
      this.indice    = 0;

      const res = document.getElementById("resultado");
      res.className = datos.acepto ? "tarjeta resultado-si" : "tarjeta resultado-no";
      res.classList.remove("oculto");
      document.getElementById("resTexto").textContent = datos.acepto
        ? `"${datos.palabra}" es un palindromo ✓`
        : `"${datos.palabra}" no es un palindromo ✗`;
      document.getElementById("resSub").textContent = `${datos.pasos} pasos ejecutados`;

      ["seccionCinta", "seccionLog", "seccionEstados"].forEach((id) =>
        document.getElementById(id).classList.remove("oculto")
      );

      log.construir(datos.historial);
      this.ir(0);
      this.habilitarBotones(true);
    } catch {
      document.getElementById("error").textContent = "Error al conectar";
    } finally {
      btn.disabled = false;
      btn.textContent = "Verificar";
    }
  },

  ir(i) {
    i = Math.max(0, Math.min(i, this.historial.length - 1));
    this.indice = i;
    const h = this.historial[i];

    const pct = this.historial.length > 1
      ? ((i / (this.historial.length - 1)) * 100).toFixed(1)
      : 100;
    document.getElementById("barra").style.width = pct + "%";

    cinta.dibujar(h.ventana);

    document.getElementById("descPaso").innerHTML  = `<span>${h.estado}</span>${h.desc}`;
    document.getElementById("infoEstado").textContent = h.estado;
    document.getElementById("infoPaso").textContent   = h.paso;
    document.getElementById("infoLee").textContent    = h.lee;

    log.resaltar(i);
    panelEstados.dibujar(h.estado);
    grafo.resaltar(h.estado);

    document.getElementById("btnAnterior").disabled  = i === 0;
    document.getElementById("btnInicio").disabled    = i === 0;
    document.getElementById("btnSiguiente").disabled = i === this.historial.length - 1;
    document.getElementById("btnFinal").disabled     = i === this.historial.length - 1;
  },

  togglePlay() {
    if (this.reproduciendo) {
      this.parar();
    } else {
      if (this.indice >= this.historial.length - 1) this.ir(0);
      this.reproduciendo = true;
      document.getElementById("btnPlay").textContent = "⏸ Pausar";
      document.getElementById("btnPlay").classList.add("activo");
      this.avanzar();
    }
  },

  avanzar() {
    if (!this.reproduciendo) return;
    const vel = parseInt(document.getElementById("vel").value);
    this.timer = setTimeout(() => {
      if (this.indice < this.historial.length - 1) {
        this.ir(this.indice + 1);
        this.avanzar();
      } else {
        this.parar();
      }
    }, 1100 - vel * 100);
  },

  parar() {
    this.reproduciendo = false;
    clearTimeout(this.timer);
    const btn = document.getElementById("btnPlay");
    if (btn) {
      btn.textContent = "▶ Iniciar";
      btn.classList.remove("activo");
    }
  },

  habilitarBotones(on) {
    ["btnInicio", "btnAnterior", "btnPlay", "btnSiguiente", "btnFinal"].forEach(
      (id) => (document.getElementById(id).disabled = !on)
    );
  },
};

window.addEventListener("DOMContentLoaded", () => app.init());
