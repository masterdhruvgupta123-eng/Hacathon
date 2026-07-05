import { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import Button from '../components/ui/Button'

const leaderboardData = [
  { rank: 1, name: 'Mike Johnson', xp: 2450, avatar: 'M', level: 12 },
  { rank: 2, name: 'Sarah Chen', xp: 2180, avatar: 'S', level: 11 },
  { rank: 3, name: 'Alex Rivera', xp: 1920, avatar: 'A', level: 10 },
  { rank: 4, name: 'Jordan Lee', xp: 1750, avatar: 'J', level: 9 },
  { rank: 5, name: 'Taylor Kim', xp: 1600, avatar: 'T', level: 8 },
  { rank: 6, name: 'Chris Wong', xp: 1450, avatar: 'C', level: 7 },
  { rank: 7, name: 'Morgan Davis', xp: 1300, avatar: 'M', level: 6 },
  { rank: 8, name: 'Casey Brown', xp: 1100, avatar: 'C', level: 5 },
]

const challenges = [
  {
    id: 1,
    title: '7-Day Workout Streak',
    description: 'Complete a workout every day for a week',
    progress: 5,
    total: 7,
    reward: '🔥 100 XP',
    color: 'primary',
  },
  {
    id: 2,
    title: 'Nutrition Master',
    description: 'Hit your protein goal 5 days in a row',
    progress: 3,
    total: 5,
    reward: '💪 75 XP',
    color: 'success',
  },
  {
    id: 3,
    title: 'Early Bird',
    description: 'Complete 3 workouts before 8 AM',
    progress: 1,
    total: 3,
    reward: '🌅 50 XP',
    color: 'secondary',
  },
  {
    id: 4,
    title: 'Challenge Champion',
    description: 'Complete any 5 challenges',
    progress: 2,
    total: 5,
    reward: '🏆 150 XP',
    color: 'accent',
  },
]

const friends = [
  { id: 1, name: 'Mike Johnson', status: 'online', activity: '💪 Working out' },
  { id: 2, name: 'Sarah Chen', status: 'offline', activity: 'Last seen 2h ago' },
  { id: 3, name: 'Alex Rivera', status: 'online', activity: '🔥 7 day streak' },
]

export default function Social() {
  const { workoutLogs, mealLogs } = useApp()
  const [activeTab, setActiveTab] = useState('leaderboard')

  const userXP = workoutLogs.length * 10 + mealLogs.length * 5 + 450
  const userLevel = Math.floor(userXP / 200) + 1
  const userRank = leaderboardData.findIndex(l => l.xp < userXP) + 1 || leaderboardData.length + 1

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-heading font-bold text-3xl mb-2">Social</h1>
        <p className="text-gray-500">Compete with friends and complete challenges</p>
      </motion.div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {['leaderboard', 'challenges', 'friends'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              px-4 py-2 rounded-neo border-3 border-black font-heading font-bold
              transition-all whitespace-nowrap
              ${activeTab === tab
                ? 'bg-primary text-white'
                : 'bg-white hover:bg-gray-100'
              }
            `}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'leaderboard' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          <Card>
            <CardBody className="flex items-center gap-4 bg-accent-yellow/10 border-2 border-accent-yellow">
              <div className="w-16 h-16 rounded-full bg-primary text-white
                            flex items-center justify-center font-heading font-bold text-2xl">
                U
              </div>
              <div className="flex-1">
                <p className="font-heading font-bold text-lg">You</p>
                <p className="text-sm text-gray-500">Level {userLevel}</p>
              </div>
              <div className="text-right">
                <p className="font-heading font-bold text-2xl">#{userRank}</p>
                <p className="text-sm text-gray-500">{userXP} XP</p>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="font-heading font-bold text-xl">Top Athletes</h2>
            </CardHeader>
            <CardBody className="p-0">
              <div className="divide-y-2 divide-black">
                {leaderboardData.map((user, index) => (
                  <div
                    key={index}
                    className={`
                      flex items-center gap-4 p-4
                      ${index < 3 ? 'bg-accent-yellow/5' : ''}
                    `}
                  >
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center
                      font-heading font-bold border-2 border-black
                      ${index === 0 ? 'bg-accent-yellow' : index === 1 ? 'bg-gray-300' : index === 2 ? 'bg-amber-600 text-white' : 'bg-gray-100'}
                    `}>
                      {user.rank}
                    </div>
                    <div className={`
                      w-12 h-12 rounded-full bg-secondary text-white
                      flex items-center justify-center font-heading font-bold text-xl
                    `}>
                      {user.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="font-heading font-bold">{user.name}</p>
                      <p className="text-sm text-gray-500">Level {user.level}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-heading font-bold">{user.xp.toLocaleString()}</p>
                      <p className="text-sm text-gray-500">XP</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </motion.div>
      )}

      {activeTab === 'challenges' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid sm:grid-cols-2 gap-4"
        >
          {challenges.map((challenge) => (
            <Card key={challenge.id}>
              <CardBody>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">
                    {challenge.color === 'primary' ? '🎯' : challenge.color === 'success' ? '💪' : challenge.color === 'secondary' ? '🌅' : '🏆'}
                  </span>
                  <span className="px-2 py-1 rounded-full bg-accent-yellow text-sm font-bold">
                    {challenge.reward}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-lg mb-1">{challenge.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{challenge.description}</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-bold">{challenge.progress}/{challenge.total}</span>
                  </div>
                  <div className="h-3 rounded-full bg-gray-200 border-2 border-black overflow-hidden">
                    <div
                      className={`
                        h-full transition-all
                        ${challenge.color === 'primary' ? 'bg-primary' : challenge.color === 'success' ? 'bg-success' : challenge.color === 'secondary' ? 'bg-secondary' : 'bg-accent-yellow'}
                      `}
                      style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                    />
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </motion.div>
      )}

      {activeTab === 'friends' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          <Card>
            <CardHeader>
              <h2 className="font-heading font-bold text-xl">Your Friends</h2>
            </CardHeader>
            <CardBody className="p-0">
              {friends.map((friend, index) => (
                <div
                  key={friend.id}
                  className="flex items-center gap-4 p-4 border-b-2 border-black last:border-b-0"
                >
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-secondary text-white
                                  flex items-center justify-center font-heading font-bold text-xl">
                      {friend.name.charAt(0)}
                    </div>
                    <div className={`
                      absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white
                      ${friend.status === 'online' ? 'bg-success' : 'bg-gray-400'}
                    `} />
                  </div>
                  <div className="flex-1">
                    <p className="font-heading font-bold">{friend.name}</p>
                    <p className="text-sm text-gray-500">{friend.activity}</p>
                  </div>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </div>
              ))}
            </CardBody>
          </Card>

          <Card>
            <CardBody>
              <h3 className="font-heading font-bold mb-4">Invite Friends</h3>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter friend's email"
                  className="flex-1 px-4 py-3 rounded-neo border-3 border-black
                           focus:outline-none focus:ring-4 focus:ring-primary/30"
                />
                <Button>Send Invite</Button>
              </div>
            </CardBody>
          </Card>
        </motion.div>
      )}
    </div>
  )
}