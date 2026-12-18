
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

import MaterialsPage from './pages/materials/MaterialsPage';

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

function AppLayout({
  user,
  setUser,
  searchQuery,
  setSearchQuery,
  children,
}) {
  return (
    <div className="app-layout">
      <Sidebar user={user} setUser={setUser} />

      <div className="main-section">
        <Navbar
          user={user}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <main className="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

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
        {/* Authentication */}
        <Route
          path="/login"
          element={<Login setUser={setUser} />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Student Dashboard */}
        <Route
          path="/student"
          element={
            <ProtectedRoute user={user}>
              <AppLayout
                user={user}
                setUser={setUser}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              >
                <StudentDashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Student Subjects */}
        <Route
          path="/student/subjects"
          element={
            <ProtectedRoute user={user}>
              <AppLayout
                user={user}
                setUser={setUser}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              >
                <Subjects />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/subjects/:id"
          element={
            <ProtectedRoute user={user}>
              <AppLayout
                user={user}
                setUser={setUser}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              >
                <Subjects />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Semester-wise Materials */}
        <Route
          path="/student/semesters"
          element={
            <ProtectedRoute user={user}>
              <AppLayout
                user={user}
                setUser={setUser}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              >
                <SemesterMaterials />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Student Study Materials */}
        <Route
          path="/student/materials"
          element={
            <ProtectedRoute user={user}>
              <AppLayout
                user={user}
                setUser={setUser}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              >
                <StudyMaterials />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/materials/:id"
          element={
            <ProtectedRoute user={user}>
              <AppLayout
                user={user}
                setUser={setUser}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              >
                <MaterialDetails />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Shared Materials Page */}
        <Route
          path="/materials"
          element={
            <ProtectedRoute user={user}>
              <AppLayout
                user={user}
                setUser={setUser}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              >
                {user?.is_staff ? (
                  <MaterialsPage
                    externalSearchQuery={searchQuery}
                    onExternalSearchChange={setSearchQuery}
                  />
                ) : (
                  <StudyMaterials />
                )}
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute user={user}>
              <AppLayout
                user={user}
                setUser={setUser}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              >
                <PlaceholderPage title="Admin Dashboard" />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Student Engagement */}
        <Route
          path="/extras"
          element={
            <ProtectedRoute user={user}>
              <AppLayout
                user={user}
                setUser={setUser}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              >
                <PlaceholderPage title="Bookmarks & Requests" />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Default Navigation */}
        <Route
          path="*"
          element={
            <Navigate
              to={
                user
                  ? (user.is_staff ? '/admin' : '/student')
                  : '/login'
              }
              replace
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
