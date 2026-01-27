import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import usePlayerStore from '../store/usePlayerStore';

const AddQuestModal = ({ isOpen, onClose }) => {
  const { addQuest } = usePlayerStore();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    xpReward: 10,
    stat: 'intelligence',
    statAmount: 1,
    difficulty: 'easy',
    category: 'coding',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addQuest({
      title: formData.title,
      description: formData.description,
      xpReward: parseInt(formData.xpReward),
      statReward: { stat: formData.stat, amount: parseInt(formData.statAmount) },
      isDaily: true,
    });
    setFormData({
      title: '',
      description: '',
      xpReward: 10,
      stat: 'intelligence',
      statAmount: 1,
      difficulty: 'easy',
      category: 'coding',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="glass-panel p-8 rounded-2xl max-w-lg w-full">
              <h2 className="text-3xl font-futuristic text-neon-cyan mb-6">
                [ CREATE NEW QUEST ]
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2 font-mono">Quest Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Read 30 pages..."
                    required
                    className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg
                             text-white focus:border-neon-cyan focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2 font-mono">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Complete reading task..."
                    rows="2"
                    className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg
                             text-white focus:border-neon-cyan focus:outline-none transition-all resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2 font-mono">XP Reward</label>
                    <input
                      type="number"
                      value={formData.xpReward}
                      onChange={(e) => setFormData({ ...formData, xpReward: e.target.value })}
                      min="1"
                      max="100"
                      className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg
                               text-white focus:border-neon-cyan focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2 font-mono">Stat Amount</label>
                    <input
                      type="number"
                      value={formData.statAmount}
                      onChange={(e) => setFormData({ ...formData, statAmount: e.target.value })}
                      min="1"
                      max="10"
                      className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg
                               text-white focus:border-neon-cyan focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2 font-mono">Stat Type</label>
                  <select
                    value={formData.stat}
                    onChange={(e) => setFormData({ ...formData, stat: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg
                             text-white focus:border-neon-cyan focus:outline-none transition-all"
                  >
                    <option value="intelligence">Intelligence</option>
                    <option value="strength">Strength</option>
                    <option value="focus">Focus</option>
                    <option value="discipline">Discipline</option>
                    <option value="energy">Energy</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2 font-mono">Difficulty</label>
                    <select
                      value={formData.difficulty}
                      onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg
                               text-white focus:border-neon-cyan focus:outline-none transition-all"
                    >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2 font-mono">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg
                               text-white focus:border-neon-cyan focus:outline-none transition-all"
                    >
                      <option value="coding">💻 Coding</option>
                      <option value="study">📚 Study</option>
                      <option value="fitness">💪 Fitness</option>
                      <option value="work">💼 Work</option>
                      <option value="creative">🎨 Creative</option>
                      <option value="other">⚡ Other</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <motion.button
                    type="button"
                    onClick={onClose}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-3 bg-gray-800 text-gray-400 rounded-lg font-bold
                             hover:bg-gray-700 transition-all"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0, 255, 157, 0.5)' }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-3 bg-neon-cyan text-dark-bg rounded-lg font-bold
                             hover:bg-neon-blue transition-all"
                  >
                    Create Quest
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AddQuestModal;
