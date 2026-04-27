const db = require('../config/db');

exports.getCandidates = async (req, res) => {
  try {
    const { election_id } = req.params;
    const [rows] = await db.query(
      'SELECT * FROM candidates WHERE election_id = ?', [election_id]
    );
    res.json(rows);
  } catch (err) {
    console.error('Get Candidates Error:', err);
    res.status(500).json({ error: 'Failed to fetch candidates', details: err.message });
  }
};

exports.addCandidate = async (req, res) => {
  try {
    const { name, party, election_id } = req.body;
    await db.query(
      'INSERT INTO candidates (name, party, election_id) VALUES (?,?,?)',
      [name, party, election_id]
    );
    res.status(201).json({ message: 'Candidate added' });
  } catch (err) {
    console.error('Add Candidate Error:', err);
    res.status(500).json({ error: 'Failed to add candidate', details: err.message });
  }
};

exports.deleteCandidate = async (req, res) => {
  try {
    await db.query(
      'DELETE FROM candidates WHERE candidate_id = ?', [req.params.id]
    );
    res.json({ message: 'Candidate removed' });
  } catch (err) {
    console.error('Delete Candidate Error:', err);
    res.status(500).json({ error: 'Failed to delete candidate', details: err.message });
  }
};