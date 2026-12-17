import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/sidebar';
import Navbar from './components/navbar';
import ProtectedRoute from './components/protectedroute';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import './styles/themes.css';

// Simple placeholders for other team members
const PlaceholderPage = ({ title }) => (
  <div className="card">
    <h2>{title}</h2>
    <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
      This module is ready for your team member to build.
    </p>
  </div>
);

function AppLayout({ user, setUser, children }) {
  return (
    <div className="app-layout">
      <Sidebar user={user} setUser={setUser} />
      <div className="main-section">
        <Navbar user={user} />
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/student"
          element={
            <ProtectedRoute user={user}>
              <AppLayout user={user} setUser={setUser}>
                <PlaceholderPage title="Student Dashboard" />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute user={user}>
              <AppLayout user={user} setUser={setUser}>
                <PlaceholderPage title="Admin Dashboard" />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/materials"
          element={
            <ProtectedRoute user={user}>
              <AppLayout user={user} setUser={setUser}>
                <PlaceholderPage title="Study Materials" />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/extras"
          element={
            <ProtectedRoute user={user}>
              <AppLayout user={user} setUser={setUser}>
                <PlaceholderPage title="Bookmarks & Requests" />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to={user ? '/student' : '/login'} replace />} />
      </Routes>
    </Router>
  );
}

export default App;