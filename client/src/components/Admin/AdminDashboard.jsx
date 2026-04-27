import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function AdminDashboard() {
  const { user } = useAuth();
  
  const [elections, setElections] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [selElection, setSelElection] = Object.keys(elections).length ? useState('') : useState('');
  
  const [elecForm, setElecForm] = useState({ title: '', start_time: '', end_time: '' });
  const [candForm, setCandForm] = useState({ name: '', party: '' });

  const fetchElections = async () => {
    try {
      const { data } = await api.get('/elections');
      setElections(data);
      if (data.length > 0) {
        setSelElection((prev) => prev || data[0].election_id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCandidates = async () => {
    if (!selElection) return;
    try {
      const { data } = await api.get(`/candidates/${selElection}`);
      setCandidates(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchElections(); }, []);
  useEffect(() => { fetchCandidates(); }, [selElection]);

  const addElection = async (e) => {
    e.preventDefault();
    try {
      await api.post('/elections', elecForm);
      setElecForm({ title: '', start_time: '', end_time: '' });
      fetchElections();
    } catch (err) { alert('Failed to create election'); }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/elections/${id}`, { status });
      fetchElections();
    } catch (err) { alert('Failed to update status'); }
  };

  const addCandidate = async (e) => {
    e.preventDefault();
    if (!selElection) return;
    try {
      await api.post('/candidates', { ...candForm, election_id: selElection });
      setCandForm({ name: '', party: '' });
      fetchCandidates();
    } catch (err) { alert('Failed to add candidate'); }
  };

  const removeCandidate = async (id) => {
    try {
      await api.delete(`/candidates/${id}`);
      fetchCandidates();
    } catch (err) { alert('Failed to delete candidate'); }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>Admin Dashboard</h2>
      </div>
      <p style={{ fontSize: '1.2em' }}>Welcome, {user?.name || 'Admin'}!</p>

      {/* Elections Section */}
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#2a2a2a', borderRadius: '8px', color: 'white' }}>
        <h3>Manage Elections</h3>
        <form onSubmit={addElection} style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <input placeholder="Title" value={elecForm.title} onChange={e=>setElecForm({...elecForm, title: e.target.value})} required style={{flex: 1, padding: '8px'}}/>
          <input type="datetime-local" value={elecForm.start_time} onChange={e=>setElecForm({...elecForm, start_time: e.target.value})} required style={{padding: '8px'}}/>
          <input type="datetime-local" value={elecForm.end_time} onChange={e=>setElecForm({...elecForm, end_time: e.target.value})} required style={{padding: '8px'}}/>
          <button type="submit" style={{ padding: '8px 16px' }}>Add Election</button>
        </form>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {elections.map(e => (
            <li key={e.election_id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #444', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold' }}>{e.title}</span>
              <select 
                value={e.status} 
                onChange={(evt) => updateStatus(e.election_id, evt.target.value)}
                style={{ padding: '5px', borderRadius: '3px' }}
              >
                <option value="upcoming">Upcoming</option>
                <option value="active">Active</option>
                <option value="closed">Closed</option>
              </select>
            </li>
          ))}
        </ul>
      </div>

      {/* Candidates Section */}
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#2a2a2a', borderRadius: '8px', color: 'white' }}>
        <h3>Manage Candidates</h3>
        {elections.length > 0 ? (
          <>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ marginRight: '10px' }}>Select Election:</label>
              <select value={selElection} onChange={e=>setSelElection(e.target.value)} style={{ padding: '8px', borderRadius: '4px' }}>
                {elections.map(e => <option key={e.election_id} value={e.election_id}>{e.title}</option>)}
              </select>
            </div>

            <form onSubmit={addCandidate} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
              <input placeholder="Candidate Name" value={candForm.name} onChange={e=>setCandForm({...candForm, name: e.target.value})} required style={{flex: 1, padding: '8px'}}/>
              <input placeholder="Party" value={candForm.party} onChange={e=>setCandForm({...candForm, party: e.target.value})} required style={{flex: 1, padding: '8px'}}/>
              <button type="submit" style={{ padding: '8px 16px' }}>Add Candidate</button>
            </form>

            <ul style={{ listStyle: 'none', padding: 0 }}>
              {Array.isArray(candidates) ? candidates.map(c => (
                <li key={c.candidate_id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #444', alignItems: 'center' }}>
                  <span>{c.name} <span style={{ color: '#aaa', fontSize: '0.9em' }}>— {c.party}</span></span>
                  <button onClick={() => removeCandidate(c.candidate_id)} style={{ backgroundColor: '#ff4d4f', color: 'white', border: 'none', borderRadius: '4px', padding: '5px 10px', cursor: 'pointer' }}>Delete</button>
                </li>
              )) : null}
              {(!candidates || candidates.length === 0) && <p style={{ color: '#888' }}>No candidates found for this election.</p>}
            </ul>
          </>
        ) : <p style={{ color: '#888' }}>Create an election first to add candidates.</p>}
      </div>

    </div>
  );
}
