let gameSeq = [];
let userSeq = [];
let started = false;
let btns = ["yellow", "red", "blue", "green"];
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("Game Started");
    started = true;
    levelup();
  }
});

//function for computer button flashes
function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(() => {
    btn.classList.remove("flash");
  }, 250);
}

//function for User button flashes
function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(() => {
    btn.classList.remove("userflash");
  }, 250);
}

function levelup() {
  userSeq = [];
  level++;
  h2.innerText = `Level ${level}`;

  //random button choose
  let randomNum = Math.floor(Math.random() * 3);
  let randomColor = btns[randomNum];
  let randombtn = document.querySelector(`.${randomColor}`);
  gameSeq.push(randomColor);
  gameFlash(randombtn);
}

//adding event listner for user click
function btnpress() {
  let btn = this;
  userFlash(btn);

  userColor = btn.getAttribute("id");
  userSeq.push(userColor);
  checkAns(userSeq.length - 1);
}
let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns) {
  btn.addEventListener("click", btnpress);
}

// function to check matches user input with game sequence
function checkAns(idx) {
  if (userSeq[idx] == gameSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(() => {
        levelup();
      }, 1000);
    }
  } else {
    h2.innerHTML = `Game Over, Your Score is <b>${level}</b> <br> Press any key to Restart`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(() => {
      document.querySelector("body").style.backgroundColor = "white";
    }, 200);
    reset();
  }
}

//function to reset the game
function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}
