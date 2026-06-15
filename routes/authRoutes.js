const express = require("express");
const router = express.Router();

const auth = require("../controllers/authController");

// REGISTER
router.get("/register", auth.getRegister);
router.post("/register", auth.postRegister);

// LOGIN
router.get("/login", auth.getLogin);
router.post("/login", auth.postLogin);

// LOGOUT
router.get("/logout", auth.logout);

module.exports = router;