import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import usePlayerStore from '../store/usePlayerStore';

const AchievementNotification = () => {
  const newAchievements = usePlayerStore((state) => state.newAchievements);
  const clearNewAchievements = usePlayerStore((state) => state.clearNewAchievements);
  
  // Show first achievement from queue
  const achievement = newAchievements[0];

  useEffect(() => {
    if (achievement) {
      const timer = setTimeout(() => {
        clearNewAchievements();
      }, 4000); // Show for 4 seconds

      return () => clearTimeout(timer);
    }
  }, [achievement, clearNewAchievements]);

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0, y: -100, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -100, scale: 0.8 }}
          className="fixed top-8 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="glass-panel px-8 py-6 rounded-xl border-2 border-yellow-500 
                        bg-gradient-to-br from-yellow-500/20 to-orange-500/20
                        shadow-[0_0_40px_rgba(234,179,8,0.5)]">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="text-6xl mb-3">{achievement.icon}</div>
              <div className="text-yellow-400 font-bold text-sm uppercase tracking-wider mb-1">
                Achievement Unlocked!
              </div>
              <h3 className="text-white text-xl font-bold mb-2">{achievement.name}</h3>
              <p className="text-gray-300 text-sm">{achievement.description}</p>
            </motion.div>

            {/* Sparkle effects */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="absolute top-2 right-2 text-yellow-400 text-2xl">✨</div>
              <div className="absolute bottom-2 left-2 text-yellow-400 text-2xl">✨</div>
              <div className="absolute top-2 left-2 text-orange-400 text-xl">⭐</div>
              <div className="absolute bottom-2 right-2 text-orange-400 text-xl">⭐</div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AchievementNotification;
