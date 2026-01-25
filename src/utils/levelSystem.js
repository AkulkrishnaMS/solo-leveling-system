// Level and XP calculation system

// XP required for each level (exponential growth)
export const getXPForLevel = (level) => {
  return Math.floor(100 * Math.pow(1.5, level - 1));
};

// Calculate total XP needed to reach a level
export const getTotalXPForLevel = (level) => {
  let total = 0;
  for (let i = 1; i < level; i++) {
    total += getXPForLevel(i);
  }
  return total;
};

// Determine rank based on level
export const getRankFromLevel = (level) => {
  if (level >= 50) return 'S';
  if (level >= 40) return 'A';
  if (level >= 30) return 'B';
  if (level >= 20) return 'C';
  if (level >= 10) return 'D';
  return 'E';
};

// Get rank color for styling
export const getRankColor = (rank) => {
  const colors = {
    'S': '#FFD700', // Gold
    'A': '#FF6B6B', // Red
    'B': '#4ECDC4', // Cyan
    'C': '#95E1D3', // Light green
    'D': '#A8DADC', // Light blue
    'E': '#F1FAEE', // White
  };
  return colors[rank] || colors['E'];
};

// Calculate level from total XP
export const getLevelFromXP = (xp) => {
  let level = 1;
  let totalXP = 0;
  
  while (totalXP + getXPForLevel(level) <= xp) {
    totalXP += getXPForLevel(level);
    level++;
  }
  
  return { level, currentXP: xp - totalXP, xpForNextLevel: getXPForLevel(level) };
};

// Calculate stat increase on level up
export const getStatIncreaseOnLevelUp = (level) => {
  return {
    intelligence: Math.floor(1 + level / 10),
    strength: Math.floor(1 + level / 10),
    focus: Math.floor(1 + level / 10),
    discipline: Math.floor(1 + level / 10),
    energy: Math.floor(2 + level / 5),
  };
};
