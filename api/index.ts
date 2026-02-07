import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const API_KEY = process.env.POLZA_API_KEY || process.env.VITE_POLZA_API_KEY;
const BASE_URL = process.env.VITE_POLZA_BASE_URL;
const MODEL = process.env.VITE_POLZA_MODEL;

if (!API_KEY || !BASE_URL) {
  console.error('Missing API credentials in environment variables.');
}

app.post('/api/chat', async (req, res) => {
  try {
    const { messages, jsonMode } = req.body;

    const body: any = {
        model: MODEL || 'openai/gpt-4o-mini',
        messages: messages,
    };

    if (jsonMode) {
        body.response_format = { type: 'json_object' };
    }

    const response = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('API Error:', response.status, errorData);
      return res.status(response.status).json({ error: 'Failed to fetch from AI provider' });
    }

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error('Server Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Export the app for Vercel Serverless
export default app;

if (process.env.NODE_ENV !== 'production') {
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
}