const Review = require("../models/Review");

exports.getReviews = async (req, res) => {
    try {
        const { game, rating, sort } = req.query;

        const filter = {};

        if (game) {
            filter.game = game;
        }

        if (rating) {
            filter.rating = Number(rating);
        }

        let sortOption = { createdAt: -1 };

        if (sort === "newest") {
            sortOption = { createdAt: -1 };
        }

        if (sort === "oldest") {
            sortOption = { createdAt: 1 };
        }

        if (sort === "rating_high") {
            sortOption = { rating: -1 };
        }

        if (sort === "rating_low") {
            sortOption = { rating: 1 };
        }

        const reviews = await Review.find(filter)
            .populate("user", "username")
            .sort(sortOption);

        res.render("reviews", {
            reviews,
            selectedGame: game || "",
            selectedRating: rating || "",
            selectedSort: sort || "newest"
        });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
};

exports.createReview = async (req, res) => {
    try {
        if (!req.session.user) {
            return res.redirect("/login");
        }

        await Review.create({
            user: req.session.user._id,
            game: req.body.game,
            rating: Number(req.body.rating),
            comment: req.body.comment
        });

        res.redirect(req.get("referer") || "/reviews");

    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
};

exports.getEdit = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).send("Review not found");
        }

        res.render("reviewEdit", { review });

    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
};

exports.updateReview = async (req, res) => {
    try {
        await Review.findByIdAndUpdate(req.params.id, {
            rating: Number(req.body.rating),
            comment: req.body.comment
        });

        res.redirect("/reviews");

    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
};

exports.deleteReview = async (req, res) => {
    try {
        await Review.findByIdAndDelete(req.params.id);

        res.redirect("/reviews");

    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
};