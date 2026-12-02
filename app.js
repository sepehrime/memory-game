document.addEventListener("keypress", resetGame);
let collection = [];
let userSequence = [];
let level = 1;
const colors = ["red", "green", "yellow", "blue"];
const msg = document.querySelector("h1");
const redBtn = document.querySelector(".red");
const greenBtn = document.querySelector(".green");
const yellowBtn = document.querySelector(".yellow");
const blueBtn = document.querySelector(".blue");

function gameOver() {
  document.querySelector("body").classList.add("game-over");
}

function resetGame() {
  document.querySelector("body").classList.remove("game-over");
}
function nextColor() {
  const next = colors[Math.floor(Math.random() * 4)];
  collection.push(next);
  console.log(collection);
}

nextColor();
// record clicking each color and add it to userSeq
document.querySelectorAll(".btn").forEach((button, index) => {
  button.addEventListener("click", () => {
    // nextColor();
    userSequence.push(button.dataset.key);
    console.log(userSequence);
  });
});
// Reset the game
document.querySelector(".reset").addEventListener("click", () => {
  collection = [];
  userSequence = [];
  console.log(collection, userSequence);
  msg.textContent = "Game Over! Press a key to reset!";
});
