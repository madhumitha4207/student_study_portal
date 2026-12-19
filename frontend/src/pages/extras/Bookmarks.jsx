
import { useEffect, useState } from 'react';
import api from '../../services/api';

function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookmarks = async () => {
    try {
      const res = await api.get('/api/extras/bookmarks/');
      console.log("BOOKMARK API RESPONSE:", res.data);
      setBookmarks(res.data.results || res.data);
    } catch (err) {
      setError('Unable to load bookmarks. Please login again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const removeBookmark = async (id) => {
    try {
      await api.delete(`/api/extras/bookmarks/${id}/`);
      setBookmarks(prev => prev.filter(item => item.id !== id));
    } catch {
      setError('Could not remove bookmark.');
    }
  };

  return (
    <div className="card">
      <h2>My Bookmarks</h2>

      {loading && <p>Loading bookmarks...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && bookmarks.length === 0 && (
        <p>No bookmarks available yet.</p>
      )}

      {bookmarks.map(item => (
        <div key={item.id}>
          <h3>{item.material_title || `Material #${item.material}`}</h3>
          <button onClick={() => removeBookmark(item.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Bookmarks;
