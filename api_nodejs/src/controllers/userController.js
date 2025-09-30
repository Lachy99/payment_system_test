const userService = require("../services/userService");

exports.createUser = async (req, res) => {
  try {
    const userData = req.body;

    const newUser = await userService.createUserService(userData);

    res.status(201).json({
      message: "Usuario creado exitosamente",
      user: newUser,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const allUsers = await userService.getAllUsersService();
    res.status(200).json(allUsers);
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor." });
  }
};
