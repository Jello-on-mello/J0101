window.addEventListener("DOMContentLoaded", () => {
    showRulesOnce(
        "memory",
`MEMORY GAME RULES:

- 5x5 board of hidden cards
- Match pairs to gain points
- 3 wrong attempts in a row = game over
- Score = total correct matches`
    );

    const game = document.getElementById("game");
    const status = document.getElementById("status");

    let first = null;
    let second = null;
    let lock = false;
    let score = 0;
    let wrong = 0;
    let gameOver = false;

    function buildBoard() {
        first = null;
        second = null;
        lock = false;
        score = 0;
        wrong = 0;
        gameOver = false;

        status.textContent = "Score: 0 | Mistakes: 0/5";
        game.innerHTML = "";

        const values = [];
        const letters = "A B C D E F G H I J K L".split(" ");

        letters.forEach(letter => {
            values.push(letter);
            values.push(letter);
        });

        values.push("X");
        values.sort(() => Math.random() - 0.5);

        values.forEach(value => {
            const card = document.createElement("div");
            card.className = "card";
            card.textContent = "?";
            card.dataset.value = value;
            card.dataset.matched = "false";

            card.addEventListener("click", () => handleCardClick(card));

            game.appendChild(card);
        });
    }

    function handleCardClick(card) {
        if (gameOver || lock) return;
        if (card.dataset.matched === "true") return;
        if (card === first) return;

        card.textContent = card.dataset.value;

        if (!first) {
            first = card;
            return;
        }

        second = card;
        lock = true;

        setTimeout(() => {
            if (first.dataset.value === second.dataset.value) {
                first.dataset.matched = "true";
                second.dataset.matched = "true";

                score++;
                wrong = 0;

                status.textContent = `Score: ${score} | Mistakes: ${wrong}/5`;

                updateScore("memory", score).then(() => {
                    fetchLeaderboard("memory");
                });
            } else {
                wrong++;

                first.textContent = "?";
                second.textContent = "?";

                status.textContent = `Score: ${score} | Mistakes: ${wrong}/5`;
            }

            first = null;
            second = null;
            lock = false;

            if (wrong >= 5) {
                endGame();
            }
        }, 500);
    }

    function endGame() {
        gameOver = true;

        status.textContent =
            `GAME OVER! Final Score: ${score}. Restarting...`;

        setTimeout(() => {
            buildBoard();
        }, 2000);
    }

    buildBoard();
});