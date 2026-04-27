import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function CandidateList() {
  const { user, login }             = useAuth();
  const [elections, setElections]   = useState([]);
  const [selElection, setSelElection] = useState('');
  const [candidates, setCandidates] = useState([]);
  const hasVotedInSelection         = user?.voted_elections?.includes(Number(selElection)) || false;
  const [msg, setMsg]               = useState('');

  useEffect(() => {
    // Fetch all active elections
    api.get('/elections')
      .then(r => {
        const activeElections = r.data.filter(e => e.status === 'active');
        setElections(activeElections);
        if (activeElections.length > 0) setSelElection(activeElections[0].election_id);
      })
      .catch(err => setMsg('Failed to load elections'));
  }, []);

  useEffect(() => {
    if (!selElection) return;
    api.get(`/candidates/${selElection}`)
      .then(r => {
        if (Array.isArray(r.data)) setCandidates(r.data);
      })
      .catch(err => setMsg('Failed to load candidates'));
  }, [selElection]);

  const castVote = async (candidate_id) => {
    if (hasVotedInSelection) return;
    try {
      const { data } = await api.post('/votes/cast',
        { candidate_id, election_id: selElection }
      );
      setMsg(data.message);
      
      const updatedVotedElections = [...(user?.voted_elections || []), Number(selElection)];
      login(localStorage.getItem('token'), { ...user, voted_elections: updatedVotedElections });
    } catch (err) {
      setMsg(err.response?.data?.error || 'Vote failed');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>Active Elections</h2>
      </div>

      {elections.length > 0 ? (
        <div style={{ marginBottom: '20px' }}>
          <label style={{ marginRight: '10px' }}>Select Election:</label>
          <select value={selElection} onChange={e=>setSelElection(e.target.value)} style={{ padding: '8px', borderRadius: '4px' }}>
            {elections.map(e => <option key={e.election_id} value={e.election_id}>{e.title}</option>)}
          </select>
        </div>
      ) : (
        <p>No active elections available currently.</p>
      )}

      {msg && <p style={{ color: '#007bff' }}>{msg}</p>}

      {selElection && (
        <div style={{ marginTop: '20px' }}>
          <h3>Candidates</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {Array.isArray(candidates) && candidates.length > 0 ? candidates.map(c => (
              <li key={c.candidate_id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #ddd', alignItems: 'center', backgroundColor: '#f9f9f9', borderRadius: '5px', marginBottom: '10px', color: 'black' }}>
                <span style={{ fontSize: '1.1em' }}><strong>{c.name}</strong> <span style={{ color: '#666', fontSize: '0.9em' }}>— {c.party}</span></span>
                <button 
                  onClick={() => castVote(c.candidate_id)} 
                  disabled={hasVotedInSelection}
                  style={{ backgroundColor: hasVotedInSelection ? '#ccc' : '#4CAF50', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: hasVotedInSelection ? 'not-allowed' : 'pointer' }}
                >
                  {hasVotedInSelection ? 'Voted' : 'Vote'}
                </button>
              </li>
            )) : <p>No candidates available for this election yet.</p>}
          </ul>
        </div>
      )}
    </div>
  );
}