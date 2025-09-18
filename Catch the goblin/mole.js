let currentGoblin;
let currBomb;
let score = 0;
let gameOver = false;
let timer = 60;
let timerInterval; // Declare timerInterval outside of startTimer

window.onload = function() {
    setGame();
}

function setGame() {
    // Set up the grid for the game board in html
    for(let i=0; i<9; i++) {
        let tile = document.createElement("div");
        tile.id = i.toString();
        tile.addEventListener("click", selectTile);
        document.getElementById("board").appendChild(tile);
    }

    setInterval(setMole, 1000);
    setInterval(setPlant, 2000);

    startTimer();
}

function getRandomTile() {
    return Math.floor(Math.random() * 9).toString();
}

function setMole() {
    if (gameOver) {
        return;
    }

    if (currentGoblin) {
        currentGoblin.innerHTML = "";
    }

    let mole = document.createElement("img");
    mole.src = "./goblin.png";

    let num = getRandomTile();
    if (currBomb && currBomb.id == num) {
        return;
    }
    currentGoblin = document.getElementById(num);
    currentGoblin.appendChild(mole);
}

function setPlant() {
    if (gameOver) {
        return;
    }

    if (currBomb) {
        currBomb.innerHTML = "";
    }

    let plant = document.createElement("img");
    plant.src = "./granade2.png";

    let num = getRandomTile();
    if (currentGoblin && currentGoblin.id == num) {
        return;
    }
    currBomb = document.getElementById(num);
    currBomb.appendChild(plant);
}

function selectTile() {
    if (gameOver) {
        return;
    }

    if (this == currentGoblin) {
        score += 10;
        document.getElementById("score").innerText = score.toString();
    } else if (this == currBomb) {
        gameOver = true;
        clearInterval(timerInterval); // Stop the timer
        document.getElementById("score").innerText = "Game Over: " + score.toString();
    }
}

function startTimer() {
    timerInterval = setInterval(function() {
        timer--;
        if (timer < 0) {
            gameOver = true;
            clearInterval(timerInterval); // Stop the timer
            document.getElementById("score").innerText = "Game Over: " + score.toString();
        } else {
            document.getElementById("timer").innerText = timer.toString();
        }
    }, 1000);
}