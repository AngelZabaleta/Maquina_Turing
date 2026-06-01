#coordina la cinta y las transiciones

from cinta import Cinta
from transiciones import aplicar
from estados import ACEPTAR, RECHAZAR, MAX_PASOS


class MaquinaTuring:

    def __init__(self, palabra):
        self.palabra   = palabra.strip().lower()
        self.cinta     = Cinta(self.palabra)
        self.cabezal   = 1
        self.estado    = "q0"
        self.pasos     = 0
        self.termino   = False
        self.historial = []
        self._guardar("Estado inicial")

    def paso(self):
        if self.termino:
            return
        simbolo = self.cinta.leer(self.cabezal)
        resultado = aplicar(self.estado, simbolo)
        if resultado is None:
            self.estado = RECHAZAR
            self.termino = True
            self._guardar("Sin regla definida")
            return
        escribir, mover, siguiente, desc = resultado
        self.cinta.escribir(self.cabezal, escribir)
        self.cabezal += mover
        self.estado   = siguiente
        self.pasos   += 1
        self._guardar(desc)
        if self.estado in (ACEPTAR, RECHAZAR):
            self.termino = True

    def correr(self):
        while not self.termino and self.pasos < MAX_PASOS:
            self.paso()
        return self.acepto

    @property
    def acepto(self):
        return self.estado == ACEPTAR

    def _guardar(self, desc):
        self.historial.append({
            "paso":    self.pasos,
            "estado":  self.estado,
            "lee":     self.cinta.leer(self.cabezal),
            "desc":    desc,
            "ventana": self.cinta.ventana(self.cabezal)
        })
