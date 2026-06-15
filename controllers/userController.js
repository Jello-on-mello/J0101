const User = require("../models/User");
const Score = require("../models/Score");
const Review = require("../models/Review");

exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.session.user._id);

        const scores = await Score.find({ user: user._id })
            .sort({ game: 1 });

        const reviews = await Review.find({ user: user._id })
            .sort({ createdAt: -1 });

        res.render("profile", {
            user,
            scores,
            reviews
        });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
};