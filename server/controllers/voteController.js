const db = require('../config/db');

// POST /api/votes/cast
exports.castVote = async (req, res) => {
  const { candidate_id, election_id } = req.body;
  const voter_id = req.user.voter_id;

  try {
    // Check if the voter already voted in THIS election specifically
    const [existingVote] = await db.query(
      'SELECT * FROM votes WHERE voter_id = ? AND election_id = ?', 
      [voter_id, election_id]
    );
    if (existingVote.length > 0)
      return res.status(400).json({ error: 'You have already voted in this specific election' });

    // Check election is active
    const [election] = await db.query(
      'SELECT status FROM elections WHERE election_id = ?', [election_id]
    );
    if (!election.length || election[0].status !== 'active')
      return res.status(400).json({ error: 'Election is not active' });

    // Insert vote atomically
    await db.query('START TRANSACTION');
    await db.query(
      'INSERT INTO votes (voter_id, candidate_id, election_id) VALUES (?,?,?)',
      [voter_id, candidate_id, election_id]
    );
    await db.query('COMMIT');

    res.json({ message: 'Vote cast successfully' });
  } catch (err) {
    await db.query('ROLLBACK');
    console.error('Cast Vote Error:', err);
    res.status(500).json({ error: 'Vote failed', details: err.message });
  }
};

// GET /api/votes/results/:election_id
exports.getResults = async (req, res) => {
  const { election_id } = req.params;
  try {
    const [results] = await db.query(
      `SELECT c.name, c.party, COUNT(v.vote_id) AS vote_count
       FROM candidates c
       LEFT JOIN votes v ON c.candidate_id = v.candidate_id
         AND v.election_id = ?
       WHERE c.election_id = ?
       GROUP BY c.candidate_id
       ORDER BY vote_count DESC`,
      [election_id, election_id]
    );
    res.json(results);
  } catch (err) {
    console.error('Get Results Error:', err);
    res.status(500).json({ error: 'Could not fetch results', details: err.message });
  }
};