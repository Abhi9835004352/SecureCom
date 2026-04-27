import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#111827', color: '#9ca3af', padding: '40px 20px', borderTop: '1px solid #374151', marginTop: 'auto' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '30px' }}>
        
        <div style={{ flex: '1 1 300px' }}>
          <h3 style={{ color: '#f3f4f6', fontSize: '1.2rem', marginBottom: '15px' }}>About SecureVote Pro</h3>
          <p style={{ lineHeight: '1.7', fontSize: '0.95rem' }}>
            SecureVote Pro is an enterprise-grade digital voting platform ensuring 100% transparency, accuracy, and immutability in elections. 
            We provide cryptographically secure election management for organizations of all sizes.
          </p>
        </div>

        <div style={{ flex: '1 1 200px' }}>
          <h3 style={{ color: '#f3f4f6', fontSize: '1.2rem', marginBottom: '15px' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><Link to="/vote" style={{ color: '#9ca3af', textDecoration: 'none' }}>Voter Dashboard</Link></li>
            <li><Link to="/results" style={{ color: '#9ca3af', textDecoration: 'none' }}>Live Election Results</Link></li>
            <li><Link to="/login" style={{ color: '#9ca3af', textDecoration: 'none' }}>Sign In</Link></li>
            <li><Link to="/register" style={{ color: '#9ca3af', textDecoration: 'none' }}>Register as Voter</Link></li>
          </ul>
        </div>

        <div style={{ flex: '1 1 200px' }}>
          <h3 style={{ color: '#f3f4f6', fontSize: '1.2rem', marginBottom: '15px' }}>Contact & Support</h3>
          <p style={{ margin: '5px 0' }}>support@securevote.com</p>
          <p style={{ margin: '5px 0' }}>1-800-SECURE-VOTE</p>
          <p style={{ margin: '15px 0 5px', fontSize: '0.85em' }}>Headquarters: Cyber Security Hub, Tech Valley.</p>
        </div>
      </div>
      
      <div style={{ maxWidth: '1000px', margin: '30px auto 0', paddingTop: '20px', borderTop: '1px solid #374151', textAlign: 'center', fontSize: '0.85rem' }}>
        &copy; {new Date().getFullYear()} SecureVote Pro. All rights reserved. V 2.1.0 Beta.
      </div>
    </footer>
  );
}
