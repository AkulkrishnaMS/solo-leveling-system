import { motion, AnimatePresence } from 'framer-motion';
import usePlayerStore from '../store/usePlayerStore';
import { useState } from 'react';

const QuestCard = ({ quest, onComplete }) => {
  const [isCompleting, setIsCompleting] = useState(false);

  const handleComplete = () => {
    setIsCompleting(true);
    setTimeout(() => {
      onComplete(quest.id);
    }, 300);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`
        glass-panel p-4 rounded-lg mb-3 border
        ${quest.completed 
          ? 'border-neon-cyan bg-neon-cyan/10' 
          : 'border-gray-700 hover:border-neon-cyan/50'}
        transition-all duration-300
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className={`font-bold mb-1 ${quest.completed ? 'text-neon-cyan line-through' : 'text-white'}`}>
            {quest.title}
          </h3>
          <p className="text-gray-400 text-sm mb-2">{quest.description}</p>
          
          <div className="flex gap-3 text-xs">
            <span className="text-neon-blue">
              +{quest.xpReward} XP
            </span>
            <span className="text-yellow-400">
              +{quest.statReward.amount} {quest.statReward.stat.toUpperCase()}
            </span>
          </div>
        </div>
        
        {!quest.completed && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleComplete}
            className={`
              px-4 py-2 rounded font-bold text-sm
              bg-neon-cyan/20 border border-neon-cyan text-neon-cyan
              hover:bg-neon-cyan hover:text-dark-bg
              transition-all duration-300
              ${isCompleting ? 'animate-pulse' : ''}
            `}
            style={{
              boxShadow: '0 0 10px rgba(0, 255, 157, 0.3)',
            }}
          >
            Complete
          </motion.button>
        )}
        
        {quest.completed && (
          <div className="text-neon-cyan text-2xl">✓</div>
        )}
      </div>
    </motion.div>
  );
};

const QuestBoard = () => {
  const { quests, completeQuest } = usePlayerStore();
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpData, setLevelUpData] = useState(null);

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
        <h2 className="text-neon-cyan font-futuristic text-2xl mb-6 tracking-wider">
          [ ACTIVE QUESTS ]
        </h2>
        
        <AnimatePresence>
          {quests.map((quest) => (
            <QuestCard key={quest.id} quest={quest} onComplete={handleComplete} />
          ))}
        </AnimatePresence>
        
        {incompleteDailyQuests.length > 0 && (
          <div className="mt-6 p-4 bg-neon-red/10 border border-neon-red/50 rounded-lg">
            <p className="text-neon-red text-sm font-bold">
              ⚠ Daily Penalty: If quests remain incomplete → -3 Discipline
            </p>
          </div>
        )}
      </motion.div>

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
