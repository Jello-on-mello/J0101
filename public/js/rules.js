function showRulesOnce(gameKey, text) {
    const key = "rules_shown_" + gameKey;

    if (sessionStorage.getItem(key)) return;

    sessionStorage.setItem(key, "true");

    setTimeout(() => {
        alert(text);
    }, 300);
}