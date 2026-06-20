// Advanced AI Exercise System for Creative Chitti - Hyper Enhanced Version
class AdvancedMathChallengeAI {
  constructor() {
    this.currentExercise = null;
    this.exerciseActive = false;
    this.clicksUsed = 0;
    this.currentTotal = 0;
    this.score = 0;
    this.totalExercises = 0;
    this.perfectSolutions = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.timeStarted = null;
    this.averageTime = 0;
    this.playerLevel = 1;
    this.experience = 0;
    this.achievements = new Set();
    this.exerciseHistory = {}; // pattern -> {attempts, successes, avgEfficiency}
    this.adaptiveDifficulty = 0.5;

    // New: timer and history log
    this.timerInterval = null;
    this.timeRemaining = 0;
    this.historyLog = []; // stores {target, pattern, clicks, optimal, success, efficiency, time}

    this.learningProfile = {
      strengths: [],
      weaknesses: [],
      preferredPatterns: []
    };

    this.exercisePatterns = {
      powers_of_ten: { weight: 1.0, complexity: 0.2 },
      palindromes: { weight: 0.8, complexity: 0.4 },
      fibonacci_like: { weight: 0.6, complexity: 0.6 },
      prime_sums: { weight: 0.7, complexity: 0.7 },
      geometric_sequences: { weight: 0.5, complexity: 0.8 },
      factorial_approximations: { weight: 0.4, complexity: 0.9 },
      mathematical_constants: { weight: 0.3, complexity: 1.0 }
    };

    this.hintStrategies = {
      decomposition: "Break the number into smaller, manageable parts",
      pattern_recognition: "Look for patterns or sequences in the target number",
      optimization: "Consider the most efficient path using the fewest clicks",
      mathematical_insight: "Think about the mathematical properties of this number",
      working_backwards: "Start from the target and work backwards to find the path",
      place_value: "Consider the place values and build from largest to smallest",
      shortcuts: "Look for mathematical shortcuts or elegant solutions"
    };

    this.achievementDefinitions = {
      first_perfect: { name: "Perfect Start", desc: "Complete your first exercise with optimal clicks", icon: "⭐" },
      speed_demon: { name: "Speed Demon", desc: "Complete an exercise in under 10 seconds", icon: "⚡" },
      streak_5: { name: "On Fire", desc: "Get 5 perfect solutions in a row", icon: "🔥" },
      streak_10: { name: "Unstoppable", desc: "Get 10 perfect solutions in a row", icon: "💫" },
      mathematician: { name: "Mathematician", desc: "Complete 50 exercises", icon: "🎓" },
      pattern_master: { name: "Pattern Master", desc: "Solve 10 different pattern types", icon: "🧩" },
      efficiency_expert: { name: "Efficiency Expert", desc: "Maintain 90%+ efficiency over 20 exercises", icon: "🎯" },
      level_10: { name: "Expert", desc: "Reach level 10", icon: "👑" },
      big_numbers: { name: "Big Number Handler", desc: "Solve a number over 10 million", icon: "🌟" },
      lightning_fast: { name: "Lightning Fast", desc: "Average under 15 seconds per exercise over 10 exercises", icon: "⚡️" }
    };
  }

  // ---------- Core Generation ----------
  generateAdvancedExercise() {
    // Stop any previous timer
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }

    const baseComplexity = Math.min(0.9, this.adaptiveDifficulty + (this.playerLevel - 1) * 0.1);
    const pattern = this.selectPattern(baseComplexity);

    let exercise;
    switch (pattern) {
      case 'powers_of_ten':
        exercise = this.generatePowersOfTenExercise(baseComplexity);
        break;
      case 'palindromes':
        exercise = this.generatePalindromeExercise(baseComplexity);
        break;
      case 'fibonacci_like':
        exercise = this.generateFibonacciLikeExercise(baseComplexity);
        break;
      case 'prime_sums':
        exercise = this.generatePrimeSumExercise(baseComplexity);
        break;
      case 'geometric_sequences':
        exercise = this.generateGeometricExercise(baseComplexity);
        break;
      case 'factorial_approximations':
        exercise = this.generateFactorialExercise(baseComplexity);
        break;
      case 'mathematical_constants':
        exercise = this.generateMathConstantExercise(baseComplexity);
        break;
      default:
        exercise = this.generateDynamicExercise(baseComplexity);
    }

    this.currentExercise = {
      ...exercise,
      pattern: pattern,
      timeLimit: this.calculateTimeLimit(exercise.difficulty),
      bonusMultiplier: this.calculateBonusMultiplier(pattern, baseComplexity)
    };

    this.exerciseActive = true;
    this.clicksUsed = 0;
    this.currentTotal = 0;
    this.timeStarted = Date.now();
    this.timeRemaining = this.currentExercise.timeLimit;

    // Enable everything
    this.enableButtons();
    this.enableChallengeButtons();

    // Start timer
    this.startTimer();

    this.updateAdvancedUI();
  }

  // ---------- Timer ----------
  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.timeRemaining = Math.max(0, this.currentExercise.timeLimit - (Date.now() - this.timeStarted) / 1000);
      this.updateTimerDisplay();
      if (this.timeRemaining <= 0) {
        this.handleTimeUp();
      }
    }, 500);
  }

  updateTimerDisplay() {
    const timerEl = document.getElementById('timer-display');
    if (timerEl) {
      timerEl.textContent = `⏱️ ${Math.ceil(this.timeRemaining)}s`;
    }
  }

  // ---------- Exercise Generation Helpers ----------
  generatePowersOfTenExercise(complexity) {
    const bases = [1, 11, 101, 111, 1001, 1010, 1100, 1110, 1111];
    const multipliers = [1, 10, 100, 1000, 10000, 100000, 1000000];
    const complexityIndex = Math.floor(complexity * (bases.length - 1));
    const base = bases[complexityIndex];
    const multiplier = multipliers[Math.floor(complexity * (multipliers.length - 1))];
    const target = base * multiplier;
    const minClicks = this.calculateOptimalClicks(target);
    return {
      target,
      minClicks,
      difficulty: this.getDifficultyLabel(complexity),
      points: Math.round(50 + complexity * 100),
      explanation: `This is ${base} × ${multiplier}, representing powers of 10 patterns`
    };
  }

  generatePalindromeExercise(complexity) {
    const palindromes = [11, 101, 111, 121, 131, 141, 151, 161, 171, 181, 191,
      1001, 1111, 1221, 1331, 1441, 1551, 2112, 2222, 3223,
      10001, 10101, 10201, 11011, 11111, 11211, 12121, 12221];
    const index = Math.floor(complexity * complexity * (palindromes.length - 1));
    const target = palindromes[Math.min(index, palindromes.length - 1)];
    return {
      target,
      minClicks: this.calculateOptimalClicks(target),
      difficulty: this.getDifficultyLabel(complexity),
      points: Math.round(60 + complexity * 120),
      explanation: `${target} is a palindrome - it reads the same forwards and backwards`
    };
  }

  generateFibonacciLikeExercise(complexity) {
    const fibNumbers = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584];
    const consecutiveSums = [3, 6, 10, 15, 21, 28, 36, 45, 55, 66, 78, 91, 105, 120, 136, 153];
    const allNumbers = [...fibNumbers, ...consecutiveSums];
    const multiplier = Math.floor(1 + complexity * 100);
    const baseNumber = allNumbers[Math.floor(complexity * (allNumbers.length - 1))];
    const target = baseNumber * multiplier;
    return {
      target,
      minClicks: this.calculateOptimalClicks(target),
      difficulty: this.getDifficultyLabel(complexity),
      points: Math.round(70 + complexity * 140),
      explanation: `This number follows a mathematical sequence pattern`
    };
  }

  generatePrimeSumExercise(complexity) {
    const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
    const numPrimes = Math.max(2, Math.floor(2 + complexity * 4));
    let target = 0;
    for (let i = 0; i < numPrimes; i++) {
      target += primes[Math.floor(Math.random() * Math.min(primes.length, 10 + complexity * 15))];
    }
    const multiplier = Math.floor(1 + complexity * 1000);
    target *= multiplier;
    return {
      target,
      minClicks: this.calculateOptimalClicks(target),
      difficulty: this.getDifficultyLabel(complexity),
      points: Math.round(80 + complexity * 160),
      explanation: `This number is related to prime number combinations`
    };
  }

  generateGeometricExercise(complexity) {
    const bases = [2, 3, 5, 7, 11];
    const base = bases[Math.floor(complexity * (bases.length - 1))]; // fixed out-of-bounds
    const power = Math.floor(1 + complexity * 8);
    const target = Math.pow(base, power) + Math.floor(complexity * 1000);
    return {
      target,
      minClicks: this.calculateOptimalClicks(target),
      difficulty: this.getDifficultyLabel(complexity),
      points: Math.round(90 + complexity * 180),
      explanation: `This number is based on geometric progression: ${base}^${power} with variations`
    };
  }

  generateFactorialExercise(complexity) {
    const factorials = [1, 2, 6, 24, 120, 720, 5040, 40320, 362880];
    const index = Math.floor(complexity * (factorials.length - 1));
    const baseFactorial = factorials[index];
    const variation = Math.floor(complexity * 500);
    const target = baseFactorial + variation;
    return {
      target,
      minClicks: this.calculateOptimalClicks(target),
      difficulty: this.getDifficultyLabel(complexity),
      points: Math.round(100 + complexity * 200),
      explanation: `This number is close to ${index + 1}! (factorial) with modifications`
    };
  }

  generateMathConstantExercise(complexity) {
    const constants = {
      pi: 3141592653589793,
      e: 2718281828459045,
      phi: 1618033988749895,
      sqrt2: 1414213562373095
    };
    const constantNames = Object.keys(constants);
    const chosenConstant = constantNames[Math.floor(Math.random() * constantNames.length)];
    const constantValue = constants[chosenConstant];
    const digits = Math.floor(3 + complexity * 8);
    const target = parseInt(constantValue.toString().substring(0, digits));
    return {
      target,
      minClicks: this.calculateOptimalClicks(target),
      difficulty: this.getDifficultyLabel(complexity),
      points: Math.round(120 + complexity * 240),
      explanation: `This represents digits from the mathematical constant ${chosenConstant}`
    };
  }

  generateDynamicExercise(complexity) {
    const magnitude = Math.floor(Math.pow(10, 1 + complexity * 6));
    const randomFactor = Math.random() * 0.9 + 0.1;
    const target = Math.floor(magnitude * randomFactor);
    return {
      target,
      minClicks: this.calculateOptimalClicks(target),
      difficulty: this.getDifficultyLabel(complexity),
      points: Math.round(40 + complexity * 80),
      explanation: `A dynamically generated challenge based on your current skill level`
    };
  }

  // ---------- Helpers ----------
  calculateOptimalClicks(target) {
    const buttons = [10000000, 1000000, 100000, 10000, 1000, 100, 10, 1];
    let remaining = target;
    let clicks = 0;
    for (const button of buttons) {
      const times = Math.floor(remaining / button);
      clicks += times;
      remaining -= times * button;
      if (remaining === 0) break;
    }
    return clicks;
  }

  selectPattern(complexity) {
    const availablePatterns = Object.keys(this.exercisePatterns).filter(p =>
      this.exercisePatterns[p].complexity <= complexity + 0.2
    );
    const weights = availablePatterns.map(p => {
      let w = this.exercisePatterns[p].weight;
      if (this.learningProfile.strengths.includes(p)) w *= 1.3;
      if (this.learningProfile.weaknesses.includes(p)) w *= 0.7;
      return w;
    });
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let rand = Math.random() * totalWeight;
    for (let i = 0; i < availablePatterns.length; i++) {
      rand -= weights[i];
      if (rand <= 0) return availablePatterns[i];
    }
    return availablePatterns[availablePatterns.length - 1];
  }

  getDifficultyLabel(complexity) {
    if (complexity < 0.3) return 'easy';
    if (complexity < 0.6) return 'medium';
    if (complexity < 0.8) return 'hard';
    return 'expert';
  }

  calculateTimeLimit(difficulty) {
    const map = { easy: 60, medium: 90, hard: 120, expert: 180 };
    return map[difficulty] || 60;
  }

  calculateBonusMultiplier(pattern, complexity) {
    return 1 + complexity * 0.5 + (this.exercisePatterns[pattern]?.complexity || 0) * 0.3;
  }

  getExpRequiredForNextLevel() {
    return this.playerLevel * 100 + Math.pow(this.playerLevel, 2) * 10;
  }

  calculateOverallEfficiency() {
    if (this.totalExercises === 0) return 100;
    return (this.perfectSolutions / this.totalExercises) * 100;
  }

  // ---------- UI Updates ----------
  updateAdvancedUI() {
    const questionEl = document.getElementById('exercise-question');
    const feedbackEl = document.getElementById('exercise-feedback');
    const clicksEl = document.getElementById('clicks-counter');
    const scoreEl = document.getElementById('score-counter');
    const totalEl = document.getElementById('current-total');

    if (this.currentExercise && this.exerciseActive) {
      const diffEmojis = { easy: '🟢', medium: '🟡', hard: '🟠', expert: '🔴' };
      const timeLeft = Math.ceil(this.timeRemaining);
      questionEl.innerHTML = `
        ${diffEmojis[this.currentExercise.difficulty]} 
        <strong>Challenge Level ${this.playerLevel}:</strong> Create <strong>${this.currentExercise.target}</strong><br>
        <small>Pattern: ${this.currentExercise.pattern.replace('_', ' ')} | 
        Optimal: ${this.currentExercise.minClicks} clicks | 
        Points: ${this.currentExercise.points} × ${this.currentExercise.bonusMultiplier.toFixed(1)} | 
        Time: ${timeLeft}s</small><br>
        <small style="font-style: italic; color: #666;">${this.currentExercise.explanation}</small>
      `;
    } else if (this.currentExercise) {
      // Exercise ended, show target
      questionEl.innerHTML = `
        <strong>Last target:</strong> ${this.currentExercise.target} (${this.currentExercise.pattern.replace('_', ' ')})
      `;
    } else {
      questionEl.innerHTML = `Click "New Challenge" to get your first math exercise!`;
    }

    if (totalEl) totalEl.textContent = `Current Total: ${this.currentTotal}`;
    clicksEl.innerHTML = `
      <div>Clicks: ${this.clicksUsed} | Streak: ${this.streak} | Level: ${this.playerLevel}</div>
      <div style="font-size: 0.8em; color: #666;">EXP: ${this.experience}/${this.getExpRequiredForNextLevel()} | Efficiency: ${this.calculateOverallEfficiency().toFixed(1)}%</div>
    `;
    scoreEl.textContent = `Score: ${this.score} | Exercises: ${this.totalExercises}`;

    this.updateProgressBar();
    this.displayAchievements();
    this.updateTimerDisplay();
    this.renderHistory();
  }

  updateProgressBar() {
    let progressEl = document.getElementById('progress-bar');
    if (!progressEl) {
      progressEl = document.createElement('div');
      progressEl.id = 'progress-bar';
      progressEl.style.cssText = `
        width: 100%; height: 8px; background: #e0e0e0; border-radius: 4px;
        margin: 10px 0; overflow: hidden; position: relative;
      `;
      const statsContainer = document.getElementById('exercise-stats');
      if (statsContainer) {
        statsContainer.appendChild(progressEl);
      }
    }
    const expForNext = this.getExpRequiredForNextLevel();
    const progress = Math.min(100, (this.experience / expForNext) * 100);
    progressEl.innerHTML = `
      <div style="width: ${progress}%; height: 100%; background: linear-gradient(90deg, #4CAF50, #8BC34A); transition: width 0.3s;"></div>
    `;
  }

  displayAchievements() {
    let achievementsEl = document.getElementById('achievements-display');
    if (!achievementsEl) {
      achievementsEl = document.createElement('div');
      achievementsEl.id = 'achievements-display';
      achievementsEl.style.cssText = `
        margin-top: 10px; padding: 10px; background: #f8f9fa; border-radius: 5px;
        font-size: 0.9em; text-align: center;
      `;
      const statsContainer = document.getElementById('exercise-stats');
      if (statsContainer) {
        statsContainer.appendChild(achievementsEl);
      }
    }
    const recent = Array.from(this.achievements).slice(-3);
    if (recent.length > 0) {
      achievementsEl.innerHTML = `<strong>Recent Achievements:</strong> ${recent.map(id =>
        `${this.achievementDefinitions[id].icon} ${this.achievementDefinitions[id].name}`
      ).join(' • ')}`;
    } else {
      achievementsEl.innerHTML = '<em>Complete challenges to earn achievements!</em>';
    }
  }

  renderHistory() {
    const listEl = document.getElementById('history-list');
    if (!listEl) return;
    const items = this.historyLog.slice(-10).reverse();
    listEl.innerHTML = items.map(entry => `
      <li>
        <span>${entry.target} (${entry.pattern})</span>
        <span class="${entry.success ? 'history-success' : 'history-fail'}">
          ${entry.success ? '✅' : '❌'} ${entry.clicks}/${entry.optimal} clicks | ${entry.efficiency.toFixed(0)}%
        </span>
      </li>
    `).join('');
  }

  // ---------- Button Control ----------
  enableButtons() {
    document.querySelectorAll('.buttons button').forEach(btn => btn.disabled = false);
  }

  disableButtons() {
    document.querySelectorAll('.buttons button').forEach(btn => btn.disabled = true);
  }

  enableChallengeButtons() {
    document.getElementById('check-answer-btn').disabled = false;
    document.getElementById('hint-btn').disabled = false;
  }

  disableChallengeButtons() {
    document.getElementById('check-answer-btn').disabled = true;
    document.getElementById('hint-btn').disabled = true;
  }

  // ---------- Interaction ----------
  onCalculatorClick(value) {
    if (!this.exerciseActive) return;
    this.clicksUsed++;
    this.currentTotal += value;
    this.updateAdvancedUI();
    // Time check is now done by timer, so we remove the old check.
  }

  checkAnswer() {
    if (!this.exerciseActive || !this.currentExercise) return;
    const current = this.currentTotal;
    const target = this.currentExercise.target;
    const feedbackEl = document.getElementById('exercise-feedback');
    const timeTaken = (Date.now() - this.timeStarted) / 1000;

    if (current === target) {
      this.handleCorrectAnswer(timeTaken);
    } else {
      this.handleIncorrectAnswer(current, target);
    }
  }

  handleCorrectAnswer(timeTaken) {
    const efficiency = this.calculateAdvancedEfficiency();
    const timeBonus = this.calculateTimeBonus(timeTaken);
    const streakBonus = this.calculateStreakBonus();
    const basePoints = this.currentExercise.points;
    const totalMultiplier = this.currentExercise.bonusMultiplier * timeBonus * streakBonus;
    const pointsEarned = Math.round(basePoints * efficiency * totalMultiplier);

    this.score += pointsEarned;
    this.totalExercises++;
    this.experience += Math.round(pointsEarned / 10);

    const isPerfect = this.clicksUsed === this.currentExercise.minClicks;
    if (isPerfect) {
      this.perfectSolutions++;
      this.streak++;
      this.maxStreak = Math.max(this.maxStreak, this.streak);
    } else {
      this.streak = 0;
    }

    // Log history
    this.addHistoryEntry({
      target: this.currentExercise.target,
      pattern: this.currentExercise.pattern,
      clicks: this.clicksUsed,
      optimal: this.currentExercise.minClicks,
      success: true,
      efficiency: efficiency,
      time: timeTaken
    });

    this.checkLevelUp();
    this.checkAchievements(timeTaken, efficiency);
    this.updateLearningProfile(true);
    this.updateAdaptiveDifficulty(true, efficiency, timeTaken);

    const msg = this.generateSuccessMessage(efficiency, timeTaken, pointsEarned, totalMultiplier);
    document.getElementById('exercise-feedback').innerHTML = `<div class="success">${msg}</div>`;

    this.exerciseActive = false;
    this.disableButtons();
    this.disableChallengeButtons();
    this.stopTimer();
    this.updateAdvancedUI();
  }

  handleIncorrectAnswer(current, target) {
    const feedbackEl = document.getElementById('exercise-feedback');
    this.streak = 0;
    this.updateLearningProfile(false);
    this.updateAdaptiveDifficulty(false, 0, 0);

    // Log history
    const efficiency = this.calculateAdvancedEfficiency();
    const timeTaken = (Date.now() - this.timeStarted) / 1000;
    this.addHistoryEntry({
      target: target,
      pattern: this.currentExercise.pattern,
      clicks: this.clicksUsed,
      optimal: this.currentExercise.minClicks,
      success: false,
      efficiency: efficiency,
      time: timeTaken
    });

    if (current > target) {
      feedbackEl.innerHTML = `<div class="error">❌ Overshot! You have ${current}, but need exactly ${target}. Reset and try a different approach.</div>`;
    } else {
      const diff = target - current;
      const suggestion = this.generateSmartSuggestion(diff);
      feedbackEl.innerHTML = `<div class="info">📊 Current: ${current}, Target: ${target} (${diff} more needed)<br>💡 ${suggestion}</div>`;
    }

    this.exerciseActive = false;
    this.disableButtons();
    this.disableChallengeButtons();
    this.stopTimer();
    this.updateAdvancedUI();
  }

  handleTimeUp() {
    if (!this.exerciseActive) return;
    const feedbackEl = document.getElementById('exercise-feedback');
    feedbackEl.innerHTML = `<div class="error">⏰ Time's up! The target was ${this.currentExercise.target}. Try again!</div>`;
    this.exerciseActive = false;
    this.disableButtons();
    this.disableChallengeButtons();
    this.stopTimer();
    this.updateLearningProfile(false);
    this.updateAdaptiveDifficulty(false, 0, 0);

    // Log history
    this.addHistoryEntry({
      target: this.currentExercise.target,
      pattern: this.currentExercise.pattern,
      clicks: this.clicksUsed,
      optimal: this.currentExercise.minClicks,
      success: false,
      efficiency: 0,
      time: this.currentExercise.timeLimit
    });
    this.updateAdvancedUI();
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  // ---------- Scoring Helpers ----------
  calculateAdvancedEfficiency() {
    const optimal = this.currentExercise.minClicks;
    const actual = this.clicksUsed;
    if (actual === optimal) return 1.0;
    return Math.max(0.1, optimal / actual);
  }

  calculateTimeBonus(timeTaken) {
    const limit = this.currentExercise.timeLimit;
    if (timeTaken < 10) return 2.0;
    if (timeTaken < 20) return 1.5;
    if (timeTaken < limit * 0.5) return 1.2;
    if (timeTaken < limit * 0.8) return 1.0;
    return 0.8;
  }

  calculateStreakBonus() {
    if (this.streak >= 10) return 2.5;
    if (this.streak >= 5) return 2.0;
    if (this.streak >= 3) return 1.5;
    if (this.streak >= 1) return 1.2;
    return 1.0;
  }

  generateSuccessMessage(efficiency, timeTaken, points, multiplier) {
    let msg = `🎉 <strong>Correct!</strong> Target ${this.currentExercise.target} achieved!<br>`;
    if (efficiency === 1.0) msg += `⭐ <strong>Perfect Solution!</strong> Used optimal ${this.clicksUsed} clicks!<br>`;
    else msg += `✅ Used ${this.clicksUsed} clicks (optimal: ${this.currentExercise.minClicks})<br>`;
    if (timeTaken < 15) msg += `⚡ <strong>Lightning Fast!</strong> Completed in ${timeTaken.toFixed(1)}s<br>`;
    if (this.streak > 1) msg += `🔥 <strong>Streak: ${this.streak}!</strong> Keep it up!<br>`;
    msg += `💰 Points: ${points} (${multiplier.toFixed(1)}× multiplier)`;
    return msg;
  }

  generateSmartSuggestion(diff) {
    const buttons = [10000000, 1000000, 100000, 10000, 1000, 100, 10, 1];
    const parts = [];
    let remaining = diff;
    for (const btn of buttons) {
      const times = Math.floor(remaining / btn);
      if (times > 0) {
        parts.push(`${times}×(+${btn})`);
        remaining -= times * btn;
      }
      if (parts.length >= 3) break;
    }
    return `Try: ${parts.join(' + ')}`;
  }

  // ---------- Learning & Adaptation ----------
  updateLearningProfile(success) {
    const pattern = this.currentExercise?.pattern;
    if (!pattern) return;
    if (!this.exerciseHistory[pattern]) {
      this.exerciseHistory[pattern] = { attempts: 0, successes: 0, avgEfficiency: 0 };
    }
    this.exerciseHistory[pattern].attempts++;
    if (success) {
      this.exerciseHistory[pattern].successes++;
      const eff = this.calculateAdvancedEfficiency();
      this.exerciseHistory[pattern].avgEfficiency =
        (this.exerciseHistory[pattern].avgEfficiency + eff) / 2;
    }
    // Recalculate strengths/weaknesses
    this.learningProfile.strengths = [];
    this.learningProfile.weaknesses = [];
    for (const [p, data] of Object.entries(this.exerciseHistory)) {
      if (data.attempts >= 3) {
        const rate = data.successes / data.attempts;
        if (rate >= 0.8 && data.avgEfficiency >= 0.8) this.learningProfile.strengths.push(p);
        else if (rate < 0.5 || data.avgEfficiency < 0.5) this.learningProfile.weaknesses.push(p);
      }
    }
  }

  updateAdaptiveDifficulty(success, efficiency, timeTaken) {
    const adj = success ? (efficiency > 0.8 && timeTaken < 30 ? 0.05 : 0.02) : -0.03;
    this.adaptiveDifficulty = Math.max(0.1, Math.min(1.0, this.adaptiveDifficulty + adj));
  }

  // ---------- Level & Achievements ----------
  checkLevelUp() {
    const expRequired = this.getExpRequiredForNextLevel();
    if (this.experience >= expRequired) {
      this.playerLevel++;
      this.experience -= expRequired; // subtract for progress bar
      const feedbackEl = document.getElementById('exercise-feedback');
      setTimeout(() => {
        feedbackEl.innerHTML = `<div class="success">🎊 <strong>LEVEL UP!</strong> You're now Level ${this.playerLevel}! New challenges unlocked!</div>`;
      }, 2000);
      // Achievement for level 10 is checked in checkAchievements when called
    }
  }

  checkAchievements(timeTaken, efficiency) {
    const newAchievements = [];

    if (!this.achievements.has('first_perfect') && this.perfectSolutions === 1) {
      newAchievements.push('first_perfect');
    }
    if (!this.achievements.has('speed_demon') && timeTaken < 10) {
      newAchievements.push('speed_demon');
    }
    if (!this.achievements.has('streak_5') && this.streak === 5) {
      newAchievements.push('streak_5');
    }
    if (!this.achievements.has('streak_10') && this.streak === 10) {
      newAchievements.push('streak_10');
    }
    if (!this.achievements.has('mathematician') && this.totalExercises >= 50) {
      newAchievements.push('mathematician');
    }
    if (!this.achievements.has('level_10') && this.playerLevel >= 10) {
      newAchievements.push('level_10');
    }
    if (!this.achievements.has('big_numbers') && this.currentExercise?.target > 10000000) {
      newAchievements.push('big_numbers');
    }
    if (!this.achievements.has('pattern_master') && Object.keys(this.exerciseHistory).length >= 10) {
      newAchievements.push('pattern_master');
    }
    // efficiency_expert: 90%+ efficiency over 20 exercises
    if (!this.achievements.has('efficiency_expert') && this.totalExercises >= 20 && this.calculateOverallEfficiency() >= 90) {
      newAchievements.push('efficiency_expert');
    }
    // lightning_fast: average under 15s over 10 exercises
    if (!this.achievements.has('lightning_fast') && this.totalExercises >= 10) {
      // compute average time from historyLog
      const recent = this.historyLog.slice(-10);
      if (recent.length >= 10) {
        const avgTime = recent.reduce((sum, e) => sum + e.time, 0) / recent.length;
        if (avgTime < 15) newAchievements.push('lightning_fast');
      }
    }

    newAchievements.forEach(id => {
      this.achievements.add(id);
      this.showAchievementNotification(id);
    });
  }

  showAchievementNotification(id) {
    const def = this.achievementDefinitions[id];
    const notif = document.createElement('div');
    notif.style.cssText = `
      position: fixed; top: 20px; right: 20px; z-index: 1000;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white; padding: 15px 20px; border-radius: 10px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3); font-weight: bold;
      animation: slideIn 0.5s ease-out; max-width: 300px;
    `;
    notif.innerHTML = `
      ${def.icon} <strong>Achievement Unlocked!</strong><br>
      <div style="font-size: 0.9em; margin-top: 5px;">${def.name}: ${def.desc}</div>
    `;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 4000);

    if (!document.getElementById('achievement-style')) {
      const style = document.createElement('style');
      style.id = 'achievement-style';
      style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // ---------- Hint System ----------
  showAdvancedHint() {
    if (!this.exerciseActive || !this.currentExercise) return;
    const target = this.currentExercise.target;
    const current = this.currentTotal;
    const remaining = target - current;
    const strategies = Object.keys(this.hintStrategies);
    const strategy = strategies[Math.floor(Math.random() * strategies.length)];
    let hint = this.hintStrategies[strategy];

    if (remaining > 0) {
      const optimalPath = this.calculateOptimalPath(remaining);
      hint += `<br><br>💡 <strong>Specific hint:</strong> You need ${remaining} more. `;
      if (strategy === 'decomposition') {
        hint += `Try breaking ${remaining} into: ${optimalPath}`;
      } else if (strategy === 'working_backwards') {
        hint += `Working backwards: ${target} - ${current} = ${remaining}`;
      } else if (strategy === 'pattern_recognition') {
        hint += this.generatePatternHint(target);
      } else {
        hint += `Consider using: ${optimalPath}`;
      }
    }

    if (this.currentExercise.pattern) {
      hint += this.getPatternSpecificHint(this.currentExercise.pattern, target);
    }

    document.getElementById('exercise-feedback').innerHTML = `<div class="hint">💡 <strong>${strategy.replace('_', ' ').toUpperCase()} Strategy:</strong><br>${hint}</div>`;
  }

  calculateOptimalPath(remaining) {
    const buttons = [10000000, 1000000, 100000, 10000, 1000, 100, 10, 1];
    const path = [];
    let temp = remaining;
    for (const btn of buttons) {
      const times = Math.floor(temp / btn);
      if (times > 0) {
        path.push(`${times}×(+${btn.toLocaleString()})`);
        temp -= times * btn;
      }
    }
    return path.join(' + ');
  }

  generatePatternHint(target) {
    const str = target.toString();
    if (str === str.split('').reverse().join('')) return ` This is a palindrome!`;
    if (str.includes('111')) return ` Notice the repeated digits!`;
    if (str.endsWith('000')) return ` This is a round number - think thousands!`;
    return ` Look for mathematical patterns in ${target}.`;
  }

  getPatternSpecificHint(pattern, target) {
    const hints = {
      powers_of_ten: `<br>🔢 Powers of 10 tip: This number is built from 1s and 0s multiplied by powers of 10.`,
      palindromes: `<br>🔄 Palindrome tip: The number reads the same backward. Build from both ends.`,
      fibonacci_like: `<br>📈 Fibonacci tip: Think of adding previous numbers in a sequence.`,
      prime_sums: `<br>🔢 Prime tip: This number is a sum of primes. Try to find which primes sum to ${target}.`,
      geometric_sequences: `<br>📐 Geometric tip: This number is a power of a base, possibly with an offset.`,
      factorial_approximations: `<br>❗ Factorial tip: Think of multiplying consecutive integers.`,
      mathematical_constants: `<br>π/e/φ tip: This is a portion of a famous constant's digits.`
    };
    return hints[pattern] || '';
  }

  // ---------- History ----------
  addHistoryEntry(entry) {
    this.historyLog.push({
      target: entry.target,
      pattern: entry.pattern,
      clicks: entry.clicks,
      optimal: entry.optimal,
      success: entry.success,
      efficiency: entry.efficiency,
      time: entry.time
    });
    // Keep only last 50 entries
    if (this.historyLog.length > 50) this.historyLog.shift();
    this.renderHistory();
  }
}