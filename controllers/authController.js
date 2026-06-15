const User = require("../models/User");
const bcrypt = require("bcrypt");

// REGISTER PAGE
exports.getRegister = (req, res) => {
    res.render("register");
};

// REGISTER POST
exports.postRegister = async (req, res) => {

    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
        username,
        email,
        password: hashedPassword
    });

    res.redirect("/login");
};

// LOGIN PAGE
exports.getLogin = (req, res) => {
    res.render("login");
};

// LOGIN POST
exports.postLogin = async (req, res) => {

    const user = await User.findOne({ email: req.body.email });

    if (!user) return res.redirect("/login");

    const ok = await bcrypt.compare(req.body.password, user.password);

    if (!ok) return res.redirect("/login");

    req.session.user = user;

    res.redirect("/");
};

// LOGOUT
exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect("/");
};