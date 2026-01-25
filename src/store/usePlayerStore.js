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
        },
        {
          id: 2,
          title: 'Study OS – Paging',
          description: 'Learn about memory paging in operating systems',
          xpReward: 10,
          statReward: { stat: 'focus', amount: 1 },
          completed: false,
          isDaily: true,
        },
        {
          id: 3,
          title: 'Walk 20 minutes',
          description: 'Physical exercise for health',
          xpReward: 5,
          statReward: { stat: 'strength', amount: 1 },
          completed: false,
          isDaily: true,
        },
      ],

      // Streak tracking
      streak: {
        current: 0,
        longest: 0,
        lastActivityDate: null,
      },

      // Actions
      completeQuest: (questId) => {
        const state = get();
        const quest = state.quests.find((q) => q.id === questId);
        
        if (!quest || quest.completed) return;

        const newXP = state.player.totalXP + quest.xpReward;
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
        });

        return { leveledUp, newLevel: level };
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
    }),
    {
      name: 'solo-leveling-storage',
    }
  )
);

export default usePlayerStore;
