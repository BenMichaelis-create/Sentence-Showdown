let sentences = [];
let currentRound = [];
let nextRound = [];
let matchIndex = 0;
let roundNumber = 1;

const inputStage = document.getElementById("input-stage");
const matchStage = document.getElementById("match-stage");
const finalStage = document.getElementById("final-stage");

const startBtn = document.getElementById("start-btn");
const chooseA = document.getElementById("chooseA");
const chooseB = document.getElementById("chooseB");
const sentenceA = document.getElementById("sentenceA");
const sentenceB = document.getElementById("sentenceB");
const roundInfo = document.getElementById("round-info");
const matchInfo = document.getElementById("match-info");
const finalFourList = document.getElementById("final-four");
const copyBtn = document.getElementById("copy-btn");

// Shuffle helper
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function startTournament() {
  const inputText = document.getElementById("sentence-input").value.trim();
  sentences = inputText.split("\n").map(s => s.trim()).filter(s => s.length > 0);

  if (sentences.length !== 16) {
    alert("Please enter exactly 16 sentences.");
    return;
  }

  shuffle(sentences);
  currentRound = sentences;
  nextRound = [];
  roundNumber = 1;
  matchIndex = 0;

  inputStage.classList.add("hidden");
  matchStage.classList.remove("hidden");

  showMatch();
}

function showMatch() {
  if (matchIndex >= currentRound.length) {
    // Round finished
    currentRound = nextRound;
    nextRound = [];
    matchIndex = 0;
    roundNumber++;

    if (currentRound.length === 4) {
      revealFinalFour();
      return;
    }
  }

  roundInfo.textContent = `Round ${roundNumber}`;
  matchInfo.textContent = `Match ${matchIndex / 2 + 1} of ${currentRound.length / 2}`;

  sentenceA.textContent = currentRound[matchIndex];
  sentenceB.textContent = currentRound[matchIndex + 1];
}

function chooseWinner(winner) {
  if (winner === "A") {
    nextRound.push(currentRound[matchIndex]);
  } else {
    nextRound.push(currentRound[matchIndex + 1]);
  }

  matchIndex += 2;
  showMatch();
}

function revealFinalFour() {
  matchStage.classList.add("hidden");
  finalStage.classList.remove("hidden");

  // Shuffle final 4 so no implied ranking
  shuffle(currentRound);

  finalFourList.innerHTML = "";
  currentRound.forEach((sentence, idx) => {
    const li = document.createElement("li");
    li.textContent = sentence;
    li.style.animationDelay = `${idx * 0.5}s`;
    finalFourList.appendChild(li);
  });
}

function copyFinalFour() {
  const text = Array.from(finalFourList.querySelectorAll("li"))
    .map(li => li.textContent)
    .join("\n");

  navigator.clipboard.writeText(text).then(() => {
    alert("Final Four copied to clipboard!");
  });
}

startBtn.addEventListener("click", startTournament);
chooseA.addEventListener("click", () => chooseWinner("A"));
chooseB.addEventListener("click", () => chooseWinner("B"));
copyBtn.addEventListener("click", copyFinalFour);
