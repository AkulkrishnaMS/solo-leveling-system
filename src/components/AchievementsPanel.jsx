import { motion } from 'framer-motion';
import usePlayerStore from '../store/usePlayerStore';

const AchievementsPanel = () => {
  const achievements = usePlayerStore((state) => state.achievements);
  const totalQuestsCompleted = usePlayerStore((state) => state.totalQuestsCompleted);
  
  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const completionPercentage = Math.round((unlockedCount / achievements.length) * 100);

  return (
    <div className="glass-panel p-6 rounded-xl border-2 border-electric-blue">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="section-header text-2xl font-bold text-white mb-2">
            🏆 Achievements
          </h2>
          <p className="text-gray-400 text-sm">
            Unlocked: {unlockedCount}/{achievements.length} ({completionPercentage}%)
          </p>
        </div>
        <div className="text-right">
          <div className="text-neon-cyan font-bold text-xl">{totalQuestsCompleted}</div>
          <div className="text-gray-400 text-xs">Quests Completed</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-gray-800 rounded-full mb-6 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
          initial={{ width: 0 }}
          animate={{ width: `${completionPercentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>

      {/* Achievement grid */}
      <div className="grid grid-cols-2 gap-4">
        {achievements.map((achievement) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: achievement.unlocked ? 1.05 : 1 }}
            className={`
              p-4 rounded-lg border-2 transition-all
              ${achievement.unlocked 
                ? 'bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/50 hover:border-yellow-500' 
                : 'bg-gray-900/30 border-gray-700 opacity-60'
              }
            `}
          >
            <div className="text-center">
              <div className={`text-4xl mb-2 ${achievement.unlocked ? '' : 'grayscale'}`}>
                {achievement.icon}
              </div>
              <h3 className={`font-bold mb-1 ${achievement.unlocked ? 'text-yellow-400' : 'text-gray-500'}`}>
                {achievement.name}
              </h3>
              <p className="text-gray-400 text-xs">
                {achievement.description}
              </p>
              {achievement.unlocked && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-neon-cyan text-xs font-bold mt-2"
                >
                  ✓ UNLOCKED
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AchievementsPanel;
