const db = require('../config/db');

exports.createElection = async (req, res) => {
  try {
    const { title, start_time, end_time } = req.body;
    await db.query(
      'INSERT INTO elections (title, start_time, end_time) VALUES (?,?,?)',
      [title, start_time, end_time]
    );
    res.status(201).json({ message: 'Election created' });
  } catch (err) {
    console.error('Create Election Error:', err);
    res.status(500).json({ error: 'Failed to create election', details: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    await db.query(
      'UPDATE elections SET status = ? WHERE election_id = ?',
      [status, req.params.id]
    );
    res.json({ message: `Election status set to ${status}` });
  } catch (err) {
    console.error('Update Election Status Error:', err);
    res.status(500).json({ error: 'Failed to update election status', details: err.message });
  }
};

exports.getElections = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM elections ORDER BY start_time DESC');
    res.json(rows);
  } catch (err) {
    console.error('Get Elections Error:', err);
    res.status(500).json({ error: 'Failed to fetch elections', details: err.message });
  }
};