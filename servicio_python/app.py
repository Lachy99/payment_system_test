import random
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/process_payment', methods=['POST'])
def process_payment():
    """
    Simula el procesamiento de un pago.
    Recibe un JSON con un 'monto'.
    Responde aleatoriamente si el pago fue aprobado (80%) o rechazado (20%).
    """
    if not request.is_json:
        return jsonify({"error": "La petición debe ser de tipo JSON"}), 400

    data = request.get_json()
    monto = data.get('monto')

    if monto is None:
        return jsonify({"error": "Falta el campo 'monto' en la petición"}), 400

    status = random.choices(['aprobado', 'rechazado'], weights=[80, 20], k=1)[0]

    if status == 'aprobado':
        return jsonify({
            "status": "aprobado",
            "message": "El pago ha sido procesado exitosamente."
        }), 200
    else:
        return jsonify({
            "status": "rechazado",
            "message": "El pago fue rechazado por la entidad financiera."
        }), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)