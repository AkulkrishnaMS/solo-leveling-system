import { motion, AnimatePresence } from 'framer-motion';

const PenaltyNotification = ({ show, onClose }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/90 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="glass-panel border-neon-red p-10 rounded-2xl max-w-md mx-4"
            style={{ borderColor: '#ff3366' }}
          >
            <motion.div
              animate={{ 
                textShadow: [
                  '0 0 20px #ff3366',
                  '0 0 40px #ff3366',
                  '0 0 20px #ff3366',
                ]
              }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-center"
            >
              <div className="text-6xl mb-4">⚠️</div>
              <h2 className="text-4xl font-futuristic text-neon-red mb-4">
                PENALTY APPLIED
              </h2>
              <p className="text-xl text-red-400 mb-2">Incomplete Daily Quests</p>
              <p className="text-3xl font-bold text-neon-red mb-6">-3 Discipline</p>
              <p className="text-gray-400 text-sm font-mono">
                Complete your quests to maintain your stats
              </p>
            </motion.div>

            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 51, 102, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-6 py-3 bg-neon-red text-white rounded-lg font-bold
                       hover:bg-red-600 transition-all"
            >
              Understood
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PenaltyNotification;
