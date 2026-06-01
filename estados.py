
BLANCO   = "□"        # celda vacia
MARCADO  = "◆"        # ya procesado
ACEPTAR  = "ACEPTAR"
RECHAZAR = "RECHAZAR"
MAX_PASOS = 50000

INFO_ESTADOS = [
    { "nombre": "q0",           "desc": "Busca el primer simbolo sin procesar" },
    { "nombre": "buscar:<c>",   "desc": "Avanza → hasta el final recordando '<c>'" },
    { "nombre": "verificar:<c>","desc": "Retrocede ← buscando el par de '<c>'" },
    { "nombre": "regresar",     "desc": "Regresa ← al inicio para el siguiente ciclo" },
    { "nombre": "ACEPTAR",      "desc": "Todos los pares coinciden — ES palindromo" },
    { "nombre": "RECHAZAR",     "desc": "Los extremos no coinciden — NO es palindromo" },
]
