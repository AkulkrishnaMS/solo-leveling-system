import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getLevelFromXP, getRankFromLevel, getStatIncreaseOnLevelUp } from '../utils/levelSystem';

const usePlayerStore = create(
  persist(
    (set, get) => ({
      // Player basic info
      player: {
        name: 'Player',
        level: 1,
        rank: 'E',
        xp: 0,
        totalXP: 0,
      },

      // Player stats
      stats: {
        intelligence: 10,
        strength: 10,
        focus: 10,
        discipline: 10,
        energy: 100,
      },

      // Active quests
      quests: [
        {
          id: 1,
          title: 'Solve 2 DSA problems',
          description: 'Complete 2 data structure and algorithm problems',
          xpReward: 15,
          statReward: { stat: 'intelligence', amount: 2 },
          completed: false,
          isDaily: true,
          difficulty: 'medium',
          category: 'coding',
        },
        {
          id: 2,
          title: 'Study OS – Paging',
          description: 'Learn about memory paging in operating systems',
          xpReward: 10,
          statReward: { stat: 'focus', amount: 1 },
          completed: false,
          isDaily: true,
          difficulty: 'easy',
          category: 'study',
        },
        {
          id: 3,
          title: 'Walk 20 minutes',
          description: 'Physical exercise for health',
          xpReward: 5,
          statReward: { stat: 'strength', amount: 1 },
          completed: false,
          isDaily: true,
          difficulty: 'easy',
          category: 'fitness',
        },
      ],

      // Streak tracking
      streak: {
        current: 0,
        longest: 0,
        lastActivityDate: null,
      },

      // Achievements
      achievements: [
        { id: 'first_quest', name: 'First Steps', description: 'Complete your first quest', icon: '🎯', unlocked: false },
        { id: 'level_5', name: 'Rising Hunter', description: 'Reach level 5', icon: '⬆️', unlocked: false },
        { id: 'level_10', name: 'Veteran Hunter', description: 'Reach level 10', icon: '🔥', unlocked: false },
        { id: 'streak_3', name: 'Dedicated', description: 'Maintain a 3-day streak', icon: '📅', unlocked: false },
        { id: 'streak_7', name: 'Committed', description: 'Maintain a 7-day streak', icon: '🔰', unlocked: false },
        { id: 'streak_30', name: 'Elite Grinder', description: 'Maintain a 30-day streak', icon: '👑', unlocked: false },
        { id: 'complete_10', name: 'Quest Master', description: 'Complete 10 quests', icon: '✅', unlocked: false },
        { id: 'complete_50', name: 'Quest Legend', description: 'Complete 50 quests', icon: '🏆', unlocked: false },
        { id: 'hard_quest', name: 'Challenge Accepted', description: 'Complete a hard quest', icon: '💪', unlocked: false },
        { id: 'all_stats_50', name: 'Balanced Hunter', description: 'Get all stats to 50+', icon: '⚖️', unlocked: false },
      ],
      
      totalQuestsCompleted: 0,
      newAchievements: [], // Recently unlocked achievements

      // Activity history for statistics
      activityHistory: [], // { date, questsCompleted, xpGained, level }

      // Actions
      completeQuest: (questId) => {
        const state = get();
        const quest = state.quests.find((q) => q.id === questId);
        
        if (!quest || quest.completed) return;

        // Apply difficulty multiplier
        const difficultyMultipliers = {
          easy: 1,
          medium: 1.5,
          hard: 2
        };
        const multiplier = difficultyMultipliers[quest.difficulty] || 1;
        const finalXP = Math.round(quest.xpReward * multiplier);

        const newXP = state.player.totalXP + finalXP;
        const { level, currentXP, xpForNextLevel } = getLevelFromXP(newXP);
        const oldLevel = state.player.level;
        
        // Check if leveled up
        const leveledUp = level > oldLevel;
        
        // Update stats
        const newStats = { ...state.stats };
        newStats[quest.statReward.stat] += quest.statReward.amount;
        
        // If leveled up, add bonus stats
        if (leveledUp) {
          const bonusStats = getStatIncreaseOnLevelUp(level);
          Object.keys(bonusStats).forEach((stat) => {
            newStats[stat] += bonusStats[stat];
          });
        }

        // Update total quests completed
        const newTotalCompleted = state.totalQuestsCompleted + 1;

        // Check for new achievements
        const newlyUnlocked = [];
        const updatedAchievements = state.achievements.map(achievement => {
          if (achievement.unlocked) return achievement;

          let shouldUnlock = false;

          // First quest
          if (achievement.id === 'first_quest' && newTotalCompleted === 1) shouldUnlock = true;
          
          // Quest count achievements
          if (achievement.id === 'complete_10' && newTotalCompleted >= 10) shouldUnlock = true;
          if (achievement.id === 'complete_50' && newTotalCompleted >= 50) shouldUnlock = true;
          
          // Level achievements
          if (achievement.id === 'level_5' && level >= 5) shouldUnlock = true;
          if (achievement.id === 'level_10' && level >= 10) shouldUnlock = true;
          
          // Hard quest achievement
          if (achievement.id === 'hard_quest' && quest.difficulty === 'hard') shouldUnlock = true;
          
          // Streak achievements (checked separately)
          if (achievement.id === 'streak_3' && state.streak.current >= 3) shouldUnlock = true;
          if (achievement.id === 'streak_7' && state.streak.current >= 7) shouldUnlock = true;
          if (achievement.id === 'streak_30' && state.streak.current >= 30) shouldUnlock = true;
          
          // All stats balanced
          if (achievement.id === 'all_stats_50') {
            const allAbove50 = Object.values(newStats).every(stat => stat >= 50);
            if (allAbove50) shouldUnlock = true;
          }

          if (shouldUnlock) {
            newlyUnlocked.push(achievement);
            return { ...achievement, unlocked: true };
          }
          return achievement;
        });

        // Update activity history
        const today = new Date().toDateString();
        const existingEntryIndex = state.activityHistory.findIndex(entry => entry.date === today);
        let newActivityHistory = [...state.activityHistory];
        
        if (existingEntryIndex !== -1) {
          // Update existing entry
          newActivityHistory[existingEntryIndex] = {
            ...newActivityHistory[existingEntryIndex],
            questsCompleted: newActivityHistory[existingEntryIndex].questsCompleted + 1,
            xpGained: newActivityHistory[existingEntryIndex].xpGained + finalXP,
            level: level,
          };
        } else {
          // Add new entry
          newActivityHistory.push({
            date: today,
            questsCompleted: 1,
            xpGained: finalXP,
            level: level,
          });
        }

        // Keep only last 30 days
        if (newActivityHistory.length > 30) {
          newActivityHistory = newActivityHistory.slice(-30);
        }

        set({
          player: {
            ...state.player,
            level,
            rank: getRankFromLevel(level),
            xp: currentXP,
            totalXP: newXP,
          },
          stats: newStats,
          quests: state.quests.map((q) =>
            q.id === questId ? { ...q, completed: true } : q
          ),
          totalQuestsCompleted: newTotalCompleted,
          achievements: updatedAchievements,
          newAchievements: newlyUnlocked,
          activityHistory: newActivityHistory,
        });

        return { leveledUp, newLevel: level, achievements: newlyUnlocked };
      },

      addQuest: (quest) => {
        set((state) => ({
          quests: [...state.quests, { ...quest, id: Date.now(), completed: false }],
        }));
      },

      resetDailyQuests: () => {
        set((state) => ({
          quests: state.quests.map((q) =>
            q.isDaily ? { ...q, completed: false } : q
          ),
        }));
      },

      applyPenalty: () => {
        set((state) => ({
          stats: {
            ...state.stats,
            discipline: Math.max(0, state.stats.discipline - 3),
          },
        }));
      },

      updateStreak: () => {
        const state = get();
        const today = new Date().toDateString();
        const lastDate = state.streak.lastActivityDate;

        if (lastDate === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();

        let newCurrent = 1;
        if (lastDate === yesterdayStr) {
          newCurrent = state.streak.current + 1;
        }

        set({
          streak: {
            current: newCurrent,
            longest: Math.max(state.streak.longest, newCurrent),
            lastActivityDate: today,
          },
        });
      },

      setPlayerName: (name) => {
        set((state) => ({
          player: { ...state.player, name },
        }));
      },

      clearNewAchievements: () => {
        set({ newAchievements: [] });
      },
    }),
    {
      name: 'solo-leveling-storage',
    }
  )
);

export default usePlayerStore;
