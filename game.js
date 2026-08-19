// ---------- 1. GET PLAYER NAMES (redirect back to login if missing) ----------
const player1Name = localStorage.getItem("player1Name");
const player2Name = localStorage.getItem("player2Name");

if (!player1Name || !player2Name) {
    window.location.href = "login.html";
}

// ---------- 2. GRAB ELEMENTS ----------

const boxes = document.querySelectorAll(".box");
const resetBtn = document.getElementById("resetBtn");
const newGameBtn = document.getElementById("newGameBtn");

const usernameDisplay = document.getElementById("usernameDisplay");
const player1NameEl = document.getElementById("player1Name");
const player2NameEl = document.getElementById("player2Name");

const box1 = document.getElementById("box1"); // O => player1
const box2 = document.getElementById("box2"); // X => player2

const result1 = document.getElementById("result1");
const result2 = document.getElementById("result2");

let turnO = true;
let gameOver = false;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 4, 8],
    [2, 4, 6],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
];

// ---------- 3. APPLY NAMES TO THE PAGE ----------

const applyNames = () => {
    usernameDisplay.textContent = `${player1Name} and ${player2Name}`;
    player1NameEl.textContent = player1Name;
    player2NameEl.textContent = player2Name;
};

applyNames();

// ---------- 4. BOARD INTERACTIONS ----------

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (gameOver || box.innerText !== "") return;

        box.style.color = "beige";
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

// ---------- 5. WIN / DRAW LOGIC ----------

const checkWinner = () => {
    for (let pattern of winPatterns) {
        const pos1 = boxes[pattern[0]].innerText;
        const pos2 = boxes[pattern[1]].innerText;
        const pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "" && pos1 === pos2 && pos2 === pos3) {
            highlightWinningCells(pattern);
            endGame(pos1); // "O" or "X"
            return;
        }
    }

    // No winner yet — check draw (all boxes filled)
    const allFilled = [...boxes].every((box) => box.innerText !== "");
    if (allFilled) {
        endGame(null); // draw
    }
};

const highlightWinningCells = (pattern) => {
    pattern.forEach((i) => boxes[i].classList.add("win-cell"));
};

const endGame = (winnerSymbol) => {
    gameOver = true;
    boxes.forEach((box) => (box.disabled = true));

    if (winnerSymbol === null) {
        // Draw
        result1.classList.add("draw");
        result2.classList.add("draw");
        result1.querySelector(".result-text").textContent = "IT'S A DRAW! 🤝";
        result2.querySelector(".result-text").textContent = "IT'S A DRAW! 🤝";
    } else if (winnerSymbol === "O") {
        // Player 1 wins
        result1.classList.add("win");
        result2.classList.add("lose");
        result1.querySelector(".result-text").textContent = `${player1Name} COOKKED!! 🔥`;
        result2.querySelector(".result-text").textContent = `${player2Name} GOT FRIED!! 😏`;
        box1.classList.add("winner-glow");
        box2.classList.add("loser-shake");
        launchConfetti();
    } else {
        // Player 2 wins
        result2.classList.add("win");
        result1.classList.add("lose");
        result2.querySelector(".result-text").textContent = `${player2Name} COOKKED!! 🔥`;
        result1.querySelector(".result-text").textContent = `${player1Name} GOT FRIED!! 😏`;
        box2.classList.add("winner-glow");
        box1.classList.add("loser-shake");
        launchConfetti();
    }

    newGameBtn.classList.remove("hidden");
};

// ---------- 6. RESET (mid-game or after game ends) ----------

const resetBoard = () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
        box.classList.remove("win-cell");
    });

    turnO = true;
    gameOver = false;

    [result1, result2].forEach((r) => {
        r.classList.remove("win", "lose", "draw");
        r.querySelector(".result-text").textContent = "";
    });

    box1.classList.remove("winner-glow", "loser-shake");
    box2.classList.remove("winner-glow", "loser-shake");

    newGameBtn.classList.add("hidden");
};

resetBtn.addEventListener("click", resetBoard);
newGameBtn.addEventListener("click", resetBoard);

// ---------- 7. CONFETTI CELEBRATION (lightweight, no external library) ----------

const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");

const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
};
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const confettiColors = ["#FFD27A", "#F5E6D3", "#9A6A50", "#ff6b6b", "#6bffb8", "#6bb8ff"];

function launchConfetti() {
    const pieces = [];
    const pieceCount = 160;

    for (let i = 0; i < pieceCount; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: -20 - Math.random() * canvas.height * 0.5,
            size: 6 + Math.random() * 6,
            color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
            speedY: 2 + Math.random() * 3,
            speedX: -2 + Math.random() * 4,
            rotation: Math.random() * 360,
            rotationSpeed: -6 + Math.random() * 12,
        });
    }

    let frame = 0;
    const maxFrames = 200;

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        pieces.forEach((p) => {
            p.x += p.speedX;
            p.y += p.speedY;
            p.rotation += p.rotationSpeed;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
            ctx.restore();
        });

        frame++;
        if (frame < maxFrames) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    animate();
}