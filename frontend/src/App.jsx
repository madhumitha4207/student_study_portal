import { useState, useEffect } from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import Sidebar from './components/sidebar';
import Navbar from './components/navbar';
import ProtectedRoute from './components/protectedroute';
import StudentManagement from './pages/admin/StudentManagement';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import MaterialsPage from './pages/materials/MaterialsPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import DepartmentManagement from './pages/admin/DepartmentManagement';
import SubjectManagement from './pages/admin/SubjectManagement';

import './styles/themes.css';


const PlaceholderPage = ({ title }) => (
    <div className="card">
        <h2>{title}</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>
            This module is ready for your team member to build.
        </p>
    </div>
);


function AppLayout({
    user,
    setUser,
    searchQuery,
    setSearchQuery,
    children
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
        const saved = localStorage.getItem('user');

        if (saved) {
            setUser(JSON.parse(saved));
        }
    }, []);

    return (
        <Router>

            <Routes>

                <Route
                    path="/login"
                    element={<Login setUser={setUser} />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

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
                                {user?.is_staff ? (
                                    <AdminDashboard />
                                ) : (
                                    <PlaceholderPage title="Student Dashboard" />
                                )}
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute user={user} adminOnly={true}>
                            <AppLayout
                                user={user}
                                setUser={setUser}
                                searchQuery={searchQuery}
                                setSearchQuery={setSearchQuery}
                            >
                                <AdminDashboard />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/materials"
                    element={
                        <AppLayout
                            user={user}
                            setUser={setUser}
                            searchQuery={searchQuery}
                            setSearchQuery={setSearchQuery}
                        >
                            <MaterialsPage
                                externalSearchQuery={searchQuery}
                                onExternalSearchChange={setSearchQuery}
                            />
                        </AppLayout>
                    }
                />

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

                <Route
                    path="*"
                    element={
                        <Navigate
                            to={user ? '/student' : '/login'}
                            replace
                        />
                    }
                />
                <Route
                    path="/admin/students"
                    element={
                        <ProtectedRoute user={user} adminOnly={true}>
                            <AppLayout
                                user={user}
                                setUser={setUser}
                                searchQuery={searchQuery}
                                setSearchQuery={setSearchQuery}
                            >
                                <StudentManagement />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/departments"
                    element={
                        <ProtectedRoute user={user}>
                            <AppLayout
                                user={user}
                                setUser={setUser}
                                searchQuery={searchQuery}
                                setSearchQuery={setSearchQuery}
                            >
                                {user?.is_staff ? (
                                    <DepartmentManagement />
                                ) : (
                                    <Navigate to="/student" replace />
                                )}
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/subjects"
                    element={
                        <ProtectedRoute user={user} adminOnly={true}>
                            <AppLayout
                                user={user}
                                setUser={setUser}
                                searchQuery={searchQuery}
                                setSearchQuery={setSearchQuery}
                            >
                                <SubjectManagement />
                            </AppLayout>
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </Router>
    );
}

export default App;