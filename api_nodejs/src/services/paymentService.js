const db = require("../config/database");
const Joi = require("joi");
const axios = require("axios");

const paymentSchema = Joi.object({
  userId: Joi.number().integer().positive().required(),
  cardId: Joi.number().integer().positive().required(),
  monto: Joi.number().positive().precision(2).required(),
});

exports.createPaymentService = async (paymentData) => {
  const { error } = paymentSchema.validate(paymentData);
  if (error) {
    throw new Error(`Datos del pago inválidos: ${error.details[0].message}`);
  }

  const { userId, cardId, monto } = paymentData;

  const cardValidationQuery = `
    SELECT id FROM tarjetas 
    WHERE id = $1 AND usuario_id = $2
  `;
  const cardValidationValues = [cardId, userId];

  try {
    const cardCheck = await db.query(cardValidationQuery, cardValidationValues);

    if (cardCheck.rows.length === 0) {
      throw new Error("La tarjeta especificada no pertenece al usuario.");
    }
  } catch (validationError) {
    throw new Error(validationError.message);
  }

  let paymentStatus;

  try {
    const pythonServiceUrl = "http://localhost:5000/process_payment";
    const response = await axios.post(pythonServiceUrl, { monto });
    paymentStatus = response.data.status;
  } catch (serviceError) {
    console.error(
      "Error al contactar el servicio de pagos en Python:",
      serviceError.message
    );
    throw new Error(
      "El servicio de procesamiento de pagos no está disponible en este momento."
    );
  }

  const queryText = `
    INSERT INTO pagos(usuario_id, tarjeta_id, monto, estado)
    VALUES($1, $2, $3, $4)
    RETURNING *
  `;
  const values = [userId, cardId, monto, paymentStatus];

  try {
    const { rows } = await db.query(queryText, values);
    return rows[0];
  } catch (dbError) {
    if (dbError.code === "23503") {
      throw new Error("El usuario o la tarjeta especificados no existen.");
    }
    throw dbError;
  }
};

exports.getPaymentsByUserService = async (userId) => {
  if (isNaN(parseInt(userId))) {
    throw new Error("El ID de usuario debe ser un número.");
  }

  const queryText =
    "SELECT id, tarjeta_id, monto, estado, fecha_pago FROM pagos WHERE usuario_id = $1 ORDER BY fecha_pago DESC";
  const values = [userId];

  const { rows } = await db.query(queryText, values);
  return rows;
};
