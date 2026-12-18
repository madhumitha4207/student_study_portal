
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

function SemesterMaterials() {
  const [subjects, setSubjects] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError('');

        const [subjectRes, materialRes, semesterRes] =
          await Promise.all([
            api.get('/api/student/subjects/'),
            api.get('/api/student/materials/'),
            api.get('/api/student/semesters/'),
          ]);

        const subjectData = subjectRes.data;
        const materialData = materialRes.data;
        const semesterData = semesterRes.data;

        setSubjects(
          Array.isArray(subjectData)
            ? subjectData
            : subjectData.subjects || subjectData.results || []
        );

        setMaterials(
          Array.isArray(materialData)
            ? materialData
            : materialData.materials || materialData.results || []
        );

        setSemesters(
          Array.isArray(semesterData)
            ? semesterData
            : semesterData.semesters || []
        );

      } catch (err) {
        console.error('Error loading semester materials:', err);
        setError('Unable to load semester materials.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const getSubject = (subjectId) => {
    return subjects.find(
      (subject) => String(subject.id) === String(subjectId)
    );
  };

  const filteredMaterials = materials.filter((material) => {
    const subject = getSubject(material.subject);

    return (
      selectedSemester === 'all' ||
      String(subject?.semester) === String(selectedSemester)
    );
  });

  if (loading) {
    return (
      <div className="student-page student-loading">
        Loading semester materials...
      </div>
    );
  }

  if (error) {
    return (
      <div className="student-page student-error">
        {error}
      </div>
    );
  }

  return (
    <div className="student-page">
      <div className="page-heading">
        <span className="student-eyebrow">
          ORGANIZED LEARNING
        </span>

        <h1>Semester-wise Materials</h1>

        <p>
          Browse learning resources based on your semester.
        </p>
      </div>

      <div className="semester-filter">
        <label htmlFor="semester">Select Semester</label>

        <select
          id="semester"
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
        >
          <option value="all">All Semesters</option>

          {semesters.map((semester) => (
            <option key={semester} value={String(semester)}>
              Semester {semester}
            </option>
          ))}
        </select>
      </div>

      {semesters.length > 0 && selectedSemester === 'all' ? (
        semesters.map((semester) => {
          const semesterMaterials = materials.filter((material) => {
            const subject = getSubject(material.subject);

            return (
              String(subject?.semester) === String(semester)
            );
          });

          return (
            <section className="semester-section" key={semester}>
              <div className="section-heading">
                <div>
                  <h2>Semester {semester}</h2>
                  <p>
                    {semesterMaterials.length} available materials
                  </p>
                </div>
              </div>

              {semesterMaterials.length === 0 ? (
                <div className="student-empty">
                  No materials available for this semester.
                </div>
              ) : (
                <div className="material-grid">
                  {semesterMaterials.map((material) => (
                    <MaterialCard
                      key={material.id}
                      material={material}
                      subjects={subjects}
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })
      ) : filteredMaterials.length > 0 ? (
        <div className="material-grid">
          {filteredMaterials.map((material) => (
            <MaterialCard
              key={material.id}
              material={material}
              subjects={subjects}
            />
          ))}
        </div>
      ) : (
        <div className="student-empty">
          No materials available for this semester.
        </div>
      )}
    </div>
  );
}

function MaterialCard({ material, subjects }) {
  const subject = subjects.find(
    (item) => String(item.id) === String(material.subject)
  );

  return (
    <article className="material-card">
      <span className="material-label">PDF RESOURCE</span>

      <h3>{material.title}</h3>

      <p>
        {material.description || 'No description available.'}
      </p>

      <div className="material-meta">
        <span>
          {subject?.name || `Subject ${material.subject}`}
        </span>

        {material.uploaded_at && (
          <span>
            {new Date(material.uploaded_at).toLocaleDateString()}
          </span>
        )}
      </div>

      <Link
        to={`/student/materials/${material.id}`}
        className="student-btn"
      >
        View Details
      </Link>
    </article>
  );
}

export default SemesterMaterials;
