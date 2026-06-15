window.addEventListener("DOMContentLoaded", () => {

    showRulesOnce(
        "reaction",
`REACTION GAME RULES:

- Wait for the countdown
- After a random delay the button appears
- Click it as fast as possible
- Lower time = better score`
    );

});

let startTime = 0;

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function randomColor() {

    const colors = [
        "#ff4444",
        "#44ff44",
        "#4444ff",
        "#ffff44",
        "#ff44ff",
        "#44ffff"
    ];

    return colors[Math.floor(Math.random() * colors.length)];
}

async function startGame() {

    const box = document.getElementById("box");
    const result = document.getElementById("result");

    result.textContent = "";

    box.innerHTML = "";
    box.style.background = "black";

    for (let i = 3; i >= 1; i--) {

        box.innerHTML =
            `<div class="countdown">${i}</div>`;

        await sleep(1000);
    }

    box.innerHTML = "";

    await sleep(500 + Math.random() * 2500);

    spawnButton();
}

function spawnButton() {

    const box = document.getElementById("box");

    box.innerHTML = "";

    box.style.background = randomColor();

    const btn = document.createElement("button");

    btn.id = "clickBtn";
    btn.textContent = "CLICK ME";

    const maxX = box.clientWidth - 100;
    const maxY = box.clientHeight - 50;

    btn.style.left = Math.random() * maxX + "px";
    btn.style.top = Math.random() * maxY + "px";

    startTime = Date.now();

    btn.onclick = async () => {

    const reaction = Date.now() - startTime;

    document.getElementById("result").textContent =
        `Reaction: ${reaction} ms`;

    await updateScore("reaction", reaction);

    fetchLeaderboard("reaction");


    setTimeout(() => {
        startGame();
    }, 1000);
};

    box.appendChild(btn);
}