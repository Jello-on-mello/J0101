# 🎮 GameHub

![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-success)
![EJS](https://img.shields.io/badge/Frontend-EJS-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

A web application built with **Node.js**, **Express**, **MongoDB**, and **EJS** that allows users to play browser games, compete on leaderboards, and leave reviews.

---

## 👤 User System

* User registration
* User login/logout
* Password hashing
* User profile page
* Session-based authentication

### Tic Tac Toe

* Play against a bot
* Choose X or O
* Win streak system
* Best streak saved automatically

### Memory Game

* 5x5 memory board
* 3 mistakes in a row = game over
* Automatic restart
* Best score tracking

### Reaction Time

* Countdown before each round
* Random delay before button appears
* Measures reaction speed
* Lowest reaction time wins

### Click Speed Test

* Countdown before start
* 5-second challenge
* Dynamic click counter
* Best score tracking

## Leaderboards

* Global leaderboard page
* Individual leaderboards for each game
* Automatic score updates
* Best score only is stored

## Reviews

* Leave reviews for games
* Rate games from 1–5 stars
* Edit own reviews
* Delete own reviews
* Sort and filter reviews


#  Project Structure

```txt
GameHub/
│
├── controllers/
├── middleware/
├── models/
├── routes/
├── public/
│   ├── css/
│   └── js/
├── views/
│   ├── games/
│   └── partials/
│
├── README.md
├── LICENSE
├── package.json
└── app.js
```

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/USERNAME/REPOSITORY.git
cd REPOSITORY
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Configure Environment

Create a `.env` file:

```env
MONGO_URI=mongodb://localhost:27017/gamehub
SESSION_SECRET=your_secret
```

## 4. Start MongoDB

Make sure MongoDB is running.

## 5. Run Application

```bash
npm start
```

Application will be available at:

```txt
http://localhost:3000
```

---

#  Endpoints

## Authentication

| Method | Endpoint  |
| ------ | --------- |
| GET    | /register |
| POST   | /register |
| GET    | /login    |
| POST   | /login    |
| GET    | /logout   |

---

## Profile

| Method | Endpoint |
| ------ | -------- |
| GET    | /profile |

---

## Games

| Method | Endpoint         |
| ------ | ---------------- |
| GET    | /games           |
| GET    | /game/tictactoe  |
| GET    | /game/memory     |
| GET    | /game/reaction   |
| GET    | /game/clickspeed |

---

## Leaderboards

| Method | Endpoint           |
| ------ | ------------------ |
| GET    | /leaderboard       |
| GET    | /leaderboard/:game |
| POST   | /score             |

---

## Reviews

| Method | Endpoint            |
| ------ | ------------------- |
| GET    | /reviews            |
| POST   | /reviews            |
| GET    | /reviews/edit/:id   |
| POST   | /reviews/edit/:id   |
| POST   | /reviews/delete/:id |