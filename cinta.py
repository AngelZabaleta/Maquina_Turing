
from estados import BLANCO

VENTANA = 15  # cuantas celdas se ven en la animacion


class Cinta:

    def __init__(self, palabra):
        self.celdas = [BLANCO] + list(palabra) + [BLANCO, BLANCO]

    def leer(self, pos):
        if pos < 0 or pos >= len(self.celdas):
            return BLANCO
        return self.celdas[pos]

    def escribir(self, pos, simbolo):
        while pos >= len(self.celdas):
            self.celdas.append(BLANCO)
        self.celdas[pos] = simbolo

    def ventana(self, cabezal):
        # Retorna las celdas visibles centradas en el cabezal
        inicio = cabezal - (VENTANA // 2)
        return [
            { "sym": self.leer(i), "active": i == cabezal }
            for i in range(inicio, inicio + VENTANA)
        ]
