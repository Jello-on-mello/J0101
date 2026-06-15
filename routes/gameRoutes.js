const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const gameController = require("../controllers/gameController");

router.get("/games", auth, gameController.getGameList);

router.get("/game/:gameName", auth, gameController.loadGame);

module.exports = router;