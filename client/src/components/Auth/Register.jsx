import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';

export default function Register() {
  const [form, setForm]   = useState({ voter_id: '', name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate          = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      // Registration successful, navigate to login
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div style={{ maxWidth: '450px', width: '100%', margin: 'auto', padding: '40px', backgroundColor: '#1e293b', borderRadius: '12px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.2)', border: '1px solid #334155' }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2 style={{ margin: 0, color: '#f8fafc', fontSize: '1.8em', fontWeight: 'bold' }}>Voter Registration</h2>
        <p style={{ color: '#94a3b8', margin: '10px 0 0' }}>Create your secure voting profile</p>
      </div>

      {error && (
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', padding: '12px', borderRadius: '6px', marginBottom: '20px', fontSize: '0.9em', borderLeft: '4px solid #ef4444' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9em', color: '#cbd5e1', fontWeight: '500' }}>National Voter ID Number</label>
          <input 
            type="text" 
            placeholder="VOTER-XXXX-1234"
            onChange={e => setForm({ ...form, voter_id: e.target.value })} 
            required 
            style={{ width: '100%', padding: '12px', borderRadius: '6px', backgroundColor: '#0f172a', border: '1px solid #475569', color: '#f8fafc', boxSizing: 'border-box', outline: 'none', transition: 'border-color 0.2s' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9em', color: '#cbd5e1', fontWeight: '500' }}>Full Legal Name</label>
          <input 
            type="text" 
            placeholder="John Doe"
            onChange={e => setForm({ ...form, name: e.target.value })} 
            required 
            style={{ width: '100%', padding: '12px', borderRadius: '6px', backgroundColor: '#0f172a', border: '1px solid #475569', color: '#f8fafc', boxSizing: 'border-box', outline: 'none', transition: 'border-color 0.2s' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9em', color: '#cbd5e1', fontWeight: '500' }}>Email Address</label>
          <input 
            type="email" 
            placeholder="john@example.com"
            onChange={e => setForm({ ...form, email: e.target.value })} 
            required 
            style={{ width: '100%', padding: '12px', borderRadius: '6px', backgroundColor: '#0f172a', border: '1px solid #475569', color: '#f8fafc', boxSizing: 'border-box', outline: 'none', transition: 'border-color 0.2s' }}
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9em', color: '#cbd5e1', fontWeight: '500' }}>Create Password</label>
          <input 
            type="password" 
            placeholder="••••••••"
            onChange={e => setForm({ ...form, password: e.target.value })} 
            required 
            style={{ width: '100%', padding: '12px', borderRadius: '6px', backgroundColor: '#0f172a', border: '1px solid #475569', color: '#f8fafc', boxSizing: 'border-box', outline: 'none', transition: 'border-color 0.2s' }}
          />
        </div>

        <button 
          type="submit" 
          style={{ marginTop: '15px', width: '100%', padding: '14px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '6px', fontSize: '1.05em', fontWeight: 'bold', cursor: 'pointer', transition: 'background-color 0.2s, transform 0.1s', boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.3)' }}
        >
          Create Profile
        </button>
      </form>

      <div style={{ marginTop: '25px', textAlign: 'center', fontSize: '0.9em', color: '#94a3b8' }}>
        Already registered? <br/>
        <Link to="/login" style={{ color: '#34d399', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block', marginTop: '8px' }}>Sign In here</Link>
      </div>
    </div>
  );
}
