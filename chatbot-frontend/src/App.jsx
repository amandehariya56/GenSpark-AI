import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, RotateCcw, Loader2 } from 'lucide-react'

function App() {
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage = { type: 'user', content: inputValue, timestamp: new Date() }
    setMessages(prev => [...prev, userMessage])
    const messageToSend = inputValue
    setInputValue('')
    setIsLoading(true)

    try {
      // Try backend first
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: messageToSend }),
        mode: 'cors',
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      const botMessage = {
        type: 'bot',
        content: data.reply || 'Sorry, kuch galat ho gaya!',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      console.error('Backend not available, using mock response:', error)

      // Mock response when backend is not available
      const mockResponses = [
        `Namaste! Aapne kaha "${messageToSend}". Main Gemini AI hun! 🤖`,
        `Interesting question about "${messageToSend}"! Backend connect hone ke baad main aur detailed answer de sakta hun.`,
        `"${messageToSend}" - ye achha topic hai! Abhi main mock mode mein hun, backend start karne ke baad real AI responses milenge! 🚀`,
        `Aapka message "${messageToSend}" samjh gaya! Backend server start karne ke baad main proper Gemini AI responses de sakta hun! ✨`,
        `Great question! "${messageToSend}" ke baare mein main backend connect hone ke baad detailed answer de sakta hun! 🧠`
      ]

      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)]

      const mockMessage = {
        type: 'bot',
        content: `🔄 Mock Mode: ${randomResponse}\n\n💡 Backend server start karne ke liye:\n1. Terminal open kariye\n2. cd D:\\AI_project\\ai_personal\\chatbot\n3. node server.js`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, mockMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const clearHistory = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/clear-history', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'cors',
      })

      if (response.ok) {
        setMessages([])
      } else {
        console.error('Failed to clear history on server')
        setMessages([]) // Clear locally anyway
      }
    } catch (error) {
      console.error('Error clearing history:', error)
      setMessages([]) // Clear locally anyway
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="app-container">
      <div className="chat-container">
        {/* Header */}
        <div className="chat-header">
          <div className="header-content">
            <div className="message-icon">
              <Bot size={24} />
            </div>
            <h1>🤖 GenSpark AI</h1>
          </div>
          <button
            onClick={clearHistory}
            className="clear-btn"
            title="Clear History"
          >
            <RotateCcw size={20} />
          </button>
        </div>

        {/* Messages Container */}
        <div className="messages-container">
          {messages.length === 0 && (
            <div className="welcome-message">
              <Bot size={64} style={{color: '#667eea', margin: '0 auto 1rem'}} />
              <h2>Namaste! 🙏</h2>
              <p>Main aapka AI assistant hun. Kuch bhi puchiye!</p>
            </div>
          )}

          {messages.map((message, index) => (
            <div key={index} className={`message ${message.type}`}>
              <div className="message-icon">
                {message.type === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className="message-content">
                <p>{message.content}</p>
                <span style={{fontSize: '0.75rem', opacity: 0.7, marginTop: '0.25rem', display: 'block'}}>
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message bot">
              <div className="message-icon">
                <Bot size={20} />
              </div>
              <div className="message-content">
                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  <Loader2 style={{animation: 'spin 1s linear infinite'}} size={16} />
                  <span>Typing...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Container */}
        <div className="input-container">
          <div className="input-wrapper">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message... (Press Enter to send)"
              className="message-input"
              rows="1"
              disabled={isLoading}
            />
            <button
              onClick={sendMessage}
              className="send-btn"
              disabled={!inputValue.trim() || isLoading}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App;


