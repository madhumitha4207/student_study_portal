
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../services/api';

function Subjects() {
  const { id } = useParams();

  const [subjects, setSubjects] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSubjects = async () => {
      try {
        setLoading(true);
        setError('');

        // Fetch subjects
        const subjectRes = await api.get('/api/student/subjects/');
        const subjectData = subjectRes.data;

        const subjectList = Array.isArray(subjectData)
          ? subjectData
          : subjectData.results || subjectData.subjects || [];

        setSubjects(subjectList);

        // Fetch materials when a subject is selected
        if (id) {
          const materialRes = await api.get('/api/student/materials/');
          const materialData = materialRes.data;

          const allMaterials = Array.isArray(materialData)
            ? materialData
            : materialData.materials || materialData.results || [];

          // Filter materials belonging to the selected subject
          const filteredMaterials = allMaterials.filter(
            (material) =>
              String(material.subject) === String(id)
          );

          setMaterials(filteredMaterials);
        } else {
          setMaterials([]);
        }
      } catch (err) {
        console.error('Error loading subjects:', err);
        setError('Unable to load subjects. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadSubjects();
  }, [id]);

  if (loading) {
    return (
      <div className="student-page student-loading">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="student-page">
        <div className="student-error">{error}</div>
        <Link to="/student/subjects" className="back-link">
          Back to Subjects
        </Link>
      </div>
    );
  }

  // Individual subject page
  if (id) {
    const selectedSubject = subjects.find(
      (subject) => String(subject.id) === String(id)
    );

    return (
      <div className="student-page">
        <Link to="/student/subjects" className="back-link">
          ← Back to Subjects
        </Link>

        <div className="page-heading">
          <span className="student-eyebrow">SUBJECT DETAILS</span>

          <h1>
            {selectedSubject?.name || 'Subject'}
          </h1>

          <p>
            {selectedSubject?.code || ''}
            {selectedSubject?.semester
              ? ` · Semester ${selectedSubject.semester}`
              : ''}
          </p>
        </div>

        <div className="section-heading">
          <div>
            <h2>Subject Materials</h2>
            <p>Resources available for this subject.</p>
          </div>
        </div>

        {materials.length === 0 ? (
          <div className="student-empty">
            <h3>No materials available</h3>
            <p>
              No study materials have been added for this subject yet.
            </p>
          </div>
        ) : (
          <>
            <div className="section-heading">
              <p>{materials.length} materials available</p>
            </div>

            <div className="material-grid">
              {materials.map((material) => (
                <article
                  className="material-card"
                  key={material.id}
                >
                  <span className="material-label">
                    PDF RESOURCE
                  </span>

                  <h3>{material.title}</h3>

                  <p>
                    {material.description ||
                      'No description available.'}
                  </p>

                  <div className="material-meta">
                    <span>
                      {material.uploaded_at
                        ? new Date(
                            material.uploaded_at
                          ).toLocaleDateString()
                        : 'Date unavailable'}
                    </span>
                  </div>

                  <Link
                    to={`/student/materials/${material.id}`}
                    className="student-btn"
                  >
                    View Details
                  </Link>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  // All subjects page
  return (
    <div className="student-page">
      <div className="page-heading">
        <span className="student-eyebrow">
          ACADEMIC RESOURCES
        </span>

        <h1>Available Subjects</h1>

        <p>
          Choose a subject to explore its study materials.
        </p>
      </div>

      {subjects.length === 0 ? (
        <div className="student-empty">
          No subjects available.
        </div>
      ) : (
        <div className="subject-grid">
          {subjects.map((subject) => (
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
    </div>
  );
}

export default Subjects;
