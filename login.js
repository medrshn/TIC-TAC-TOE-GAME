const player1Input = document.getElementById("player1Input");
const player2Input = document.getElementById("player2Input");
const proveBtn = document.getElementById("proveBtn");
const errorMsg = document.getElementById("errorMsg");

const clearErrors = () => {
    errorMsg.textContent = "";
    player1Input.classList.remove("input-error");
    player2Input.classList.remove("input-error");
};

proveBtn.addEventListener("click", () => {
    const name1 = player1Input.value.trim();
    const name2 = player2Input.value.trim();

    clearErrors();

    // Validation: both names required
    if (!name1 || !name2) {
        errorMsg.textContent = "Bro Seriously...!!😑Even my Grandma knew it.🚬";
        errorMsg.style.fontSize = "18px";
        if (!name1) player1Input.classList.add("input-error");
        if (!name2) player2Input.classList.add("input-error");
        return;
    }

    if (name1.toLowerCase() === name2.toLowerCase()) {
        errorMsg.textContent = "PLAYERS CAN'T SHARE THE SAME NAME ⚠";
        player1Input.classList.add("input-error");
        player2Input.classList.add("input-error");
        return;
    }

    // Save names so the game page can read them

    localStorage.setItem("player1Name", name1);
    localStorage.setItem("player2Name", name2);

    window.location.href = "game.html";
});

// Allow pressing Enter in either field to submit

[player1Input, player2Input].forEach((input) => {
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") proveBtn.click();
    });
});