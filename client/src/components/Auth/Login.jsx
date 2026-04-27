import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const [form, setForm]   = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login }         = useAuth();
  const navigate          = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.token, { name: data.name, role: data.role, voted_elections: data.voted_elections });
      navigate(data.role === 'admin' ? '/admin' : '/vote');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div style={{ maxWidth: '400px', width: '100%', margin: 'auto', padding: '40px', backgroundColor: '#1e293b', borderRadius: '12px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.2)', border: '1px solid #334155' }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h2 style={{ margin: 0, color: '#f8fafc', fontSize: '1.8em', fontWeight: 'bold' }}>Welcome Back</h2>
        <p style={{ color: '#94a3b8', margin: '10px 0 0' }}>Sign in to cast your secure vote</p>
      </div>

      {error && (
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', padding: '12px', borderRadius: '6px', marginBottom: '20px', fontSize: '0.9em', borderLeft: '4px solid #ef4444' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9em', color: '#cbd5e1', fontWeight: '500' }}>Email Address</label>
          <input 
            type="email" 
            placeholder="voter@example.com"
            onChange={e => setForm({ ...form, email: e.target.value })} 
            required 
            style={{ width: '100%', padding: '12px', borderRadius: '6px', backgroundColor: '#0f172a', border: '1px solid #475569', color: '#f8fafc', boxSizing: 'border-box', outline: 'none', transition: 'border-color 0.2s' }}
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9em', color: '#cbd5e1', fontWeight: '500' }}>Password</label>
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
          style={{ marginTop: '15px', width: '100%', padding: '14px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', fontSize: '1.05em', fontWeight: 'bold', cursor: 'pointer', transition: 'background-color 0.2s, transform 0.1s', boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)' }}
        >
          Sign In
        </button>
      </form>

      <div style={{ marginTop: '25px', textAlign: 'center', fontSize: '0.9em', color: '#94a3b8' }}>
        Don't have a voter profile yet? <br/>
        <Link to="/register" style={{ color: '#60a5fa', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block', marginTop: '8px' }}>Register here</Link>
      </div>
    </div>
  );
}