const express = require("express");
const router = express.Router();

const review = require("../controllers/reviewController");
const auth = require("../middleware/auth");
const reviewOwner = require("../middleware/reviewOwner");

// LIST
router.get("/reviews", review.getReviews);

// CREATE
router.post("/reviews", auth, review.createReview);

// EDIT
router.get("/reviews/edit/:id",reviewOwner,review.getEdit);
router.post("/reviews/edit/:id",reviewOwner,review.updateReview);

// DELETE
router.post("/reviews/delete/:id", reviewOwner, review.deleteReview);

module.exports = router;