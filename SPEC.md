# FitForge AI - Intelligent Fitness Trainer

## 1. Concept & Vision

FitForge AI is a bold, unapologetically loud fitness companion that combines the tactile satisfaction of paper with the punchy energy of Neobrutalism. It feels like a digital gym notebook that screams encouragement—chunky borders, sticker-like badges, and shadows that pop off the screen. The AI acts as your personal trainer who types in ALL CAPS, celebrates every win, and isn't afraid to push you harder. This is fitness software that looks as intense as your workout.

## 2. Design Language

### Aesthetic Direction
**Neobrutalism meets Paper** — Think gym locker room notices meets high-contrast editorial design. Bold black outlines (3-4px), offset shadows that feel hand-drawn, chunky rounded corners (12-16px), and elements that look like they could be peeled off the screen. Inner pages adopt a "paper" aesthetic with slightly softer colors, lined textures, and handwritten-style elements.

### Color Palette
```
Primary:        #FF6B35 (Energetic Orange)
Secondary:      #4ECDC4 (Teal Splash)
Accent 1:       #FFE66D (Victory Yellow)
Accent 2:       #FF006E (Motivation Pink)
Accent 3:       #3A86FF (Power Blue)
Dark BG:        #1A1A2E (Deep Night)
Dark Surface:   #252541 (Midnight Panel)
Light BG:       #F7F7F5 (Paper White)
Light Surface:  #FFFFFF (Pure White)
Text Dark:      #1A1A2E
Text Light:     #F7F7F5
Success:       #06D6A0
Warning:       #FFD166
Error:         #EF476F
```

### Typography
- **Headings**: `Space Grotesk` (Bold 700, ExtraBold 800) — geometric, powerful
- **Body**: `Inter` (Regular 400, Medium 500, Semibold 600) — clean, readable
- **Accent/Badges**: `Permanent Marker` — hand-written energy for gamification
- **Fallback**: system-ui, sans-serif

### Spatial System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96
- Border radius: 8px (small), 12px (medium), 16px (large), 24px (extra-large)
- Border width: 2px (standard), 4px (emphasis), 6px (heavy)
- Shadow offset: 4px (small), 8px (medium), 12px (large)

### Motion Philosophy
- **Bouncy entrances**: Elements enter with scale(0.9) → scale(1.02) → scale(1), 300ms spring
- **Offset shadows**: Hover shifts shadow from offset to centered (lift effect), 150ms
- **Staggered reveals**: Dashboard cards appear 50ms apart, cascading down
- **Celebration bursts**: Achievements trigger confetti + scale pulse
- **Progress fills**: Bars animate with ease-out, 600ms
- **Tab transitions**: Slide + fade, 200ms

### Visual Assets
- **Icons**: Phosphor Icons (bold weight) — chunky, match Neobrutalism aesthetic
- **Illustrations**: Simple geometric shapes forming human figures in workout poses
- **Badges**: Sticker-style with slight rotation (-3° to 3°), glossy overlay
- **Decorative**: Halftone dot patterns, diagonal stripes for emphasis areas

## 3. Layout & Structure

### Overall Architecture
- **Mobile-first**: Core experience designed for phone screens during workouts
- **Sidebar navigation** (desktop): Collapsible, icon + label, active state with filled background
- **Bottom navigation** (mobile): 5 main tabs with center action button elevated
- **Nested pages**: Slide-in panels from right (desktop) / bottom (mobile)

### Page Structure

#### Landing/Onboarding
- Full-screen hero with animated fitness silhouette
- Goal selection cards (bulk choose, toggle states)
- "Trainer Chat" onboarding flow to personalize

#### Dashboard (Home)
- Greeting header with time-based message + streak count
- Quick-action grid (Start Workout, Log Meal, View Progress, AI Chat)
- Today's workout card (expandable exercise list)
- Progress rings (calories, water, steps, protein)
- Activity feed preview
- Motivational quote/badges strip

#### AI Trainer Chat
- Full-screen chat interface
- Message bubbles with trainer "avatar" (stylized dumbbell icon)
- Quick reply chips for common actions
- Workout plan cards embedded in chat
- Progressive disclosure for detailed exercise info

#### Workout Tracker
- Active workout view with timer, current exercise, set/rep counter
- Rest timer overlay (full-screen countdown with motivational text)
- Exercise demonstration thumbnails (optional video placeholder)
- "I did it!" confirmation swipe/click

#### Meal Tracker
- Daily log with meal tabs (Breakfast, Lunch, Dinner, Snacks)
- Quick-add common foods
- Barcode scanner placeholder
- Macro pie chart summary
- Meal comparison to target

#### Progress Dashboard
- Date range selector
- Weight/measurement graph (line chart)
- Workout frequency heatmap
- Personal records showcase
- AI insights cards ("You tend to skip leg day")

#### Social/Leaderboard
- Weekly challenge cards
- Friend activity feed
- Leaderboard tables (sorted tabs: XP, Workouts, Streaks)
- Share achievement modal

#### Profile & Settings
- Avatar selection
- Goal adjustments
- Notification preferences
- Dark mode toggle
- Offline data management
- Google account sync status

### Responsive Strategy
- **320-480px**: Single column, bottom nav, stacked cards
- **481-768px**: 2-column grid for cards, full nav visible
- **769-1024px**: Sidebar collapses to icons, 3-column grids
- **1025px+**: Expanded sidebar, 4-column capability, hover states

## 4. Features & Interactions

### AI Fitness Planner
- **Chat-based intake**: Asks 5-7 questions (goals, experience, equipment, time, injuries, preferences)
- **Dynamic plan generation**: Creates weekly split, individual workouts, progressions
- **Interactive refinement**: "Make it harder", "I have 20 mins not 45", "Replace running with cycling"
- **Exercise details on demand**: Shows form cues, alternatives, muscle targeting
- **Plan persistence**: Save to profile, sync to Google Sheets

### Workout Tracking
- **Quick start**: Select from AI plan or build custom
- **Timer modes**: Stopwatch (AMRAP), Countdown (for rest), Interval
- **Set logging**: Tap to increment, long-press for custom weight/reps
- **Voice logging**: "50 pounds, 10 reps" (placeholder for voice integration)
- **Real-time stats**: Volume lifted, calories burned estimate, duration
- **Completion celebration**: Confetti burst, XP awarded, social share prompt

### Meal & Nutrition Tracking
- **Food database search**: Mock database with common items + calories/macros
- **Quick add**: Save frequent meals
- **Macro targets**: Set via AI or manual, visual progress bars
- **Water tracking**: Tap to log, daily goal
- **Meal comparison**: "You ate 40% more carbs than planned"

### Gamification System
- **XP Points**: Earned for workouts (10 XP/base), meals logged (5 XP), streaks (25 XP bonus)
- **Levels**: 1-100, visual progress bar with milestone unlocks
- **Achievement Badges**:
  - "First Blood" (complete first workout)
  - "Consistency King" (7-day streak)
  - "Night Owl" (workout after 9pm)
  - "Century Club" (100 workouts logged)
  - "Social Butterfly" (share 10 achievements)
  - "Meal Master" (hit macro targets 30 days)
- **Challenges**: Weekly themed challenges ("Upper Body Week", "Protein Goal Challenge")
- **Streaks**: Fire emoji counter, freeze mechanic (1 free pass per week)

### Leaderboards
- **Metrics**: Total XP, Workouts This Week, Current Streak, Total Volume Lifted
- **Timeframes**: This Week, This Month, All Time
- **Friends view**: Only show connections
- **Anonymity option**: Toggle to hide from leaderboards

### Social Sharing
- **Achievement cards**: Generate shareable images with stats
- **Workout summaries**: Post completion with map/length (mock)
- **Challenge invitations**: Send to friends
- **Motivational nudges**: Send "workout reminder" pings to friends (mock)

### Offline Mode
- **Service Worker**: Cache app shell and core data
- **IndexedDB**: Store workouts, meals, progress locally
- **Sync indicator**: Show when offline, queued changes count
- **Conflict resolution**: Last-write-wins with timestamp
- **Google Sheets sync**: Queue changes when offline, batch sync on reconnect

### Push Notifications
- **Workout reminders**: Configurable time, "Time to crush leg day!"
- **Streak at risk**: "You haven't worked out in 2 days"
- **Achievement unlocks**: "You're only 2 workouts away from Level 10!"
- **Friend activity**: "Sarah just completed a workout"
- **Daily check-in**: "Don't forget to log your meals today"
- **Permission request flow**: Explain benefits, not forced

### Dark Mode
- **System preference**: Auto-detect
- **Manual toggle**: In settings, animated transition (300ms)
- **Consistent theming**: All components respect mode
- **Preserve vibrant accents**: Colors pop in both modes

## 5. Component Inventory

### Buttons
- **Primary**: Orange fill (#FF6B35), black 3px offset shadow, scale to 0.98 on press
- **Secondary**: White/transparent fill, black border, same shadow behavior
- **Icon buttons**: Circular, icon-only, tooltip on hover
- **States**: Default, Hover (shadow centers), Active (shadow shrinks, slight translate), Disabled (50% opacity, no shadow), Loading (spinner replaces text)

### Cards
- **Workout Card**: White/dark surface, 3px black border, 8px offset shadow, slight rotation on hover
- **Achievement Badge**: 80px circle, glossy gradient overlay, icon centered, title below
- **Stat Card**: Number large + label, progress bar optional, icon accent
- **Leaderboard Row**: Rank number (large), avatar, name, stat, trend arrow

### Inputs
- **Text Input**: Full-width, 2px border, 12px radius, focus state with accent color glow
- **Number Stepper**: -/+ buttons flanking number, hold to fast-change
- **Toggle Switch**: Chunky 48x24px, thumb slides with bounce, color change
- **Checkbox/Radio**: Square/round with checkmark, fills on select
- **Dropdown**: Custom styled, max-height with scroll, checkmark for selected

### Navigation
- **Top Bar**: Title centered, back arrow left, action icons right, 64px height
- **Bottom Tab Bar**: 5 tabs, center one elevated (FAB-style), icon + label, active fill state
- **Sidebar**: Logo top, nav items stacked, collapse button, user avatar bottom

### Chat Components
- **Message Bubble (AI)**: Left-aligned, teal background, rounded corners (no rotation on first, slight on consecutive)
- **Message Bubble (User)**: Right-aligned, orange background, white text
- **Quick Reply Chip**: Pill-shaped, border only, tappable
- **Embedded Card (Workout)**: White card within chat, exercise list, "Start Workout" button

### Progress & Data Viz
- **Circular Progress**: Ring with percentage center, animated fill
- **Linear Progress Bar**: Rounded ends, gradient fill option
- **Line Chart**: Smooth curves, dot markers, tooltip on hover
- **Heatmap**: 7-column grid, intensity coloring

### Modals & Overlays
- **Confirmation Modal**: Centered, backdrop blur, title, description, action buttons
- **Full-screen Modal**: Slides from bottom, handle bar at top
- **Toast Notifications**: Top-right, auto-dismiss, action button optional
- **Rest Timer Overlay**: Full-screen dim, large countdown, skip button

### States (All Components)
- **Default**: Standard appearance
- **Hover**: Subtle lift (shadow change, scale 1.01)
- **Active/Pressed**: Compress (shadow shrinks, scale 0.98)
- **Disabled**: Reduced opacity (0.5), cursor not-allowed
- **Loading**: Skeleton shimmer or spinner
- **Empty**: Illustration + message + action button
- **Error**: Red border, error message below, shake animation

## 6. Technical Approach

### Frontend Stack
- **React 18** with functional components and hooks
- **Tailwind CSS** for styling (with custom config for design tokens)
- **React Router** for navigation
- **Context API** for state management (Auth, Theme, Offline)
- **LocalStorage + IndexedDB** for persistence
- **Service Worker** for offline capability

### Key Libraries
- `recharts` for data visualization
- `framer-motion` for animations
- `date-fns` for date manipulation
- `zustand` (optional) if Context becomes unwieldy

### AI Chat Implementation
- **Mock AI responses**: Predefined response trees based on keywords
- **Contextual prompts**: Stored in component state
- **Question flow**: Sequential questions stored in state machine
- **Plan generation**: Template-based with randomization for variety
- **Storage**: Plans saved to localStorage + IndexedDB

### Offline Strategy
```
App Shell (cached) → Core Assets (cached) → Dynamic Data (IndexedDB)
                                          ↓
                        Pending Actions Queue (IndexedDB)
                                          ↓
                        Sync on Reconnect (Google Sheets API)
```

### Google Integration
- **OAuth 2.0**: For Google Sheets/Drive access
- **Sheets API**: Write workout plans, read meal history
- **Drive API**: Store exported PDFs of progress reports
- **Mock Mode**: Simulated responses when not connected

### Data Models

#### User Profile
```typescript
{
  id: string,
  name: string,
  email: string,
  avatar: string,
  goals: ('weight_loss' | 'muscle_gain' | 'endurance' | 'general')[],
  experience: 'beginner' | 'intermediate' | 'advanced',
  preferences: { workoutDays: number, workoutDuration: number, equipment: string[] },
  achievements: string[],
  totalXP: number,
  level: number,
  currentStreak: number,
  lastWorkoutDate: string,
  settings: { darkMode: boolean, notifications: boolean, offlineMode: boolean }
}
```

#### Workout Plan
```typescript
{
  id: string,
  name: string,
  userId: string,
  createdAt: string,
  weeks: WorkoutWeek[],
  isActive: boolean
}
```

#### Workout Log
```typescript
{
  id: string,
  userId: string,
  planId: string,
  date: string,
  exercises: { name: string, sets: { reps: number, weight: number, completed: boolean }[] }[],
  duration: number,
  caloriesBurned: number,
  notes: string
}
```

#### Meal Log
```typescript
{
  id: string,
  userId: string,
  date: string,
  meals: { type: 'breakfast' | 'lunch' | 'dinner' | 'snack', foods: FoodItem[], totalMacros: Macros }[]
}
```

### API Design (Mock/Simulated)
```
POST /api/auth/google → { user, token }
GET  /api/user/profile → User
PUT  /api/user/profile → User
GET  /api/workouts/plans → WorkoutPlan[]
POST /api/workouts/plans → WorkoutPlan
GET  /api/workouts/logs?range=week → WorkoutLog[]
POST /api/workouts/logs → WorkoutLog
GET  /api/meals/logs?date=YYYY-MM-DD → MealLog
POST /api/meals/logs → MealLog
POST /api/sync/google-sheets → { success: boolean }
GET  /api/leaderboard?metric=xp&range=week → LeaderboardEntry[]
```

### File Structure
```
/src
  /components
    /ui (Button, Card, Input, etc.)
    /layout (Sidebar, TopBar, BottomNav)
    /chat (ChatBubble, QuickReply, WorkoutCard)
    /workout (ExerciseCard, Timer, SetLogger)
    /nutrition (MealCard, MacroRing, FoodItem)
    /progress (Charts, Heatmap, StatCard)
    /social (Leaderboard, AchievementBadge, ShareCard)
    /common (Modal, Toast, LoadingSkeleton)
  /pages
    Dashboard.jsx
    AIChat.jsx
    WorkoutTracker.jsx
    MealTracker.jsx
    Progress.jsx
    Social.jsx
    Profile.jsx
    Settings.jsx
  /hooks
    useAuth.js
    useTheme.js
    useOffline.js
    useNotifications.js
  /context
    AuthContext.jsx
    ThemeContext.jsx
    AppContext.jsx
  /services
    aiTrainer.js
    googleSheets.js
    offlineSync.js
  /utils
    constants.js
    helpers.js
    mockData.js
  /styles
    globals.css
  App.jsx
  index.jsx
/public
  sw.js (Service Worker)
```