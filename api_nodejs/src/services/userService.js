const db = require("../config/database");
const Joi = require("joi");

const userSchema = Joi.object({
  nombre: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
});

exports.createUserService = async (userData) => {
  const { error } = userSchema.validate(userData);
  if (error) {
    throw new Error(`Validación fallida: ${error.details[0].message}`);
  }

  const { nombre, email } = userData;

  const queryText =
    "INSERT INTO usuarios(nombre, email) VALUES($1, $2) RETURNING *";
  const values = [nombre, email];

  try {
    const { rows } = await db.query(queryText, values);
    return rows[0];
  } catch (dbError) {
    if (dbError.code === "23505") {
      throw new Error("El correo electrónico ya está registrado.");
    }
    throw dbError;
  }
};

exports.getAllUsersService = async () => {
  const queryText =
    "SELECT id, nombre, email, fecha_creacion FROM usuarios ORDER BY id ASC";
  const { rows } = await db.query(queryText);
  return rows;
};
