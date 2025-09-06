import express from 'express';
import cors from 'cors';
import { processMessage } from './controllers/chatController.js';
import { clearHistory } from './models/historyModel.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware - CORS fix
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');

  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Origin', 'Accept']
}));

app.use(express.json());

// Routes
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    console.log('Received message:', message);
    
    const reply = await processMessage(message);
    
    res.json({ 
      success: true, 
      reply: reply,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Kuch galat ho gaya. Please try again.'
    });
  }
});

app.post('/api/clear-history', (req, res) => {
  try {
    clearHistory();
    res.json({ 
      success: true, 
      message: 'History cleared successfully' 
    });
  } catch (error) {
    console.error('Clear history error:', error);
    res.status(500).json({ 
      error: 'Failed to clear history' 
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Chatbot API is running!',
    timestamp: new Date().toISOString()
  });
});

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({
    message: 'CORS is working!',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Chatbot API server running on http://localhost:${PORT}`);
  console.log(`📡 CORS enabled for frontend connections`);
});
