import { useState, useEffect } from 'react';
import Background from './components/Background';
import StatusPanel from './components/StatusPanel';
import StatsBoard from './components/StatsBoard';
import QuestBoard from './components/QuestBoard';
import LoginScreen from './components/LoginScreen';
import PenaltyNotification from './components/PenaltyNotification';
import AchievementNotification from './components/AchievementNotification';
import AchievementsPanel from './components/AchievementsPanel';
import StatisticsPanel from './components/StatisticsPanel';
import usePlayerStore from './store/usePlayerStore';
import './App.css'

function App() {
  const { player, setPlayerName, resetDailyQuests, applyPenalty, updateStreak, quests } = usePlayerStore();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPenalty, setShowPenalty] = useState(false);

  useEffect(() => {
    // Check if player name exists
    if (player.name && player.name !== 'Player') {
      setIsLoggedIn(true);
    }

    // Check for daily reset
    const lastCheck = localStorage.getItem('lastDailyCheck');
    const today = new Date().toDateString();
    
    if (lastCheck && lastCheck !== today) {
      // Check if there were incomplete quests
      const incompleteDailyQuests = quests.filter(q => q.isDaily && !q.completed);
      if (incompleteDailyQuests.length > 0) {
        applyPenalty();
        setShowPenalty(true);
      }
      resetDailyQuests();
    }
    
    localStorage.setItem('lastDailyCheck', today);
  }, []);

  const handleLogin = (name) => {
    setPlayerName(name);
    updateStreak();
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout? Your progress is saved.')) {
      setIsLoggedIn(false);
    }
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen relative">
      <Background />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-5xl font-futuristic text-neon-cyan mb-2 neon-text">
            SOLO LEVELING SYSTEM
          </h1>
          <p className="text-gray-400 font-mono">Your Personal Power System</p>
        </header>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left Column - Status and Stats */}
          <div className="lg:col-span-1 space-y-6">
            <StatusPanel onLogout={handleLogout} />
            <StatsBoard />
          </div>

          {/* Right Column - Quests and Achievements */}
          <div className="lg:col-span-2 space-y-6">
            <QuestBoard />
            <AchievementsPanel />
          </div>
        </div>

        {/* Full Width Statistics */}
        <StatisticsPanel />
      </div>

      {/* Notifications */}
      <PenaltyNotification show={showPenalty} onClose={() => setShowPenalty(false)} />
      <AchievementNotification />
    </div>
  )
}

export default App
