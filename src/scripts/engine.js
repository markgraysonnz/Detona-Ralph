const state = {
    view: {
        squares: document.querySelectorAll(".square"),
        enemy: document.querySelector(".enemy"),
        timeLeft: document.querySelector("#time-left"),
        score: document.querySelector("#score"),
        lives: document.querySelector("#lives"),
        gameOver: document.querySelector("#game-over"),
        finalScore: document.querySelector("#final-score"),
        retryButton: document.querySelector("#retry-button")
    },
    values: {
        timeID: null,
        countDownTimerId: null,
        gameVelocity: 1000,
        hitPosition: 0,
        result: 0,
        curretTime: 60,
        lives: 3,
        isGameOver: false,
    },
};

function countDown() {
    state.values.curretTime--;
    state.view.timeLeft.textContent = state.values.curretTime;

    if (state.values.curretTime <= 0){
        endGame();
    }
}

function playSound(){
    let audio = new Audio("./src/audios/body-hit-sound-effect.mp3");
    audio.volume = 0.2;
    audio.play();
}

function randomSquare(){
    state.view.squares.forEach((square) =>{
        square.classList.remove("enemy");
    });

    let randomNumber = Math.floor(Math.random() * 9);
    let randomSquare = state.view.squares[randomNumber];
    randomSquare.classList.add("enemy");
    state.values.hitPosition = randomSquare.id;
}

function moveEnemy(){
    state.values.timerId = setInterval(randomSquare, state.values.gameVelocity);
}

function addListenerHitBox(){
    state.view.squares.forEach((square) => {
        square.addEventListener("mousedown", ()=> {
            if (state.values.isGameOver) {
                return;
            }

            if(square.id === state.values.hitPosition){
                state.values.result++;
                state.view.score.textContent = state.values.result;
                state.values.hitPosition = null;
                playSound();
            } else {
                state.values.lives--;
                state.view.lives.textContent = `x${state.values.lives}`;

                if (state.values.lives <= 0) {
                    endGame();
                }
            }
        });
    });
}

function endGame() {
    state.values.isGameOver = true;
    clearInterval(state.values.countDownTimerId);
    clearInterval(state.values.timerId);
    state.view.finalScore.textContent = `Seu resultado: ${state.values.result}`;
    state.view.gameOver.classList.remove("hidden");
}

function initialize() {
    state.values.countDownTimerId = setInterval(countDown, 1000);
    moveEnemy();
    addListenerHitBox();
    state.view.retryButton.addEventListener("click", () => {
        window.location.reload();
    });
}

initialize();
