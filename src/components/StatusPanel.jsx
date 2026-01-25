import { motion } from 'framer-motion';
import usePlayerStore from '../store/usePlayerStore';
import { getXPForLevel } from '../utils/levelSystem';
import { getRankColor } from '../utils/levelSystem';

const StatusPanel = () => {
  const { player } = usePlayerStore();
  const xpForNextLevel = getXPForLevel(player.level);
  const xpPercentage = (player.xp / xpForNextLevel) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-panel p-6 rounded-lg mb-6"
    >
      <h2 className="text-neon-cyan font-futuristic text-2xl mb-4 tracking-wider">
        [ PLAYER STATUS ]
      </h2>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-400 font-mono">Name:</span>
          <span className="text-white font-bold">{player.name}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-400 font-mono">Level:</span>
          <span className="text-neon-cyan text-2xl font-bold">{player.level}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-400 font-mono">Rank:</span>
          <span 
            className="text-2xl font-bold px-3 py-1 rounded"
            style={{ 
              color: getRankColor(player.rank),
              textShadow: `0 0 10px ${getRankColor(player.rank)}`
            }}
          >
            {player.rank}
          </span>
        </div>
        
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400 font-mono">XP:</span>
            <span className="text-neon-cyan font-mono">
              {player.xp} / {xpForNextLevel}
            </span>
          </div>
          
          <div className="w-full h-6 bg-gray-800 rounded-full overflow-hidden border border-neon-cyan/30">
            <motion.div
              className="h-full bg-gradient-to-r from-neon-cyan to-neon-blue"
              initial={{ width: 0 }}
              animate={{ width: `${xpPercentage}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{
                boxShadow: '0 0 10px rgba(0, 255, 157, 0.8)',
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatusPanel;
