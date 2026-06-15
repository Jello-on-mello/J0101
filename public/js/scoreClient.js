async function updateScore(game, score) {
    try {
        const res = await fetch("/score", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ game, score })
        });

        const data = await res.json();

        if (data.updated) {
            await fetchLeaderboard(game);
        }

        return data;
    } catch (err) {
        console.error("Score update error:", err);
        return { updated: false };
    }
}

async function fetchLeaderboard(game) {
    try {
        const res = await fetch(`/leaderboard/${game}`);
        const scores = await res.json();

        const leaderboard = document.getElementById("leaderboard");

        if (!leaderboard) {
            console.error("Leaderboard element not found");
            return;
        }

        leaderboard.innerHTML = "";

        if (scores.length === 0) {
            leaderboard.innerHTML = "<li>No scores yet</li>";
            return;
        }

        scores.forEach((score, index) => {
            const li = document.createElement("li");

            li.textContent =
                `${index + 1}. ${score.user.username} - ${score.score}`;

            leaderboard.appendChild(li);
        });
    } catch (err) {
        console.error("Leaderboard fetch error:", err);
    }
}

function startLiveLeaderboard(game) {
    fetchLeaderboard(game);

    setInterval(() => {
        fetchLeaderboard(game);
    }, 1000);
}