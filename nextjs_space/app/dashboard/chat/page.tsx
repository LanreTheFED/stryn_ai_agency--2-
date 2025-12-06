
'use client'

import { useState, useRef, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { 
  Send, 
  Bot, 
  User, 
  MessageSquare, 
  Users,
  Settings,
  Phone,
  Video,
  Paperclip
} from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
  chatType: 'support' | 'ai_bot' | 'agent'
}

const chatTypes = [
  { id: 'support', label: 'Stryn Support', icon: Users, color: 'bg-green-600' },
  { id: 'ai_bot', label: 'AI Assistant', icon: Bot, color: 'bg-blue-600' },
  { id: 'agent', label: 'Your AI Agents', icon: MessageSquare, color: 'bg-purple-600' }
]

const sampleMessages: Message[] = [
  {
    id: '1',
    content: 'Hello! How can I help you optimize your AI automation today?',
    role: 'assistant',
    timestamp: new Date(Date.now() - 300000),
    chatType: 'ai_bot'
  },
  {
    id: '2',
    content: 'I\'d like to know how to improve my response times',
    role: 'user',
    timestamp: new Date(Date.now() - 240000),
    chatType: 'ai_bot'
  },
  {
    id: '3',
    content: 'Great question! Based on your current metrics, I can suggest several optimization strategies:\n\n1. Implement instant auto-responses for common inquiries\n2. Use smart message templates for faster replies\n3. Set up priority routing for high-value leads\n\nWould you like me to show you how to set these up?',
    role: 'assistant',
    timestamp: new Date(Date.now() - 180000),
    chatType: 'ai_bot'
  }
]

export default function ChatPage() {
  const { data: session } = useSession() || {}
  const [activeChat, setActiveChat] = useState<'support' | 'ai_bot' | 'agent'>('ai_bot')
  const [messages, setMessages] = useState<Message[]>(sampleMessages)
  const [newMessage, setNewMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!newMessage.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: newMessage,
      role: 'user',
      timestamp: new Date(),
      chatType: activeChat
    }

    setMessages(prev => [...prev, userMessage])
    setNewMessage('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: newMessage,
          chatType: activeChat,
          history: messages.filter(m => m.chatType === activeChat)
        }),
      })

      if (!response.ok) throw new Error('Failed to send message')

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let assistantMessage = ''

      const tempMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: '',
        role: 'assistant',
        timestamp: new Date(),
        chatType: activeChat
      }

      setMessages(prev => [...prev, tempMessage])

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          assistantMessage += chunk

          setMessages(prev => prev.map(msg => 
            msg.id === tempMessage.id 
              ? { ...msg, content: assistantMessage }
              : msg
          ))
        }
      }
    } catch (error) {
      console.error('Chat error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error. Please try again.',
        role: 'assistant',
        timestamp: new Date(),
        chatType: activeChat
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const currentChatMessages = messages.filter(m => m.chatType === activeChat)

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Chat Center</h1>
          <p className="text-gray-400">Connect with support, AI assistants, and manage your agents</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" className="border-gray-600">
            <Phone className="w-4 h-4 mr-2" />
            Voice Call
          </Button>
          <Button variant="outline" size="sm" className="border-gray-600">
            <Video className="w-4 h-4 mr-2" />
            Video Call
          </Button>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
        {/* Chat Type Selector */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-1"
        >
          <Card className="bg-black/50 border-white/10 h-full">
            <CardHeader>
              <CardTitle className="text-lg text-white">Conversations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {chatTypes.map((type) => {
                const isActive = activeChat === type.id
                return (
                  <Button
                    key={type.id}
                    variant={isActive ? "default" : "ghost"}
                    className={`w-full justify-start ${
                      isActive 
                        ? 'bg-red-600 hover:bg-red-700 text-white' 
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                    onClick={() => setActiveChat(type.id as any)}
                  >
                    <div className={`w-3 h-3 rounded-full mr-3 ${type.color}`} />
                    <type.icon className="w-4 h-4 mr-2" />
                    {type.label}
                  </Button>
                )
              })}
              
              <div className="pt-4 mt-4 border-t border-white/10">
                <div className="p-3 bg-gradient-to-r from-red-900/20 to-yellow-900/20 border border-red-600/30 rounded-lg">
                  <h4 className="text-white font-semibold text-sm mb-1">💡 Pro Tip</h4>
                  <p className="text-gray-300 text-xs">
                    Use AI Assistant for quick optimization tips and best practices.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Chat Interface */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <Card className="bg-black/50 border-white/10 h-full flex flex-col">
            <CardHeader className="border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {(() => {
                    const currentType = chatTypes.find(t => t.id === activeChat)
                    return (
                      <>
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${currentType?.color}`}>
                          {currentType && <currentType.icon className="w-5 h-5 text-white" />}
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">{currentType?.label}</h3>
                          <p className="text-gray-400 text-sm">
                            {activeChat === 'support' && 'Average response time: 5 minutes'}
                            {activeChat === 'ai_bot' && 'AI-powered assistant ready to help'}
                            {activeChat === 'agent' && 'Manage your deployed AI agents'}
                          </p>
                        </div>
                      </>
                    )
                  })()}
                </div>
                <Badge variant="outline" className="border-green-600 text-green-400">
                  Online
                </Badge>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentChatMessages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[80%] ${
                    message.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'
                  }`}>
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      {message.role === 'user' ? (
                        <AvatarFallback className="bg-red-600 text-white">
                          <User className="w-4 h-4" />
                        </AvatarFallback>
                      ) : (
                        <AvatarFallback className="bg-blue-600 text-white">
                          <Bot className="w-4 h-4" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <div className={`rounded-lg p-3 ${
                      message.role === 'user' 
                        ? 'bg-red-600 text-white' 
                        : 'bg-gray-800 text-gray-100'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center space-x-2 bg-gray-800 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                    <span className="text-gray-400 text-xs">AI is typing...</span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </CardContent>

            {/* Message Input */}
            <div className="border-t border-white/10 p-4">
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <div className="flex-1 relative">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                    placeholder={`Message ${chatTypes.find(t => t.id === activeChat)?.label}...`}
                    className="bg-gray-900 border-gray-700 pr-12"
                    disabled={isLoading}
                  />
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim() || isLoading}
                  className="bg-red-600 hover:bg-red-700 text-white px-4"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Press Enter to send • Shift + Enter for new line
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
