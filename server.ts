import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getGenAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
  }
  return aiClient;
}

// AI Money Bestie Chat API Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, context } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const client = getGenAIClient();

    if (!client) {
      // Fallback smart Gen-Z response if API key is not configured yet
      const lowerMsg = message.toLowerCase();
      let reply = "Bestie! I'm here for you fr 💅. Keep tracking those vibes and don't let impulse buys break your streak!";
      
      if (lowerMsg.includes('roast') || lowerMsg.includes('boba') || lowerMsg.includes('spent')) {
        reply = "You spent money again bestie?! 😭 That boba/iced coffee addiction is literally costing you a festival ticket. Time to lock in! 🔒✨";
      } else if (lowerMsg.includes('save') || lowerMsg.includes('tip') || lowerMsg.includes('how')) {
        reply = "Pro tip, bestie: try the 24-hour rule! If you see something hot, wait 1 day. 9/10 times you'll forget it even existed! 💸✨";
      }

      return res.json({
        reply,
        suggestedActions: ["How to save? 💸", "Spending Roast 🔥"]
      });
    }

    const systemInstruction = `You are "AI Money Bestie", a witty, hilarious, and hyper-supportive Gen-Z financial assistant inside the VibeCheck app.
You talk in modern Gen-Z style (using words like 'bestie', 'slay', 'baddie', 'fr', 'no cap', 'valid', 'lock in', 'it's giving', 'spill', 'bb').
You offer real financial wisdom disguised as fun, humorous banter. 
User's current state: Balance = ${context?.balance || '$4,206.90'}, Days Clean Streak = ${context?.streakDays || 15}, Recent Vibes = ${JSON.stringify(context?.recentVibes || [])}.

Rules:
1. Keep replies under 3 short sentences unless detailed breakdown is explicitly asked.
2. Use relevant emojis naturally.
3. Be witty, playful, and roasty when they overspend, but encouraging when they save.
4. Always give practical, actionable advice with a humorous vibe.`;

    const formattedHistory = Array.isArray(history) 
      ? history.map((item: { sender: string; text: string }) => `${item.sender === 'user' ? 'User' : 'AI Bestie'}: ${item.text}`).join('\n')
      : '';

    const prompt = formattedHistory 
      ? `Chat history:\n${formattedHistory}\n\nUser's new message: ${message}`
      : message;

    const response = await client.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    const replyText = response.text || "Bestie! I'm here for you 💅";

    res.json({
      reply: replyText,
      suggestedActions: ["How to save? 💸", "Spending Roast 🔥"]
    });

  } catch (error: any) {
    console.error('Chat API Error:', error);
    res.status(500).json({ 
      error: 'Failed to generate response',
      reply: "Bestie, my brain glitched for a sec 😵‍💫 Try asking me again!"
    });
  }
});

async function startServer() {
  // Vite middleware for dev or static serving for prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VibeCheck server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
