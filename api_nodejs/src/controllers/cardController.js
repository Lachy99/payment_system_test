const cardService = require("../services/cardService");

exports.addCard = async (req, res) => {
  try {
    const cardData = req.body;

    const newCard = await cardService.addCardService(cardData);

    res.status(201).json({
      message: "Tarjeta registrada exitosamente",
      card: newCard,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getCards = async (req, res) => {
  try {
    const { userId } = req.query;

    let cards;

    if (userId) {
      cards = await cardService.getCardsByUserService(userId);
    } else {
      cards = await cardService.getAllCardsService();
    }

    res.status(200).json(cards);
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor." });
  }
};
