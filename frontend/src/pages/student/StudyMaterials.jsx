
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

function StudyMaterials() {
  const [materials, setMaterials] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [query, setQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [materialRes, subjectRes] = await Promise.all([
          api.get('/api/student/materials/'),
          api.get('/api/student/subjects/'),
        ]);

        const materialData = materialRes.data;
        const subjectData = subjectRes.data;

        setMaterials(
  Array.isArray(materialData)
    ? materialData
    : materialData.materials || materialData.results || []
);

        setSubjects(
          Array.isArray(subjectData)
            ? subjectData
            : subjectData.results || subjectData.subjects || []
        );
      } catch (err) {
        console.error(err);
        setError('Unable to load study materials.');
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);

  const handleSearch = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);
    setError('');

    const response = await api.get(
      query.trim()
        ? '/api/student/search/'
        : '/api/student/materials/',
      query.trim()
        ? { params: { q: query.trim() } }
        : {}
    );

    const data = response.data;

    setMaterials(
      Array.isArray(data)
        ? data
        : data.materials || data.results || []
    );
  } catch (err) {
    console.error(err);
    setError('Search failed. Please try again.');
  } finally {
    setLoading(false);
  }
};

  const visibleMaterials = materials.filter((material) =>
    selectedSubject === 'all' ||
    String(material.subject) === String(selectedSubject)
  );

  const getSubjectName = (subjectId) => {
    const subject = subjects.find(
      (item) => String(item.id) === String(subjectId)
    );
    return subject?.name || `Subject ${subjectId}`;
  };

  return (
    <div className="student-page">
      <div className="page-heading">
        <span className="student-eyebrow">STUDENT LIBRARY</span>
        <h1>Study Materials</h1>
        <p>Search and access your academic learning resources.</p>
      </div>

      <form className="search-panel" onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Search by material title or description..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button className="student-btn" type="submit">
          Search
        </button>
      </form>

      <div className="filter-row">
        <label htmlFor="subject-filter">Filter by subject</label>
        <select
          id="subject-filter"
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
        >
          <option value="all">All Subjects</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={String(subject.id)}>
              {subject.name}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="student-error">{error}</div>}

      {loading ? (
        <div className="student-loading">Loading materials...</div>
      ) : visibleMaterials.length === 0 ? (
        <div className="student-empty">
          <h3>No materials found</h3>
          <p>Try a different search term or subject.</p>
        </div>
      ) : (
        <>
          <div className="section-heading">
            <div>
              <h2>Available Resources</h2>
              <p>{visibleMaterials.length} materials found</p>
            </div>
          </div>

          <div className="material-grid">
            {visibleMaterials.map((material) => (
              <article className="material-card" key={material.id}>
                <span className="material-label">PDF RESOURCE</span>
                <h3>{material.title}</h3>
                <p>
                  {material.description || 'No description available.'}
                </p>

                <div className="material-meta">
                  <span>{getSubjectName(material.subject)}</span>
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
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default StudyMaterials;
