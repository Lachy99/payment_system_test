const express = require("express");
const router = express.Router();
const cardController = require("../controllers/cardController");

router.post("/", cardController.addCard);
router.get("/", cardController.getCards);

module.exports = router;
