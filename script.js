let userScore = 0;
let compScore = 0;
const userScorePara = document.querySelector("#you");
const compScorePara = document.querySelector("#com");
let result = document.querySelector(".result");
const showWinner = (userWin) => {
  if (userWin) {
    msg.innerText = `You win ! `;
    userScore++;
    userScorePara.innerText = userScore;
    result.style.backgroundColor = "green";
  } else {
    msg.innerText = "You Lose ";
    result.style.backgroundColor = "red";
    compScore++;
    compScorePara.innerText = compScore;
  }
};

const choice = document.querySelectorAll(".choice div");
const msg = document.querySelector("#msg");

const genCompChoice = () => {
  const option = ["rock", "scissor", "paper"];
  const rdmIdx = Math.floor(Math.random() * 3);
  return option[rdmIdx];
};
const drawGame = () => {
  msg.innerText = "Game was draw !";
  result.style.backgroundColor = "black";
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (compChoice === userChoice) {
    drawGame();
  } else {
    let userWin;

    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissor" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }

    showWinner(userWin);
  }
};

choice.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
