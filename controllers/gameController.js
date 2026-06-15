const path = require("path");
const Score = require("../models/Score");
const Review = require("../models/Review");

// LIST OF GAMES
exports.getGameList = (req, res) => {

    const games = [
        { name: "tictactoe", title: "Tic Tac Toe" },
        { name: "memory", title: "Memory Match" },
        { name: "reaction", title: "Reaction Time" },
        { name: "clickspeed", title: "Click Speed" }
    ];

    res.render("gamelist", { games });  
};

exports.loadGame = async (req, res) => {

    const gameName = req.params.gameName;

    const allowed = ["tictactoe", "memory", "reaction", "clickspeed"];

    if (!allowed.includes(gameName)) {
        return res.status(404).render("404");
    }

    const scores = await Score.find({ game: gameName })
        .populate("user")
        .sort({ score: -1 })
        .limit(10);

    const reviews = await Review.find({ game: gameName })
        .populate("user")
        .sort({ createdAt: -1 });

    // render dynamic EJS file
    res.render(`games/${gameName}`, {
    user: req.session.user,
    gameName,
    scores,
    reviews
});
};