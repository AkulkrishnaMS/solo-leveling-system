import { useState } from 'react';
import { motion } from 'framer-motion';

const LoginScreen = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      setIsLoading(true);
      setTimeout(() => {
        onLogin(name.trim());
      }, 800);
    }
  };

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      {/* Animated particles background */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-electric-blue rounded-full"
            style={{ boxShadow: '0 0 3px rgba(0, 212, 255, 0.6)' }}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0.3,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              x: [null, Math.random() * window.innerWidth],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="glass-panel p-10 rounded-2xl max-w-md w-full mx-4 relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-futuristic text-neon-cyan neon-text mb-3">
            SOLO LEVELING
          </h1>
          <p className="text-gray-400 font-mono text-sm">[ SYSTEM INITIALIZATION ]</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div>
            <label className="block text-neon-cyan font-mono text-sm mb-2 uppercase tracking-wider">
              Enter Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Player Name..."
              maxLength={20}
              className="w-full px-4 py-3 bg-gray-900/50 border-2 border-gray-700 rounded-lg
                       text-white font-mono focus:border-neon-cyan focus:outline-none
                       transition-all duration-300 placeholder-gray-600"
              autoFocus
            />
          </div>

          <motion.button
            type="submit"
            disabled={!name.trim() || isLoading}
            whileHover={name.trim() ? { scale: 1.02, boxShadow: '0 0 30px rgba(0, 255, 157, 0.5)' } : {}}
            whileTap={name.trim() ? { scale: 0.98 } : {}}
            className={`w-full py-4 rounded-lg font-bold text-lg uppercase tracking-wider
                      transition-all duration-300 relative overflow-hidden
                      ${name.trim() 
                        ? 'bg-neon-cyan text-dark-bg hover:bg-neon-blue cursor-pointer' 
                        : 'bg-gray-800 text-gray-600 cursor-not-allowed'}`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="inline-block w-5 h-5 border-2 border-dark-bg border-t-transparent rounded-full"
                />
                Initializing...
              </span>
            ) : (
              'Enter System'
            )}
          </motion.button>
        </motion.form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-gray-500 text-xs mt-6 font-mono"
        >
          The system has selected you as a Player
        </motion.p>
      </motion.div>
    </div>
  );
};

export default LoginScreen;
