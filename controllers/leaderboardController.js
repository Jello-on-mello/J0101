const Score = require("../models/Score");

exports.getLeaderboard = async (req, res) => {
    try {
        const { game, sort } = req.query;

        const filter = {};

        if (game) {
            filter.game = game;
        }

        let sortOption = { score: -1 };

        if (sort === "score_asc") {
            sortOption = { score: 1 };
        }

        if (sort === "score_desc") {
            sortOption = { score: -1 };
        }

        if (sort === "newest") {
            sortOption = { createdAt: -1 };
        }

        if (sort === "oldest") {
            sortOption = { createdAt: 1 };
        }

        const scores = await Score.find(filter)
            .populate("user", "username")
            .sort(sortOption);

        res.render("leaderboard", {
            scores,
            selectedGame: game || "",
            selectedSort: sort || "score_desc"
        });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
};

exports.addScore = async (req, res) => {
    try {
        if (!req.session.user) {
            return res.status(401).json({ updated: false });
        }

        const { game, score } = req.body;
        const userId = req.session.user._id;
        const newScore = Number(score);

        let existing = await Score.findOne({
            user: userId,
            game
        });

        if (!existing) {
            await Score.create({
                user: userId,
                game,
                score: newScore
            });

            return res.json({
                updated: true,
                newBest: newScore
            });
        }

        const isBetter =
            game === "reaction"
                ? newScore < existing.score
                : newScore > existing.score;

        if (isBetter) {
            existing.score = newScore;
            await existing.save();

            return res.json({
                updated: true,
                newBest: newScore
            });
        }

        return res.json({
            updated: false,
            newBest: existing.score
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ updated: false });
    }
};