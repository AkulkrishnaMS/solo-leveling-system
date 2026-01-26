import { motion } from 'framer-motion';
import usePlayerStore from '../store/usePlayerStore';

const StatBar = ({ label, value, maxValue = 100, color = '#00ff9d' }) => {
  const percentage = (value / maxValue) * 100;

  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-400 font-mono uppercase tracking-wider">{label}</span>
        <span className="text-white font-bold">{value}</span>
      </div>
      
      <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
        <motion.div
          className="h-full"
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(percentage, 100)}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}dd)`,
            boxShadow: `0 0 10px ${color}`,
          }}
        />
      </div>
    </div>
  );
};

const StatsBoard = () => {
  const { stats } = usePlayerStore();

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-panel p-6 rounded-lg mb-6"
    >
      <h2 className="text-neon-cyan font-futuristic text-2xl mb-6 tracking-wider section-header">
        [ STATS ]
      </h2>
      
      <div>
        <StatBar label="Intelligence" value={stats.intelligence} color="#00ff9d" />
        <StatBar label="Strength" value={stats.strength} color="#ff6b6b" />
        <StatBar label="Focus" value={stats.focus} color="#4ecdc4" />
        <StatBar label="Discipline" value={stats.discipline} color="#ffd93d" />
        <StatBar label="Energy" value={stats.energy} maxValue={100} color="#00d4ff" />
      </div>
    </motion.div>
  );
};

export default StatsBoard;
