import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Verify Cloudflare Turnstile
  app.post('/api/verify-turnstile', async (req, res) => {
    const { token } = req.body;
    const secretKey = (process.env.TURNSTILE_SECRET_KEY || "0x4AAAAAAC2FxgTrT9R6_EACYR3mxoiOWCw").trim();

    try {
      const response = await axios.post('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        secret: secretKey,
        response: token,
      });

      if (response.data.success) {
        res.json({ success: true });
      } else {
        res.status(400).json({ success: false, error: 'Turnstile verification failed' });
      }
    } catch (error: any) {
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  // API Route: Telegram Auto-Post
  app.post('/api/post-telegram', async (req, res) => {
    const { title, currentPrice, originalPrice, affiliateUrl, image } = req.body;
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      return res.json({ success: true, message: 'Telegram post simulated' });
    }

    const escapeHTML = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const safeTitle = escapeHTML(title || 'New Deal');
    const message = `🔥 <b>${safeTitle}</b>\n\n💰 <b>Deal Price:</b> ₹${currentPrice}\n❌ <b>MRP:</b> ₹${originalPrice}\n\n👉 <a href="${affiliateUrl}"><b>Buy Now</b></a>\n\n#PRIME_STORE #Deals`;

    try {
      if (image && image.startsWith('blob:')) {
        await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          chat_id: chatId,
          text: message,
          parse_mode: 'HTML'
        });
      } else {
        await axios.post(`https://api.telegram.org/bot${botToken}/sendPhoto`, {
          chat_id: chatId,
          photo: image || 'https://picsum.photos/seed/deal/800/400',
          caption: message,
          parse_mode: 'HTML'
        });
      }
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ success: false, error: 'Failed to post to Telegram' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
