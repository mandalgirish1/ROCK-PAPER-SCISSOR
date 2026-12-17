let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const resetBtn = document.querySelector("#reset-btn");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"]; //rock,paper,scissors;
  const randid = Math.floor(Math.random() * 3);
  return options[randid];
};

const drawGame = () => {
  console.log("game was draw");
  msg.innerText = "Game was draw...! paly again.";
  msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    console.log("you win");
    msg.innerText = "you win...! you beat computer..$";
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    console.log("you lose");
    msg.innerText = " you lose...! computer beat you..@";
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  console.log("user choice =", userChoice);
  // generate copmuter choice .
  const CompChoice = genCompChoice();
  console.log("compchoice = ", CompChoice);

  if (userChoice === CompChoice) {
    //draw game;
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      //scissors,paper
      userWin = CompChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      // rock,scissors.
      userWin = CompChoice === "scissors" ? false : true;
    } else {
      //rock,paper
      userWin = CompChoice === "rock" ? false : true;
    }
    showWinner(userWin);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
