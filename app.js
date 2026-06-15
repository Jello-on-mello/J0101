const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// view engine
app.set("view engine", "ejs");

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));
app.use((req, res, next) => {
    res.locals.user = req.session.user;
    next();
});


// DB CONNECT
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

app.use(express.json());

// ROUTES
app.use("/", require("./routes/authRoutes"));
app.use("/", require("./routes/leaderboardRoutes"));
app.use("/", require("./routes/reviewRoutes"));
app.use("/", require("./routes/gameRoutes"));
app.use("/", require("./routes/userRoutes"));

// HOME
app.get("/", (req, res) => {
    res.render("home", { user: req.session.user });
});

// START SERVER
app.listen(process.env.PORT, () => {
    console.log("Server running on port", process.env.PORT);
});