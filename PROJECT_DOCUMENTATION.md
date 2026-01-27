# Solo Leveling System - Complete Project Documentation

## Project Overview
A gamified life-tracking web app inspired by the anime "Solo Leveling" that turns your real-life tasks into RPG quests with levels, stats, and progression.

**Repository:** https://github.com/AkulkrishnaMS/solo-leveling-system
**Tech Stack:** React + Vite + Tailwind CSS + Zustand + Framer Motion

---

## Technologies Used

| Technology | Purpose | Why We Use It |
|------------|---------|---------------|
| React | UI Framework | Build interactive components |
| Vite | Build Tool | Fast development server |
| Tailwind CSS | Styling | Utility-first CSS classes |
| Zustand | State Management | Simpler than Redux, stores player data |
| Framer Motion | Animations | Smooth animations for level-ups and UI |
| Git & GitHub | Version Control | Track changes and host code |

---

## File Structure

```
solo-leveling-system/
├── src/
│   ├── components/
│   │   ├── Background.jsx          # Animated particles background
│   │   ├── LoginScreen.jsx         # Player name input screen
│   │   ├── StatusPanel.jsx         # Level, XP, rank, streak display
│   │   ├── StatsBoard.jsx          # 5 stat bars with animations
│   │   ├── QuestBoard.jsx          # Quest list & completion
│   │   ├── AddQuestModal.jsx       # Create custom quests form
│   │   └── PenaltyNotification.jsx # Red warning for incomplete quests
│   │
│   ├── store/
│   │   └── usePlayerStore.js       # Zustand store (all game data)
│   │
│   ├── utils/
│   │   └── levelSystem.js          # XP & level calculations
│   │
│   ├── App.jsx                     # Main app layout & logic
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles & effects
│
├── public/                         # Static assets
├── tailwind.config.js              # Custom colors & fonts
├── postcss.config.js               # CSS processing config
├── vite.config.js                  # Vite build config
└── package.json                    # Dependencies list
```

---

## Core Systems

### 1. Level System (src/utils/levelSystem.js)

**XP Calculation:**
- Level 1 needs 100 XP
- Level 2 needs 150 XP  
- Level 3 needs 225 XP
- Exponential growth: `100 * (1.5 ^ (level - 1))`

**Rank System:**
- E-Rank: Level 1-9
- D-Rank: Level 10-19
- C-Rank: Level 20-29
- B-Rank: Level 30-39
- A-Rank: Level 40-49
- S-Rank: Level 50+

**Functions:**
- `getXPForLevel(level)` - Calculate XP needed for level
- `getRankFromLevel(level)` - Determine rank from level
- `getLevelFromXP(xp)` - Calculate current level from total XP
- `getStatIncreaseOnLevelUp(level)` - Bonus stats on level up

---

### 2. State Management (src/store/usePlayerStore.js)

**Data Structure:**
```javascript
player: {
  name: "Player",           // Custom player name
  level: 1,                 // Current level
  rank: "E",                // E, D, C, B, A, S
  xp: 0,                    // Progress in current level
  totalXP: 0                // Lifetime XP earned
}

stats: {
  intelligence: 10,         // Coding, studying tasks
  strength: 10,             // Exercise, physical tasks
  focus: 10,                // Deep work, concentration
  discipline: 10,           // Consistency, streaks
  energy: 100               // Daily capacity
}

quests: [
  {
    id: 1,
    title: "Quest Title",
    description: "Quest description",
    xpReward: 15,
    statReward: { stat: "intelligence", amount: 2 },
    completed: false,
    isDaily: true
  }
]

streak: {
  current: 0,               // Current consecutive days
  longest: 0,               // Best streak ever
  lastActivityDate: null    // Last activity timestamp
}
```

**Actions (Functions):**

1. `completeQuest(questId)`
   - Marks quest complete
   - Adds XP to player
   - Increases stat reward
   - Checks for level up
   - Returns: `{ leveledUp: boolean, newLevel: number }`

2. `addQuest(quest)`
   - Creates new custom quest
   - Adds to quest list

3. `resetDailyQuests()`
   - Resets all daily quests to incomplete
   - Called at midnight

4. `applyPenalty()`
   - Reduces discipline by 3
   - Called when quests incomplete at midnight

5. `updateStreak()`
   - Updates daily activity streak
   - Checks if consecutive days

6. `setPlayerName(name)`
   - Sets custom player name

**Data Persistence:**
- Uses Zustand's `persist` middleware
- Saves to browser's `localStorage`
- Key: `solo-leveling-storage`
- Survives page refresh and browser close

---

## UI Components

### 1. LoginScreen (src/components/LoginScreen.jsx)

**Purpose:** First screen for entering player name

**Features:**
- Animated particle background (30 particles)
- Text input for player name
- "Enter System" button with loading animation
- Validation (requires name)
- Smooth entrance animation

**Props:**
- `onLogin(name)` - Callback when user submits name

**Animations:**
- Screen fade-in and scale
- Particles floating randomly
- Button hover effects
- Loading spinner

---

### 2. StatusPanel (src/components/StatusPanel.jsx)

**Purpose:** Display player information

**Features:**
- Player name
- Current level (big cyan number)
- Rank badge (colored by rank)
- XP progress bar with animated fill
- Streak counter with fire emoji
- Logout button

**Props:**
- `onLogout()` - Callback for logout

**Animations:**
- XP bar smooth fill
- Shine effect moving across XP bar
- Streak pulsing animation
- Slide-in from top

---

### 3. StatsBoard (src/components/StatsBoard.jsx)

**Purpose:** Display 5 stat bars

**Stats:**
- Intelligence (green/cyan)
- Strength (red)
- Focus (cyan)
- Discipline (yellow)
- Energy (blue)

**Features:**
- Animated bar fill
- Stat value display
- Color-coded bars
- Smooth transitions

**Animations:**
- Bars fill on load
- Update animation when stats increase
- Slide-in from left

---

### 4. QuestBoard (src/components/QuestBoard.jsx)

**Purpose:** Display and manage quests

**Features:**
- List of active quests
- "Add Quest" button
- Complete button per quest
- Checkmark when completed
- Level up overlay
- Penalty warning

**Quest Card Shows:**
- Title
- Description
- XP reward (blue)
- Stat reward (yellow)
- Complete button (gradient with shine)
- Checkmark when done

**Animations:**
- Quest cards fade in
- Button shine effect
- Level up dramatic overlay
- Penalty warning pulse

---

### 5. AddQuestModal (src/components/AddQuestModal.jsx)

**Purpose:** Create custom quests

**Form Fields:**
- Quest title (text input)
- Description (textarea)
- XP reward (number, 1-100)
- Stat type (dropdown)
- Stat amount (number, 1-10)

**Features:**
- Modal overlay with blur
- Form validation
- Cancel/Create buttons
- Smooth animations

**Props:**
- `isOpen` - Boolean to show/hide
- `onClose()` - Callback to close modal

---

### 6. PenaltyNotification (src/components/PenaltyNotification.jsx)

**Purpose:** Show penalty warning

**Features:**
- Red warning screen
- "-3 Discipline" message
- Pulsing red glow
- Dismiss button
- Fullscreen overlay

**Props:**
- `show` - Boolean to display
- `onClose()` - Callback to dismiss

**Animations:**
- Spin-in entrance
- Pulsing glow effect
- Scale animation

---

### 7. Background (src/components/Background.jsx)

**Purpose:** Animated background

**Features:**
- 8 floating particles
- Dark gradient background
- Particles with blue glow
- Slow random movement

**Styling:**
- Fixed positioning
- Behind all content (z-index: -10)
- Particles: opacity 25%, with glow

---

## Styling System

### Color Scheme (Solo Leveling Blue)
```css
Electric Blue: #00d4ff (main accent)
Neon Blue: #0099ff
Light Blue: #4d9fff
Red: #ff3366 (penalties)
Dark BG: #050a1a
Dark Panel: #0a1428
```

### Custom CSS Classes

**Glass Panel Effect:**
```css
.glass-panel {
  background: rgba(10, 20, 40, 0.9);
  backdrop-filter: blur(12px);
  border: 2px solid rgba(0, 212, 255, 0.6);
  box-shadow: 0 0 30px rgba(0, 153, 255, 0.2);
}
```

**Neon Glow Text:**
```css
.neon-text {
  text-shadow: 
    0 0 7px rgba(0, 212, 255, 0.9),
    0 0 15px rgba(0, 153, 255, 0.7),
    0 0 25px rgba(77, 159, 255, 0.5);
}
```

**Section Headers:**
```css
.section-header {
  border-bottom: 2px solid rgba(0, 212, 255, 0.5);
  padding-bottom: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0, 212, 255, 0.3);
}
```

### Tailwind Custom Config
```javascript
colors: {
  'neon-cyan': '#00d4ff',
  'neon-blue': '#0099ff',
  'electric-blue': '#4d9fff',
  'neon-red': '#ff3366',
  'dark-bg': '#050a1a',
  'dark-panel': '#0a1428',
}

fontFamily: {
  'mono': ['JetBrains Mono', 'monospace'],
  'futuristic': ['Orbitron', 'sans-serif'],
}
```

---

## User Flow

### First Time User
1. Opens app → LoginScreen appears
2. Enters name → Click "Enter System"
3. Main dashboard loads with:
   - Status panel (level 1, rank E, 0 XP)
   - Stats board (all stats at 10)
   - Quest board (3 default quests)

### Daily Usage
1. User completes real-life task
2. Clicks "Complete" on matching quest
3. XP bar fills smoothly
4. Stat increases
5. If enough XP → "LEVEL UP!" overlay
6. Repeats for other quests

### Adding Custom Quest
1. Click "+ Add Quest" button
2. Modal opens
3. Fill form:
   - Title: "Read 30 pages"
   - XP: 10
   - Stat: Intelligence
   - Amount: 1
4. Click "Create Quest"
5. Quest appears in list

### Daily Reset (Automatic)
- System checks time at midnight
- If quests incomplete:
  - Penalty notification appears
  - -3 Discipline applied
- All daily quests reset to incomplete
- Streak updated

### Logout
1. Click "Logout" button (top-right)
2. Confirmation dialog
3. Returns to LoginScreen
4. All data saved in localStorage

---

## Key Features Implemented

✅ **Authentication:**
- Custom player name
- Login/logout flow
- Persistent sessions

✅ **Quest System:**
- Pre-loaded default quests
- Create custom quests
- Complete with rewards
- Daily quest tracking
- Quest persistence

✅ **Progression:**
- XP gain from quests
- Automatic level ups
- Dramatic level up animation
- Rank progression (E→S)
- Exponential XP curve

✅ **Stats:**
- 5 different stats
- Stat rewards from quests
- Visual animated bars
- Stat bonuses on level up

✅ **Streak System:**
- Daily activity tracking
- Current streak display
- Longest streak record
- Fire emoji indicator

✅ **Penalty System:**
- Midnight quest check
- -3 Discipline for incomplete quests
- Red warning notification
- Daily reset mechanism

✅ **UI/UX:**
- Smooth animations (Framer Motion)
- Hover effects on all buttons
- Click feedback
- Loading states
- Responsive design (mobile-friendly)
- Solo Leveling blue aesthetic
- Glass morphism panels
- Neon glow effects

---

## Technical Implementation Details

### React Patterns Used

**Component Composition:**
```
App
├── Background
├── StatusPanel
├── StatsBoard
└── QuestBoard
    └── QuestCard (multiple)
```

**State Management Pattern:**
```javascript
// In component
const { player, completeQuest } = usePlayerStore();

// Use data
<div>{player.level}</div>

// Call action
onClick={() => completeQuest(questId)}

// Store automatically updates all components
```

**Animation Pattern:**
```javascript
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
>
```

### Data Flow
```
User Action → Component → Store Action → Store Updates → Components Re-render
```

Example:
```
Click "Complete" 
  → QuestBoard.handleComplete()
  → usePlayerStore.completeQuest()
  → Updates: player.xp, stats.intelligence, quest.completed
  → StatusPanel sees new XP → Re-renders XP bar
  → StatsBoard sees new stat → Re-renders stat bar
```

---

## Commands

### Development
```bash
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Build for production
npm run preview      # Preview production build
```

### Git
```bash
git add .                    # Stage all changes
git commit -m "message"      # Commit changes
git push                     # Push to GitHub
git status                   # Check status
```

---

## Browser Storage

**Location:** DevTools → Application → Local Storage → `http://localhost:5173`

**Key:** `solo-leveling-storage`

**Data Stored:**
- Player info (name, level, rank, XP)
- All stats
- All quests
- Streak data

**To Reset Data:**
1. Open DevTools (F12)
2. Go to Application tab
3. Local Storage → Select your site
4. Right-click → Clear
5. Refresh page

---

## Features NOT Implemented Yet

❌ Sound effects (quest complete, level up)
❌ Achievement system
❌ Statistics dashboard with graphs
❌ Backend database (Supabase)
❌ User authentication
❌ Leaderboard
❌ Share to social media
❌ Quest timers
❌ Quest difficulty levels
❌ Quest categories
❌ Progressive Web App (PWA)
❌ Live deployment (Vercel)

---

## Known Issues / Limitations

1. **No Backend:** Data only stored locally, can't sync across devices
2. **No Auth:** Anyone can access anyone's data if they know the localStorage key
3. **Manual Time Check:** Daily reset requires app to be open at midnight
4. **No Notifications:** Can't remind user about incomplete quests
5. **Single User:** Can't have multiple profiles
6. **No Backup:** If localStorage cleared, all progress lost

---

## Future Enhancements (To Be Added)

### Phase 1: Enhanced Features
- Sound effects system
- Achievement badges
- Quest timers
- Quest difficulty (Easy/Medium/Hard)
- Quest categories (Coding/Fitness/Study)

### Phase 2: Analytics
- Statistics dashboard
- XP gained over time graph
- Stat progression charts
- Weekly/monthly reports

### Phase 3: Backend
- Supabase integration
- Cloud data storage
- User authentication
- Cross-device sync

### Phase 4: Social
- Leaderboard
- Friend system
- Share achievements
- Challenge friends

### Phase 5: Mobile & Deployment
- Progressive Web App
- Install on phone
- Push notifications
- Deploy to Vercel (make live)

---

## Learning Resources

**React:**
- https://react.dev/learn

**Tailwind CSS:**
- https://tailwindcss.com/docs

**Framer Motion:**
- https://www.framer.com/motion/

**Zustand:**
- https://zustand-demo.pmnd.rs/

**Vite:**
- https://vitejs.dev/guide/

---

## Git History

```
Commit 1: Initial commit
Commit 2: Complete Solo Leveling System Window app
Commit 3: Add login, enhanced UI, quest creator, penalties
Commit 4: Update to Solo Leveling blue color scheme
Commit 5: Add stronger borders and boxed styling
```

---

## Support & Contact

**Repository:** https://github.com/AkulkrishnaMS/solo-leveling-system
**Owner:** AkulkrishnaMS

---

*Last Updated: January 27, 2026*
*Version: 1.0.0*
