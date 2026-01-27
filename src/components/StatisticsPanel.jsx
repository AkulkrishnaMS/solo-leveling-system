import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import usePlayerStore from '../store/usePlayerStore';

const StatisticsPanel = () => {
  const { activityHistory, stats, totalQuestsCompleted, player, streak } = usePlayerStore();

  // Prepare activity data (last 7 days)
  const last7Days = activityHistory.slice(-7).map(entry => ({
    date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    quests: entry.questsCompleted,
    xp: entry.xpGained,
  }));

  // Prepare stats radar data
  const statsRadarData = [
    { stat: 'INT', value: stats.intelligence, fullMark: 100 },
    { stat: 'STR', value: stats.strength, fullMark: 100 },
    { stat: 'FOC', value: stats.focus, fullMark: 100 },
    { stat: 'DIS', value: stats.discipline, fullMark: 100 },
    { stat: 'NRG', value: stats.energy, fullMark: 100 },
  ];

  // Calculate totals
  const totalXPGained = activityHistory.reduce((sum, entry) => sum + entry.xpGained, 0);
  const avgQuestsPerDay = activityHistory.length > 0 
    ? (totalQuestsCompleted / activityHistory.length).toFixed(1) 
    : 0;

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel p-3 rounded border border-neon-cyan">
          <p className="text-white font-bold">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel p-6 rounded-xl border-2 border-electric-blue">
      {/* Header */}
      <h2 className="section-header text-2xl font-bold text-white mb-6">
        📊 Statistics Dashboard
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg p-4 border border-blue-500/50">
          <div className="text-gray-400 text-xs uppercase mb-1">Total Quests</div>
          <div className="text-2xl font-bold text-neon-cyan">{totalQuestsCompleted}</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg p-4 border border-purple-500/50">
          <div className="text-gray-400 text-xs uppercase mb-1">Total XP</div>
          <div className="text-2xl font-bold text-purple-400">{totalXPGained}</div>
        </div>
        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg p-4 border border-green-500/50">
          <div className="text-gray-400 text-xs uppercase mb-1">Avg/Day</div>
          <div className="text-2xl font-bold text-green-400">{avgQuestsPerDay}</div>
        </div>
        <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-lg p-4 border border-yellow-500/50">
          <div className="text-gray-400 text-xs uppercase mb-1">Longest Streak</div>
          <div className="text-2xl font-bold text-yellow-400">{streak.longest} 🔥</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* Activity Chart */}
        <div className="bg-dark-panel/50 rounded-lg p-4 border border-gray-700">
          <h3 className="text-white font-bold mb-4 text-sm">📈 Last 7 Days Activity</h3>
          {last7Days.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={last7Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9CA3AF" style={{ fontSize: '10px' }} />
                <YAxis stroke="#9CA3AF" style={{ fontSize: '10px' }} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="quests" stroke="#00d4ff" strokeWidth={2} name="Quests" />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-gray-500 text-center py-12">No activity data yet</div>
          )}
        </div>

        {/* XP Chart */}
        <div className="bg-dark-panel/50 rounded-lg p-4 border border-gray-700">
          <h3 className="text-white font-bold mb-4 text-sm">⚡ XP Gained</h3>
          {last7Days.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={last7Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9CA3AF" style={{ fontSize: '10px' }} />
                <YAxis stroke="#9CA3AF" style={{ fontSize: '10px' }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="xp" fill="#a855f7" name="XP" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-gray-500 text-center py-12">No XP data yet</div>
          )}
        </div>

        {/* Stats Radar */}
        <div className="bg-dark-panel/50 rounded-lg p-4 border border-gray-700 col-span-2">
          <h3 className="text-white font-bold mb-4 text-sm">🎯 Stats Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={statsRadarData}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis dataKey="stat" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
              <PolarRadiusAxis stroke="#9CA3AF" />
              <Tooltip content={<CustomTooltip />} />
              <Radar name="Stats" dataKey="value" stroke="#00d4ff" fill="#00d4ff" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Level Progress */}
      <div className="mt-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg p-4 border border-blue-500/30">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-gray-400 text-xs uppercase mb-1">Current Level</div>
            <div className="text-3xl font-bold text-white">Level {player.level}</div>
          </div>
          <div className="text-right">
            <div className="text-gray-400 text-xs uppercase mb-1">Rank</div>
            <div className="text-3xl font-bold text-neon-cyan">{player.rank}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsPanel;
