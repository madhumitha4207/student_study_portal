
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

function StudentDashboard() {
  const [dashboard, setDashboard] = useState({});
  const [subjects, setSubjects] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [subjectCount, setSubjectCount] = useState(0);
  const [semesterCount, setSemesterCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError('');

        const [dashboardRes, subjectsRes, semestersRes] =
          await Promise.all([
            api.get('/api/student/dashboard/'),
            api.get('/api/student/subjects/'),
            api.get('/api/student/semesters/'),
          ]);

        // Dashboard statistics
        const dashboardData = dashboardRes.data.dashboard || {};
        setDashboard(dashboardData);

        // Subjects
        const subjectData = subjectsRes.data;
        const subjectList = Array.isArray(subjectData)
          ? subjectData
          : subjectData.subjects || subjectData.results || [];

        setSubjects(subjectList);
        setSubjectCount(
          subjectData.total_subjects ?? subjectList.length
        );

        // Semesters
        const semesterData = semestersRes.data;
        const semesterList = Array.isArray(semesterData)
          ? semesterData
          : semesterData.semesters || semesterData.results || [];

        setSemesters(semesterList);
        setSemesterCount(
          semesterData.total_semesters ?? semesterList.length
        );

      } catch (err) {
        console.error('Dashboard loading error:', err);
        console.error('API response:', err.response?.data);
        setError('Unable to load dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  return (
    <div className="student-page">
      <section className="student-hero">
        <div className="hero-content">
          <span className="student-eyebrow">
            STUDENT LEARNING PORTAL
          </span>

          <h1>Welcome back, {user.username || 'Student'}!</h1>

          <p>
            Access your subjects, explore semester-wise study materials
            and make your learning journey easier.
          </p>

          <Link to="/student/materials" className="student-btn">
            Explore Materials
          </Link>
        </div>

        <div className="hero-decoration">
          <div className="hero-circle">SP</div>
          <span className="hero-small-circle">✦</span>
        </div>
      </section>

      {error && <div className="student-error">{error}</div>}

      {loading ? (
        <div className="student-loading">
          Loading your dashboard...
        </div>
      ) : (
        <>
          <section className="student-section">
            <div className="section-heading">
              <div>
                <h2>Learning Overview</h2>
                <p>Your academic resources at a glance.</p>
              </div>
            </div>

            <div className="overview-grid">
              <div className="overview-card mint-card">
                <div className="overview-icon">M</div>
                <p>Available Materials</p>
                <h2>{dashboard.total_materials ?? 0}</h2>
              </div>

              <div className="overview-card lavender-card">
                <div className="overview-icon">S</div>
                <p>Available Subjects</p>
                <h2>{subjectCount}</h2>
              </div>

              <div className="overview-card white-card">
                <div className="overview-icon">T</div>
                <p>Available Semesters</p>
                <h2>{semesterCount}</h2>
              </div>
            </div>
          </section>

          <section className="student-section">
            <div className="section-heading">
              <div>
                <h2>Explore Your Learning Resources</h2>
                <p>Choose where you want to start.</p>
              </div>
            </div>

            <div className="quick-access-grid">
              <Link to="/student/subjects" className="quick-access-card">
                <span className="quick-icon">01</span>
                <h3>View Subjects</h3>
                <p>Explore all available subjects.</p>
                <span className="quick-arrow">Explore →</span>
              </Link>

              <Link to="/student/semesters" className="quick-access-card">
                <span className="quick-icon">02</span>
                <h3>Semester Materials</h3>
                <p>Find materials semester by semester.</p>
                <span className="quick-arrow">Explore →</span>
              </Link>

              <Link to="/student/materials" className="quick-access-card">
                <span className="quick-icon">03</span>
                <h3>Study Materials</h3>
                <p>Search, view and download resources.</p>
                <span className="quick-arrow">Explore →</span>
              </Link>
            </div>
          </section>

          <section className="student-section">
            <div className="section-heading">
              <div>
                <h2>Available Subjects</h2>
                <p>Recently available academic subjects.</p>
              </div>

              <Link to="/student/subjects" className="view-all-link">
                View all →
              </Link>
            </div>

            {subjects.length === 0 ? (
              <div className="student-empty">
                No subjects are currently available.
              </div>
            ) : (
              <div className="subject-grid">
                {subjects.slice(0, 4).map((subject) => (
                  <Link
                    to={`/student/subjects/${subject.id}`}
                    className="subject-card"
                    key={subject.id}
                  >
                    <span className="subject-code">
                      {subject.code || `SUB-${subject.id}`}
                    </span>

                    <h3>{subject.name}</h3>

                    <p>
                      Semester {subject.semester || '—'}
                    </p>

                    <span className="quick-arrow">
                      View materials →
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default StudentDashboard;
