require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { summarizeText } = require('./llm');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post('/api/summarize', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || typeof text !== 'string' || text.trim().length < 10) {
      return res.status(400).json({ error: 'Text must be at least 10 characters long.' });
    }
    if (text.length > 10000) {
      return res.status(400).json({ error: 'Text must be less than 10,000 characters.' });
    }
    const result = await summarizeText(text);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});