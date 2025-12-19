require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { createClient } = require('@supabase/supabase-js');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Supabase PUBLIC client (anon key)
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Routes
const rsvpRouter = require('../routes/rsvps')(supabase);
const adminRoutes = require('../routes/admin');

app.use('/api/rsvps', rsvpRouter);
app.use('/api/admin', adminRoutes);

// Root
app.get('/', (req, res) => {
  res.send('Wedding RSVP API is running on Vercel 🚀');
});

// Local dev only
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () =>
    console.log(`🚀 Local server running on port ${PORT}`)
  );
}

// REQUIRED for Vercel
module.exports = app;