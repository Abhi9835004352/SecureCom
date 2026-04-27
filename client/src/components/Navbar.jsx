import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ backgroundColor: '#1a1a2e', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white', boxShadow: '0 4px 6px rgba(0,0,0,0.3)', position: 'sticky', top: 0, zIndex: 1000 }}>
      <h1 style={{ margin: 0, fontSize: '1.5em', fontWeight: 'bold' }}>
        <Link to={user ? (user.role === 'admin' ? '/admin' : '/vote') : '/login'} style={{ color: '#e94560', textDecoration: 'none' }}>
          🗳️ SecureVote Pro
        </Link>
      </h1>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center', fontWeight: '500' }}>
        {user ? (
          <>
            {user.role === 'admin' ? (
              <Link to="/admin" style={{ color: 'white', textDecoration: 'none' }}>Admin Console</Link>
            ) : (
              <Link to="/vote" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
            )}
            <Link to="/results" style={{ color: 'white', textDecoration: 'none' }}>Live Results</Link>
            
            <div style={{ paddingLeft: '15px', borderLeft: '1px solid #444', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ color: '#aaa', fontSize: '0.9em' }}>{user.name} ({user.role})</span>
              <button 
                onClick={handleLogout} 
                style={{ backgroundColor: '#ff4d4f', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/results" style={{ color: 'white', textDecoration: 'none' }}>Live Results</Link>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" style={{ backgroundColor: '#4CAF50', color: 'white', textDecoration: 'none', padding: '8px 16px', borderRadius: '4px', fontWeight: 'bold' }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
