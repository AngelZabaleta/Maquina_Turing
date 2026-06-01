
from estados import BLANCO, MARCADO, ACEPTAR, RECHAZAR


def q0(simbolo):
    if simbolo == BLANCO:
        return (BLANCO,  0, ACEPTAR,          "Cinta lista → es palindromo!")
    if simbolo == MARCADO:
        return (MARCADO,+1, "q0",              "Saltar marcado →")
    return     (MARCADO,+1, "buscar:"+simbolo, f"Marcar '{simbolo}' e ir a buscar su par →")


def buscar(simbolo, letra):
    if simbolo == BLANCO:
        return (BLANCO, -1, "verificar:"+letra, f"Fin de cinta, retroceder a verificar '{letra}' ←")
    return     (simbolo,+1, "buscar:"+letra,     "Avanzando →")


def verificar(simbolo, letra):
    if simbolo == MARCADO:
        return (MARCADO,-1, "verificar:"+letra, "Saltar marcado ←")
    if simbolo == BLANCO:
        return (BLANCO,  0, ACEPTAR,            "Solo queda el centro → palindromo!")
    if simbolo == letra:
        return (MARCADO,-1, "regresar",         f"Par '{letra}'='{letra}' ✓ regresar ←")
    return     (simbolo, 0, RECHAZAR,           f"'{letra}' != '{simbolo}' → no es palindromo ✗")


def regresar(simbolo):
    if simbolo == BLANCO:
        return (BLANCO, +1, "q0",       "Inicio de cinta → nuevo ciclo")
    return     (simbolo,-1, "regresar", "Regresando ←")


def aplicar(estado, simbolo):
    if estado == "q0":                  return q0(simbolo)
    if estado.startswith("buscar:"):    return buscar(simbolo, estado.split(":")[1])
    if estado.startswith("verificar:"): return verificar(simbolo, estado.split(":")[1])
    if estado == "regresar":            return regresar(simbolo)
    return None


