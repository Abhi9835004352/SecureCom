const express = require('express');
const cors    = require('cors');
require('dotenv').config();

const db              = require('./config/db');
const authRoutes      = require('./routes/authRoutes');
const voteRoutes      = require('./routes/voteRoutes');
const candidateRoutes = require('./routes/candidateRoutes');
const electionRoutes  = require('./routes/electionRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth',       authRoutes);
app.use('/api/votes',      voteRoutes);
app.use('/api/candidates', candidateRoutes);
app.use('/api/elections',  electionRoutes);

app.listen(process.env.PORT, async () => {
  console.log(`Server running on port ${process.env.PORT}`);
  try {
    await db.query('show tables');
    console.log('✅ Database connected successfully');
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
  }
});