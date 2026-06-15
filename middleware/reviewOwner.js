const Review = require("../models/Review");

module.exports = async (req, res, next) => {

    if (!req.session.user) {
        return res.redirect("/login");
    }

    const review = await Review.findById(req.params.id);

    if (!review) {
        return res.status(404).send("Review not found");
    }

    if (review.user.toString() !== req.session.user._id.toString()) {
        return res.status(403).send("Forbidden");
    }

    next();
};