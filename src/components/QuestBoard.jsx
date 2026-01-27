import { motion, AnimatePresence } from 'framer-motion';
import usePlayerStore from '../store/usePlayerStore';
import { useState } from 'react';
import AddQuestModal from './AddQuestModal';

const QuestCard = ({ quest, onComplete }) => {
  const [isCompleting, setIsCompleting] = useState(false);

  const handleComplete = () => {
    setIsCompleting(true);
    setTimeout(() => {
      onComplete(quest.id);
    }, 300);
  };

  // Difficulty badge styling
  const getDifficultyStyle = (difficulty) => {
    switch(difficulty) {
      case 'easy':
        return 'bg-green-500/20 border-green-500 text-green-400';
      case 'medium':
        return 'bg-yellow-500/20 border-yellow-500 text-yellow-400';
      case 'hard':
        return 'bg-red-500/20 border-red-500 text-red-400';
      default:
        return 'bg-gray-500/20 border-gray-500 text-gray-400';
    }
  };

  // Category emoji
  const getCategoryEmoji = (category) => {
    const emojis = {
      coding: '💻',
      study: '📚',
      fitness: '💪',
      work: '💼',
      creative: '🎨',
      other: '⚡'
    };
    return emojis[category] || '⚡';
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`
        glass-panel p-4 rounded-lg mb-3 border-2
        ${quest.completed 
          ? 'border-neon-cyan bg-neon-cyan/10' 
          : 'border-electric-blue hover:border-neon-cyan'}
        transition-all duration-300
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className={`font-bold ${quest.completed ? 'text-neon-cyan line-through' : 'text-white'}`}>
              {quest.title}
            </h3>
            <span className="text-lg">{getCategoryEmoji(quest.category)}</span>
            <span className={`
              px-2 py-0.5 rounded text-xs font-bold uppercase border
              ${getDifficultyStyle(quest.difficulty)}
            `}>
              {quest.difficulty}
            </span>
          </div>
          <p className="text-gray-400 text-sm mb-2">{quest.description}</p>
          
          <div className="flex gap-3 text-xs">
            <span className="text-neon-blue font-bold">
              +{quest.xpReward} XP
            </span>
            <span className="text-yellow-400 font-bold">
              +{quest.statReward.amount} {quest.statReward.stat.toUpperCase()}
            </span>
          </div>
        </div>
        
        {!quest.completed && (
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 255, 157, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleComplete}
            className={`
              px-6 py-2 rounded-lg font-bold text-sm uppercase tracking-wider
              bg-gradient-to-r from-neon-cyan to-neon-blue text-dark-bg
              hover:from-neon-blue hover:to-neon-cyan
              transition-all duration-300 relative overflow-hidden
              ${isCompleting ? 'animate-pulse' : ''}
            `}
          >
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="relative z-10">Complete</span>
          </motion.button>
        )}
        
        {quest.completed && (
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            className="text-neon-cyan text-3xl"
          >
            ✓
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

const QuestBoard = () => {
  const { quests, completeQuest } = usePlayerStore();
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpData, setLevelUpData] = useState(null);
  const [showAddQuest, setShowAddQuest] = useState(false);

  const handleComplete = (questId) => {
    const result = completeQuest(questId);
    
    if (result?.leveledUp) {
      setLevelUpData(result);
      setShowLevelUp(true);
      setTimeout(() => setShowLevelUp(false), 3000);
    }
  };

  const incompleteDailyQuests = quests.filter(q => q.isDaily && !q.completed);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="glass-panel p-6 rounded-lg"
      >
        <div className="flex justify-between items-center mb-6 section-header">
          <h2 className="text-neon-cyan font-futuristic text-2xl tracking-wider">
            [ ACTIVE QUESTS ]
          </h2>
          <motion.button
            onClick={() => setShowAddQuest(true)}
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 255, 157, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-neon-cyan/20 border-2 border-neon-cyan text-neon-cyan rounded-lg
                     hover:bg-neon-cyan hover:text-dark-bg font-bold text-sm uppercase
                     transition-all duration-300"
          >
            + Add Quest
          </motion.button>
        </div>
        
        <AnimatePresence>
          {quests.map((quest) => (
            <QuestCard key={quest.id} quest={quest} onComplete={handleComplete} />
          ))}
        </AnimatePresence>
        
        {incompleteDailyQuests.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-neon-red/10 border-2 border-neon-red/50 rounded-lg relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-neon-red/5"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <p className="text-neon-red text-sm font-bold relative z-10 flex items-center gap-2">
              <span className="text-xl">⚠</span>
              Daily Penalty: If quests remain incomplete → -3 Discipline
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Add Quest Modal */}
      <AddQuestModal isOpen={showAddQuest} onClose={() => setShowAddQuest(false)} />

      {/* Quest Cleared Overlay */}
      <AnimatePresence>
        {showLevelUp && levelUpData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/80"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="text-center"
            >
              <motion.h1
                className="text-6xl font-futuristic text-neon-cyan mb-4"
                style={{ textShadow: '0 0 30px #00ff9d' }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.5, repeat: 2 }}
              >
                LEVEL UP!
              </motion.h1>
              <p className="text-4xl text-white">
                Level {levelUpData.newLevel}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default QuestBoard;
