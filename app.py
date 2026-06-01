# servidor Flask, solo las rutas

from flask import Flask, render_template, request, jsonify
from turing import MaquinaTuring
from estados import INFO_ESTADOS

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/verificar", methods=["POST"])
def verificar():
    palabra = request.get_json().get("palabra", "").strip().lower()

    if not palabra:              return jsonify({"error": "Escribe una palabra"}), 400
    if not palabra.isalpha():   return jsonify({"error": "Solo letras"}), 400
    if len(palabra) > 25:       return jsonify({"error": "Maximo 25 letras"}), 400

    mt = MaquinaTuring(palabra)
    mt.correr()

    return jsonify({
        "palabra":   mt.palabra,
        "acepto":    mt.acepto,
        "pasos":     mt.pasos,
        "historial": mt.historial
    })


@app.route("/estados")
def estados():
    return jsonify(INFO_ESTADOS)


if __name__ == "__main__":
    print("\n  http://localhost:5050\n")
    app.run(debug=True, port=5050)
# app.py — servidor Flask, solo las rutas

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/verificar", methods=["POST"])
def verificar():
    palabra = request.get_json().get("palabra", "").strip().lower()

    if not palabra:              return jsonify({"error": "Escribe una palabra"}), 400
    if not palabra.isalpha():   return jsonify({"error": "Solo letras"}), 400
    if len(palabra) > 25:       return jsonify({"error": "Maximo 25 letras"}), 400

    mt = MaquinaTuring(palabra)
    mt.correr()

    return jsonify({
        "palabra":   mt.palabra,
        "acepto":    mt.acepto,
        "pasos":     mt.pasos,
        "historial": mt.historial
    })


@app.route("/estados")
def estados():
    return jsonify(INFO_ESTADOS)


if __name__ == "__main__":
    print("\n  http://localhost:5050\n")
    app.run(debug=True, port=5050)
