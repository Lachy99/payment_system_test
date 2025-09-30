const db = require("../config/database");
const Joi = require("joi");

const cardSchema = Joi.object({
  userId: Joi.number().integer().positive().required(),
  cardNum: Joi.string().creditCard().required(),
  expDate: Joi.string()
    .pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)
    .required(),
  cvv: Joi.string().min(3).max(4).required(),
});

exports.addCardService = async (cardData) => {
  const { error } = cardSchema.validate(cardData);
  if (error) {
    throw new Error(
      `Datos de la tarjeta inválidos: ${error.details[0].message}`
    );
  }

  const { userId, cardNum, expDate, cvv } = cardData;

  const queryText = `
      INSERT INTO tarjetas(usuario_id, numero_tarjeta, fecha_expiracion, cvv) 
      VALUES($1, $2, $3, $4) 
      RETURNING id, usuario_id, numero_tarjeta, fecha_expiracion
    `;
  const values = [userId, cardNum, expDate, cvv];

  try {
    const { rows } = await db.query(queryText, values);
    if (rows.length === 0) {
      throw new Error("No se pudo registrar la tarjeta.");
    }
    return rows[0];
  } catch (dbError) {
    if (dbError.code === "23503") {
      throw new Error("El usuario especificado no existe.");
    }
    if (dbError.code === "23505") {
      throw new Error(
        "El numero con el que fue registrada la tarjeta ya existe."
      );
    }
    throw dbError;
  }
};

exports.getAllCardsService = async () => {
  const queryText = `
    SELECT 
      t.id, 
      t.usuario_id, 
      u.email as usuario_email, 
      t.numero_tarjeta, 
      t.fecha_expiracion, 
      t.fecha_creacion
    FROM tarjetas t
    JOIN usuarios u ON t.usuario_id = u.id
    ORDER BY t.id ASC
  `;
  const { rows } = await db.query(queryText);
  return rows;
};

exports.getCardsByUserService = async (userId) => {
  if (isNaN(parseInt(userId))) {
    throw new Error("El ID de usuario debe ser un número.");
  }

  const queryText =
    "SELECT id, usuario_id, numero_tarjeta, fecha_expiracion, fecha_creacion FROM tarjetas WHERE usuario_id = $1 ORDER BY fecha_creacion DESC";
  const values = [userId];

  const { rows } = await db.query(queryText, values);
  return rows;
};
