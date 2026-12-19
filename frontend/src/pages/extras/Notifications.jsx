
import { useEffect, useState } from 'react';
import api from '../../services/api';

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/api/extras/notifications/');
      setNotifications(res.data.results || res.data);
    } catch {
      setError('Unable to load notifications. Check your login.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markRead = async (id) => {
    try {
      await api.post(`/api/extras/notifications/${id}/mark_read/`);
      setNotifications(prev =>
        prev.map(item =>
          item.id === id ? { ...item, is_read: true } : item
        )
      );
    } catch {
      setError('Could not update notification.');
    }
  };

  return (
    <div className="card">
      <h2>My Notifications</h2>

      {loading && <p>Loading notifications...</p>}
      {error && <p>{error}</p>}

      {!loading && notifications.length === 0 && (
        <p>No notifications available.</p>
      )}

      {notifications.map(item => (
        <div key={item.id}>
          <p>{item.message}</p>
          <p>Status: {item.is_read ? 'Read' : 'Unread'}</p>

          {!item.is_read && (
            <button onClick={() => markRead(item.id)}>
              Mark as Read
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Notifications;
