import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Results() {
  const [elections, setElections] = useState([]);
  const [selElection, setSelElection] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    api.get('/elections')
      .then(r => {
        setElections(r.data);
        if (r.data.length > 0) setSelElection(r.data[0].election_id);
      })
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (!selElection) return;
    api.get(`/votes/results/${selElection}`)
      .then(r => setResults(r.data))
      .catch(err => console.error(err));
  }, [selElection]);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>Election Results</h2>
      </div>

      {elections.length > 0 ? (
        <div style={{ marginBottom: '20px' }}>
          <label style={{ marginRight: '10px' }}>Select Election:</label>
          <select value={selElection} onChange={e=>setSelElection(e.target.value)} style={{ padding: '8px', borderRadius: '4px' }}>
            {elections.map(e => <option key={e.election_id} value={e.election_id}>{e.title} ({e.status})</option>)}
          </select>
        </div>
      ) : (
        <p>No elections found.</p>
      )}

      {selElection && (
        <div style={{ overflowX: 'auto', marginTop: '20px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', backgroundColor: '#f9f9f9', borderRadius: '5px', overflow: 'hidden', color: 'black' }}>
            <thead style={{ backgroundColor: '#eaeaea' }}>
              <tr>
                <th style={{ padding: '12px' }}>Candidate</th>
                <th style={{ padding: '12px' }}>Party</th>
                <th style={{ padding: '12px' }}>Votes</th>
              </tr>
            </thead>
            <tbody>
              {results.length > 0 ? results.map((r, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '12px' }}>{r.name}</td>
                  <td style={{ padding: '12px' }}>{r.party}</td>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{r.vote_count}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="3" style={{ padding: '12px', textAlign: 'center' }}>No results available yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}