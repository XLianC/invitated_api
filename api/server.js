require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// Routes
// IMPORTANT: path must go one level up from /api/server.js
const rsvpRouter = require('../routes/rsvps')(supabase);

app.use('/api/rsvps', rsvpRouter);

// Root route
app.get('/', (req, res) => {
  res.send('Wedding RSVP API is running on Vercel 🚀');
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`🚀 Local server running on port ${PORT}`));
}

// 🚀 Vercel requires export, NOT app.listen()
module.exports = app;