const db     = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');

// POST /api/auth/register
exports.register = async (req, res) => {
  const { voter_id, name, email, password } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    await db.query(
      'INSERT INTO voters (voter_id, name, email, password_hash) VALUES (?,?,?,?)',
      [voter_id, name, email, hash]
    );
    res.status(201).json({ message: 'Voter registered successfully' });
  } catch (err) {
    console.error('Registration Error:', err);
    res.status(400).json({ error: 'Registration failed', details: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    // Check for hardcoded System Admin
    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      const token = jwt.sign(
        { voter_id: 'SYSTEM_ADMIN', role: 'admin' },
        process.env.JWT_SECRET,
        { expiresIn: '12h' }
      );
      return res.json({ token, role: 'admin', name: 'System Admin' });
    }
    const [rows] = await db.query('SELECT * FROM voters WHERE email = ?', [email]);
    if (!rows.length) return res.status(404).json({ error: 'User not found' });

    const voter = rows[0];
    const match = await bcrypt.compare(password, voter.password_hash);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    const [voteRows] = await db.query('SELECT election_id FROM votes WHERE voter_id = ?', [voter.voter_id]);
    const votedElections = voteRows.map(r => r.election_id);

    const token = jwt.sign(
      { voter_id: voter.voter_id, role: voter.role },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );
    res.json({ token, role: voter.role, name: voter.name, voted_elections: votedElections });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ error: 'Login failed', details: err.message });
  }
};