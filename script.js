// script.js
let total = 0;

// Create an instance of the AdvancedMathChallengeAI class
const creativeChittiAI = new AdvancedMathChallengeAI();

function addNumber(num) {
  total += num;
  document.getElementById("display").textContent = total;

  if (creativeChittiAI.exerciseActive) {
    creativeChittiAI.onCalculatorClick(num);
  }
}

function resetCalculator() {
  total = 0;
  document.getElementById("display").textContent = total;
}

// AI Challenge Functions

function startNewChallenge() {
  resetCalculator(); // clear display
  creativeChittiAI.generateAdvancedExercise();

  // The AI class now enables buttons itself, but we also enable challenge controls
  document.getElementById("check-answer-btn").disabled = false;
  document.getElementById("hint-btn").disabled = false;
}

function submitAnswer() {
  // Pass the current total from the main calculator to the AI
  creativeChittiAI.currentTotal = total;
  creativeChittiAI.checkAnswer();

  // The AI will disable buttons after checking
}

function requestHint() {
  creativeChittiAI.showAdvancedHint();
}

// These are now handled inside the AI class, but we keep them for backward compatibility
function disableCalculatorButtons() {
  document.querySelectorAll('.buttons button').forEach(btn => btn.disabled = true);
}

function enableCalculatorButtons() {
  document.querySelectorAll('.buttons button').forEach(btn => btn.disabled = false);
}