const express = require("express");
const router = express.Router();

const Score = require("../models/Score");
const leaderboardController = require("../controllers/leaderboardController");

router.get("/leaderboard", leaderboardController.getLeaderboard);

router.post("/score", leaderboardController.addScore);

router.get("/leaderboard/:game", async (req, res) => {
    try {
        const game = req.params.game;

        const sortOrder = game === "reaction" ? 1 : -1;

        const scores = await Score.find({ game })
            .populate("user", "username")
            .sort({ score: sortOrder })
            .limit(10);

        res.json(scores);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;