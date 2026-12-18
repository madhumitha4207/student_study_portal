
import { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import Sidebar from './components/sidebar';
import Navbar from './components/navbar';
import ProtectedRoute from './components/protectedroute';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import StudentDashboard from './pages/student/StudentDashboard';
import Subjects from './pages/student/Subjects';
import SemesterMaterials from './pages/student/SemesterMaterials';
import StudyMaterials from './pages/student/StudyMaterials';
import MaterialDetails from './pages/student/MaterialDetails';

import './styles/themes.css';
import './styles/student.css';

const PlaceholderPage = ({ title }) => (
  <div className="card">
    <h2>{title}</h2>
    <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
      This module is being developed by the responsible team member.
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
    try {
      const saved = localStorage.getItem('user');
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Unable to restore user:', error);
      localStorage.removeItem('user');
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* Authentication - Person 1 */}
        <Route
          path="/login"
          element={<Login setUser={setUser} />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Person 4 - Student Dashboard */}
        <Route
  path="/student"
  element={
    <ProtectedRoute user={user}>
      <AppLayout user={user} setUser={setUser}>
        <StudentDashboard />
      </AppLayout>
    </ProtectedRoute>
  }
/>

        <Route
  path="/student/subjects"
  element={
    <ProtectedRoute user={user}>
      <AppLayout user={user} setUser={setUser}>
        <Subjects />
      </AppLayout>
    </ProtectedRoute>
  }
/>
        <Route
          path="/student/subjects/:id"
          element={
            <ProtectedRoute user={user}>
              <AppLayout user={user} setUser={setUser}>
                <Subjects />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/semesters"
          element={
            <ProtectedRoute user={user}>
              <AppLayout user={user} setUser={setUser}>
                <SemesterMaterials />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/materials"
          element={
            <ProtectedRoute user={user}>
              <AppLayout user={user} setUser={setUser}>
                <StudyMaterials />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/materials/:id"
          element={
            <ProtectedRoute user={user}>
              <AppLayout user={user} setUser={setUser}>
                <MaterialDetails />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Shared materials link - Admin uses Person 3's module */}
        <Route
          path="/materials"
          element={
            <ProtectedRoute user={user}>
              <AppLayout user={user} setUser={setUser}>
                {user?.is_staff
                  ? <PlaceholderPage title="Materials Management" />
                  : <StudyMaterials />}
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Person 2 - Admin */}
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

        {/* Person 5 - Extras */}
        <Route
          path="/extras"
          element={
            <ProtectedRoute user={user}>
              <AppLayout user={user} setUser={setUser}>
                <PlaceholderPage title="Student Engagement" />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <Navigate
              to={user ? (user.is_staff ? '/admin' : '/student') : '/login'}
              replace
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
