
// =====================================
// BILLIONAIRE LIFE - GAME ENGINE
// =====================================

// Initial game data
const defaultGame = {
  balance: 100,
  earnings: 0,
  xp: 0,
  level: 1,
  businesses: {
    shop: false,
    restaurant: false,
    hotel: false
  },
  achievements: []
};

// Load saved game or start a new game
let game;

try {
  const saved = localStorage.getItem("billionaireLifeSave");
  game = saved ? { ...defaultGame, ...JSON.parse(saved) } : structuredClone(defaultGame);

  if (!game.businesses) game.businesses = { ...defaultGame.businesses };
  if (!Array.isArray(game.achievements)) game.achievements = [];
} catch (error) {
  game = JSON.parse(JSON.stringify(defaultGame));
}

// Business information
const businessData = {
  shop: {
    name: "Mini Shop",
    cost: 100,
    income: 15
  },

  restaurant: {
    name: "Restaurant",
    cost: 500,
    income: 75
  },

  hotel: {
    name: "Hotel",
    cost: 2000,
    income: 300
  }
};

// Format virtual money
function formatMoney(amount) {
  return Math.floor(amount).toLocaleString();
}

// Save progress
function saveGame() {
  localStorage.setItem("billionaireLifeSave", JSON.stringify(game));
}

// Buy a business
function buyBusiness(type) {
  const business = businessData[type];

  if (!business) return;

  if (game.businesses[type]) {
    alert("You already own this business!");
    return;
  }

  if (game.balance < business.cost) {
    alert("Not enough BL Coins! Keep earning and try again.");
    return;
  }

  game.balance -= business.cost;
  game.businesses[type] = true;

  game.xp += 20;

  checkLevel();
  updateGame();
  
  alert("Congratulations! You now own " + business.name + "!");
}

// Collect business income
function collectIncome() {
  let totalIncome = 0;
  let ownedCount = 0;

  for (const type in game.businesses) {
    if (game.businesses[type]) {
      totalIncome += businessData[type].income;
      ownedCount++;
    }
  }

  if (ownedCount === 0) {
    alert("You don't own any businesses yet. Buy your first business!");
    return;
  }

  game.balance += totalIncome;
  game.earnings += totalIncome;
  game.xp += ownedCount * 10;

  checkLevel();
  updateGame();

  alert("You collected " + formatMoney(totalIncome) + " BL Coins!");
}

// Calculate player level
function checkLevel() {
  const newLevel = Math.floor(game.xp / 100) + 1;

  if (newLevel > game.level) {
    game.level = newLevel;
    alert("LEVEL UP! You are now level " + game.level + "!");
  }
}

// Check achievements
function checkAchievements() {
  const achievements = [
    {
      id: "first_business",
      title: "🏪 First Business",
      condition: () => Object.values(game.businesses).some(Boolean)
    },
    {
      id: "three_businesses",
      title: "🏢 Business Collector",
      condition: () => Object.values(game.businesses).every(Boolean)
    },
    {
      id: "first_500",
      title: "💰 First 500 Coins",
      condition: () => game.earnings >= 500
    },
    {
      id: "first_5000",
      title: "💎 Wealth Builder",
      condition: () => game.balance >= 5000
    },
    {
      id: "level_5",
      title: "👑 Rising Tycoon",
      condition: () => game.level >= 5
    }
  ];

  achievements.forEach(item => {
    if (
      item.condition() &&
      !game.achievements.includes(item.id)
    ) {
      game.achievements.push(item.id);
      alert("Achievement unlocked: " + item.title);
    }
  });
}

// Update the game interface
function updateGame() {
  checkAchievements();

  document.getElementById("balance").textContent =
    formatMoney(game.balance);

  document.getElementById("level").textContent =
    game.level;

  document.getElementById("xp").textContent =
    game.xp + " XP";

  document.getElementById("earnings").textContent =
    formatMoney(game.earnings);

  const businessCount = Object.values(game.businesses)
    .filter(Boolean).length;

  document.getElementById("business-count").textContent =
    businessCount;

  const xpProgress = game.xp % 100;

  document.getElementById("xp-bar").style.width =
    xpProgress + "%";

  // Update business buttons
  for (const type in game.businesses) {
    const button = document.getElementById(type + "-button");

    if (button) {
      button.disabled = game.businesses[type];

      button.textContent = game.businesses[type]
        ? "Owned"
        : "Buy";
    }
  }

  // Display achievements
  const achievementBox = document.getElementById("achievements");

  if (game.achievements.length === 0) {
    achievementBox.innerHTML =
      '<p class="empty-message">Your achievements will appear here.</p>';
  } else {
    achievementBox.innerHTML = game.achievements
      .map(id => {
        const names = {
          first_business: "🏪 First Business",
          three_businesses: "🏢 Business Collector",
          first_500: "💰 First 500 Coins",
          first_5000: "💎 Wealth Builder",
          level_5: "👑 Rising Tycoon"
        };

        return '<div class="achievement-item">' +
          names[id] + '</div>';
      })
      .join("");
  }

  saveGame();
}

// Reset the game
function resetGame() {
  const confirmReset = confirm(
    "Are you sure you want to restart BILLIONAIRE LIFE? Your saved progress will be lost."
  );

  if (confirmReset) {
    game = JSON.parse(JSON.stringify(defaultGame));
    saveGame();
    updateGame();

    alert("Your new billionaire journey begins!");
  }
}

// Start the game
updateGame();

console.log("BILLIONAIRE LIFE successfully loaded!");
    
