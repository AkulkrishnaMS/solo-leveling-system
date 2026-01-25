import Background from './components/Background';
import StatusPanel from './components/StatusPanel';
import StatsBoard from './components/StatsBoard';
import QuestBoard from './components/QuestBoard';
import './App.css'

function App() {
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Status and Stats */}
          <div className="lg:col-span-1 space-y-6">
            <StatusPanel />
            <StatsBoard />
          </div>

          {/* Right Column - Quests */}
          <div className="lg:col-span-2">
            <QuestBoard />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
