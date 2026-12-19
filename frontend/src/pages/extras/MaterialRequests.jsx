
import { useEffect, useState } from 'react';
import api from '../../services/api';

function MaterialRequests() {
  const [requests, setRequests] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchData = async () => {
    try {
      const [requestRes, subjectRes] = await Promise.all([
        api.get('/api/extras/requests/'),
        api.get('/api/admin/subjects/')
      ]);

      setRequests(requestRes.data.results || requestRes.data);
      setSubjects(subjectRes.data.results || subjectRes.data);
    } catch {
      setMessage('Unable to load requests or subjects. Check login and API connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const submitRequest = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      await api.post('/api/extras/requests/', {
        subject: Number(subject),
        description
      });

      setDescription('');
      setSubject('');
      setMessage('Material request submitted successfully!');
      fetchData();
    } catch (error) {
      setMessage(
        error.response?.data
          ? JSON.stringify(error.response.data)
          : 'Could not submit request.'
      );
    }
  };

  return (
    <div className="card">
      <h2>Material Requests</h2>

      <form onSubmit={submitRequest}>
        <label>Select Subject</label>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        >
          <option value="">Choose a subject</option>
          {subjects.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the material you need"
          required
        />

        <button type="submit">Submit Request</button>
      </form>

      {message && <p>{message}</p>}

      <h3>My Requests</h3>

      {loading ? (
        <p>Loading...</p>
      ) : requests.length === 0 ? (
        <p>No requests submitted yet.</p>
      ) : (
        requests.map((item) => (
          <div key={item.id}>
            <p><strong>Subject:</strong> {item.subject_name || item.subject}</p>
            <p><strong>Description:</strong> {item.description}</p>
            <p><strong>Status:</strong> {item.status}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default MaterialRequests;
