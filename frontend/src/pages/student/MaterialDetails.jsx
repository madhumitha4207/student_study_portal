
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../services/api';

function MaterialDetails() {
  const { id } = useParams();

  const [material, setMaterial] = useState(null);
  const [subjectName, setSubjectName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const loadMaterial = async () => {
      try {
        const response = await api.get(`/api/student/materials/${id}/`);
        const materialData = response.data.material;
setMaterial(materialData);

        const subjectResponse = await api.get('/api/student/subjects/');
        const data = subjectResponse.data;
        const subjects = Array.isArray(data)
          ? data
          : data.results || data.subjects || [];

        const subject = subjects.find(
          (item) => String(item.id) === String(materialData.subject)
        );

        setSubjectName(subject?.name || `Subject ${materialData.subject}`);
      } catch (err) {
        console.error(err);
        setError('Unable to load material details.');
      } finally {
        setLoading(false);
      }
    };

    loadMaterial();
  }, [id]);

  const handleDownload = async () => {
    try {
      setDownloading(true);

      const response = await api.get(
        `/api/student/download/${id}/`,
        { responseType: 'blob' }
      );

      const blobUrl = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');

      link.href = blobUrl;
      link.download = `${material.title || 'study-material'}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => {
  window.URL.revokeObjectURL(blobUrl);
}, 1000);

      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error(err);
      alert('Unable to download this PDF.');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return <div className="student-page student-loading">Loading...</div>;
  }

  if (error || !material) {
    return (
      <div className="student-page">
        <div className="student-error">
          {error || 'Material not found.'}
        </div>
        <Link to="/student/materials" className="back-link">
          ← Back to Materials
        </Link>
      </div>
    );
  }

  return (
    <div className="student-page">
      <Link to="/student/materials" className="back-link">
        ← Back to Study Materials
      </Link>

      <div className="detail-layout">
        <section className="detail-card">
          <span className="student-eyebrow">STUDY RESOURCE DETAILS</span>

          <div className="pdf-symbol">PDF</div>

          <h1>{material.title}</h1>

          <p className="detail-description">
            {material.description || 'No description available.'}
          </p>

          <div className="detail-information">
            <div>
              <span>Subject</span>
              <strong>{subjectName}</strong>
            </div>

            <div>
              <span>Uploaded Date</span>
              <strong>
                {material.uploaded_at
                  ? new Date(material.uploaded_at).toLocaleDateString()
                  : 'Not available'}
              </strong>
            </div>
          </div>

          <button
            className="student-btn"
            onClick={handleDownload}
            disabled={downloading}
          >
            {downloading ? 'Preparing PDF...' : 'Download PDF'}
          </button>
        </section>
      </div>
    </div>
  );
}

export default MaterialDetails;
