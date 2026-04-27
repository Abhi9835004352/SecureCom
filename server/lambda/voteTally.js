const mysql = require('mysql2/promise');

exports.handler = async (event) => {
  const { election_id } = event;
  const conn = await mysql.createConnection({
    host:     process.env.DB_HOST,
    user:     process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  const [rows] = await conn.execute(
    `SELECT c.name, c.party, COUNT(v.vote_id) AS vote_count
     FROM candidates c
     LEFT JOIN votes v ON c.candidate_id = v.candidate_id
       AND v.election_id = ?
     WHERE c.election_id = ?
     GROUP BY c.candidate_id
     ORDER BY vote_count DESC`,
    [election_id, election_id]
  );

  await conn.end();
  return { statusCode: 200, body: JSON.stringify(rows) };
};