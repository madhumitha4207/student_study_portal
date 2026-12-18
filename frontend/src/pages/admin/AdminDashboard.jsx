import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
Users,
Building2,
BookOpen,
GraduationCap,
Clock,
ArrowRight,
UserPlus
} from 'lucide-react';

import api from '../../services/api';
import './AdminDashboard.css';

function AdminDashboard() {
const [stats, setStats] = useState({
students: 0,
departments: 0,
subjects: 0
});

const [activities, setActivities] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

useEffect(() => {
    const fetchDashboardData = async () => {
        const config = {
            headers: {
                Authorization: `Token ${localStorage.getItem('token')}`
            }
        };

        try {
            const [studentRes, departmentRes, subjectRes] =
                await Promise.all([
                    api.get('/api/admin/students/', config),
                    api.get('/api/admin/departments/', config),
                    api.get('/api/admin/subjects/', config)
                ]);

            const students =
                studentRes.data.results || studentRes.data;

            const departments =
                departmentRes.data.results || departmentRes.data;

            const subjects =
                subjectRes.data.results || subjectRes.data;

            setStats({
                students: students.length,
                departments: departments.length,
                subjects: subjects.length
            });

            const recentStudents = students.map(item => ({
                id: `student-${item.id}`,
                name: `${item.first_name || ''} ${item.last_name || item.username}`.trim(),
                type: 'Student',
                date: item.date_joined
            }));

            const recentDepartments = departments.map(item => ({
                id: `department-${item.id}`,
                name: item.name,
                type: 'Department',
                date: item.created_at
            }));

            const recentSubjects = subjects.map(item => ({
                id: `subject-${item.id}`,
                name: item.name,
                type: 'Subject',
                date: item.created_at
            }));

            const allActivities = [
                ...recentStudents,
                ...recentDepartments,
                ...recentSubjects
            ];

            allActivities.sort(
                (a, b) =>
                    new Date(b.date || 0) - new Date(a.date || 0)
            );

            setActivities(allActivities.slice(0, 5));
            setError('');

        } catch (err) {
            console.error('Dashboard loading error:', err);
            setError('Unable to load dashboard information.');
        } finally {
            setLoading(false);
        }
    };

    fetchDashboardData();
}, []);

const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    return new Date(date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
};

const activityIcon = (type) => {
    if (type === 'Student') return <GraduationCap size={20} />;
    if (type === 'Department') return <Building2 size={20} />;

    return <BookOpen size={20} />;
};

return (
    <div className="admin-dashboard">

        {/* Welcome Section */}

        <div className="welcome-section">
            <div>
                <h1>Welcome, Admin!</h1>
                <p>Manage your Student Study Portal from here.</p>
            </div>

            <div className="welcome-icon">
                <GraduationCap size={55} />
            </div>
        </div>

        {/* Error Message */}

        {error && (
            <p className="dashboard-error">{error}</p>
        )}

        {/* Statistics Cards */}

        <div className="dashboard-stats">

            <div className="admin-card student-stat">
                <div className="stat-icon">
                    <Users size={27} />
                </div>

                <div>
                    <h3>Total Students</h3>
                    <h1>{loading ? '...' : stats.students}</h1>
                    <p>Registered students</p>
                </div>
            </div>

            <div className="admin-card department-stat">
                <div className="stat-icon">
                    <Building2 size={27} />
                </div>

                <div>
                    <h3>Total Departments</h3>
                    <h1>{loading ? '...' : stats.departments}</h1>
                    <p>Available departments</p>
                </div>
            </div>

            <div className="admin-card subject-stat">
                <div className="stat-icon">
                    <BookOpen size={27} />
                </div>

                <div>
                    <h3>Total Subjects</h3>
                    <h1>{loading ? '...' : stats.subjects}</h1>
                    <p>Available subjects</p>
                </div>
            </div>

        </div>

        {/* Management Sections */}

        <h2 className="section-title">
            Management Sections
        </h2>

        <div className="management-grid">

            <div className="management-card">
                <div className="management-icon">
                    <Users size={30} />
                </div>

                <h3>Student Management</h3>

                <p>
                    Add, view, update and delete student details.
                </p>

                <Link to="/admin/students">
                    <button>
                        Manage Students
                        <ArrowRight size={16} />
                    </button>
                </Link>
            </div>

            <div className="management-card">
                <div className="management-icon">
                    <Building2 size={30} />
                </div>

                <h3>Department Management</h3>

                <p>
                    Manage departments and their information.
                </p>

                <Link to="/admin/departments">
                    <button>
                        Manage Departments
                        <ArrowRight size={16} />
                    </button>
                </Link>
            </div>

            <div className="management-card">
                <div className="management-icon">
                    <BookOpen size={30} />
                </div>

                <h3>Subject Management</h3>

                <p>
                    Manage subjects, codes and semesters.
                </p>

                <Link to="/admin/subjects">
                    <button>
                        Manage Subjects
                        <ArrowRight size={16} />
                    </button>
                </Link>
            </div>

        </div>

        {/* Recent Activity */}

        <div className="activity-heading">
            <h2 className="section-title">
                Recent Activity
            </h2>

            <Clock size={21} />
        </div>

        <div className="recent-activity">

            {loading ? (
                <p>Loading recent activities...</p>
            ) : activities.length === 0 ? (
                <p>No recent activities found.</p>
            ) : (
                activities.map(activity => (
                    <div
                        className="activity-item"
                        key={activity.id}
                    >
                        <div className={`activity-icon ${activity.type.toLowerCase()}-activity`}>
                            {activityIcon(activity.type)}
                        </div>

                        <div className="activity-details">
                            <h4>{activity.name}</h4>
                            <p>{activity.type} added</p>
                        </div>

                        <span className="activity-date">
                            {formatDate(activity.date)}
                        </span>
                    </div>
                ))
            )}

        </div>

    </div>
);

}

export default AdminDashboard;