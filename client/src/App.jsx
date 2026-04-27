import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar             from './components/Navbar';
import Footer             from './components/Footer';
import Login            from './components/Auth/Login';
import Register         from './components/Auth/Register';
import CandidateList    from './components/Voter/CandidateList';
import Results          from './components/Voter/Results';
import AdminDashboard   from './components/Admin/AdminDashboard';

const PrivateRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#0b1120', color: '#f8fafc' }}>
          <Navbar />
          <main style={{ flex: '1', padding: '40px 20px', display: 'flex', flexDirection: 'column' }}>
            <Routes>
              <Route path="/login"    element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/vote"     element={<PrivateRoute><CandidateList /></PrivateRoute>} />
              <Route path="/results"  element={<Results />} />
              <Route path="/admin"    element={<PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>} />
              <Route path="*"         element={<Navigate to="/login" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}