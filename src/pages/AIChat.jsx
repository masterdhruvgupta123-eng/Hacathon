import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { chatWithAI } from '../services/aiService'
import Button from '../components/ui/Button'
import { Card, CardBody } from '../components/ui/Card'

const suggestedMessages = [
  "Create a workout plan for muscle gain",
  "What's a good pre-workout meal?",
  "How can I improve my deadlift form?",
  "Give me tips for weight loss",
]

export default function AIChat() {
  const { user } = useAuth()
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hey there! I'm your AI fitness coach. I can help you with workout plans, nutrition advice, form tips, and motivation. What can I help you with today? 💪",
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (message) => {
    if (!message.trim() || loading) return

    const userMessage = { role: 'user', content: message }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await chatWithAI(message, messages)
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Try again in a moment! 🔧",
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleSend(input)
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4"
      >
        <h1 className="font-heading font-bold text-3xl mb-2">AI Coach</h1>
        <p className="text-gray-500">Get personalized fitness guidance</p>
      </motion.div>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`
                max-w-[80%] p-4 rounded-neo border-3 border-black
                ${message.role === 'user'
                  ? 'bg-primary text-white'
                  : 'bg-white'
                }
              `}>
                {message.role === 'assistant' && (
                  <span className="text-2xl mr-2">🤖</span>
                )}
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </motion.div>
          ))}
          
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-white p-4 rounded-neo border-3 border-black">
                <span className="text-2xl animate-pulse">🤖</span>
                <span className="ml-2">Thinking...</span>
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t-3 border-black">
          <div className="mb-3 flex gap-2 overflow-x-auto pb-2">
            {suggestedMessages.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSend(suggestion)}
                className="px-3 py-1 rounded-full border-2 border-black bg-gray-100
                         text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about fitness..."
              className="flex-1 px-4 py-3 rounded-neo border-3 border-black
                       focus:outline-none focus:ring-4 focus:ring-primary/30"
            />
            <Button type="submit" loading={loading} disabled={!input.trim()}>
              Send
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}