let gameSeq = [];
let userSeq = [];

let gameStarted = false;
let level = 0;

let btns = ['red', 'yellow', 'green', 'purple'];
let h2 = document.querySelector("h2");
let inpBox = document.querySelector(".input");

document.addEventListener("keypress", () => {
    if (gameStarted == false) {
        console.log("Game Started!!");
        gameStarted = true;

        inpBox.classList.add("dis-none");
        inpBox.firstChild.value = '';
        levelUp();
    }

})



function gameFlash(btn) {
    btn.classList.add("gameFlash");
    setTimeout(() => {
        btn.classList.remove("gameFlash");
    }, 100);
}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(() => {
        btn.classList.remove("userFlash");
    }, 100);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    // genrate random color
    let randIndex = Math.floor(Math.random() * 4);
    let randColor = btns[randIndex];
    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);


}

function checkAns(indx) {
    if (userSeq[indx] === gameSeq[indx]) {
        if (gameSeq.length == userSeq.length) {
            setTimeout(levelUp, 300)
        }
        console.log("Same Value");
    } else {
        console.log("game over");
        h2.innerHTML = `Game Over! Your Score is <b>${level}</b>. <br> Press Any Key to start`;

        inpBox.classList.remove("dis-none");
        document.querySelector('body').style.backgroundColor = "red";
        setTimeout(() => {
            document.querySelector('body').style.backgroundColor = "white";
        }, 150);
        reset();
    }
}

function btnPress() {
    if (!gameStarted) return;

    let btn = this;
    userFlash(btn);

    let userColor = this.getAttribute("id");
    userSeq.push(userColor);
    console.log(userSeq);

    checkAns(userSeq.length - 1);
}

let allBtn = document.querySelectorAll(".btn");
for (btn of allBtn) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    gameSeq = [];
    userSeq = [];
    gameStarted = false;
    level = 0;
}