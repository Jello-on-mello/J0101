window.addEventListener("DOMContentLoaded", () => {
    showRulesOnce(
        "clickspeed",
`CLICK SPEED RULES:

- Press Start
- Countdown starts from 3
- You have 5 seconds
- Click the red button as many times as possible
- Highest score wins`
    );

    const startBtn = document.getElementById("startBtn");
    const clickBtn = document.getElementById("clickBtn");
    const timerText = document.getElementById("timer");
    const scoreText = document.getElementById("score");

    let clicks = 0;
    let running = false;
    let interval = null;
    let lastClickTime = 0;

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    startBtn.addEventListener("click", async () => {
        if (running) return;

        startBtn.style.display = "none";
        clickBtn.style.display = "none";

        scoreText.textContent = "Clicks: 0";

        for (let i = 3; i > 0; i--) {
            timerText.textContent = "Starting in: " + i;
            await sleep(1000);
        }

        clicks = 0;
        running = true;
        lastClickTime = Date.now();

        timerText.textContent = "Time: 5.0";
        clickBtn.style.display = "inline-block";
        clickBtn.disabled = false;

        const startTime = Date.now();

        interval = setInterval(() => {
            const elapsed = (Date.now() - startTime) / 1000;
            const timeLeft = Math.max(0, 5 - elapsed);

            timerText.textContent = "Time: " + timeLeft.toFixed(1);

            if (timeLeft <= 0) {
                clearInterval(interval);
                interval = null;
                running = false;

                clickBtn.style.display = "none";
                clickBtn.disabled = true;
                startBtn.style.display = "inline-block";

                updateScore("clickspeed", clicks).then(() => {
                    fetchLeaderboard("clickspeed");
                });
            }
        }, 50);
    });

    clickBtn.addEventListener("click", () => {
        if (!running) return;

        clicks++;
        scoreText.textContent = "Clicks: " + clicks;

        const now = Date.now();
        const diff = now - lastClickTime;
        lastClickTime = now;

        const intensity = Math.max(2, Math.min(18, 20 - diff / 15));

        clickBtn.style.setProperty("--shake", intensity + "px");
        clickBtn.classList.remove("shake");
        void clickBtn.offsetWidth;
        clickBtn.classList.add("shake");
    });
});