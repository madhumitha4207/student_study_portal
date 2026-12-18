import { NavLink, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Sidebar({ user, setUser }) {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.post('/accounts/api/logout/');
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            localStorage.removeItem('user');
            setUser(null);
            navigate('/login');
        }
    };

    return (
        <aside className="sidebar">
            <div>
                <div className="sidebar-logo">📚 Study Portal</div>

                <nav className="sidebar-links">
                    {user?.is_staff ? (
                        <>
                            <NavLink to="/admin" className="sidebar-link">
                                🏠 Dashboard
                            </NavLink>

                            <NavLink to="/admin/students" className="sidebar-link">
                                👩‍🎓 Students
                            </NavLink>

                            <NavLink to="/admin/departments" className="sidebar-link">
                                🏢 Departments
                            </NavLink>

                            <NavLink to="/admin/subjects" className="sidebar-link">
                                📖 Subjects
                            </NavLink>

                            <NavLink to="/materials" className="sidebar-link">
                                📚 Study Materials
                            </NavLink>
                        </>
                    ) : (
                        <>
                            <NavLink to="/student" className="sidebar-link">
                                🏠 Dashboard
                            </NavLink>

                            <NavLink to="/materials" className="sidebar-link">
                                📚 Study Materials
                            </NavLink>

                            <NavLink to="/extras" className="sidebar-link">
                                ⭐ Bookmarks & Requests
                            </NavLink>
                        </>
                    )}
                </nav>
            </div>

            <button
                onClick={handleLogout}
                className="btn-mint"
                style={{ width: '100%' }}
            >
                ↪ Log out
            </button>
        </aside>
    );
}

export default Sidebar;