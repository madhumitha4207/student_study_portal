
import { useEffect, useState } from 'react';
import api from '../../services/api';

function Feedback() {
  const [feedback, setFeedback] = useState([]);
  const [material, setMaterial] = useState('');
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchFeedback = async () => {
    try {
      const res = await api.get('/api/extras/feedback/');
      setFeedback(res.data.results || res.data);
    } catch {
      setMessage('Unable to load feedback. Check your login.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const submitFeedback = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      await api.post('/api/extras/feedback/', {
        material: Number(material),
        rating: Number(rating),
        comment
      });

      setMaterial('');
      setRating('5');
      setComment('');
      setMessage('Feedback submitted successfully!');
      fetchFeedback();
    } catch (error) {
      setMessage(
        error.response?.data
          ? JSON.stringify(error.response.data)
          : 'Could not submit feedback.'
      );
    }
  };

  return (
    <div className="card">
      <h2>Material Feedback</h2>

      <form onSubmit={submitFeedback}>
        <label>Material ID</label>
        <input
          type="number"
          min="1"
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
          placeholder="Enter material ID"
          required
        />

        <label>Rating</label>
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Very Good</option>
          <option value="3">3 - Good</option>
          <option value="2">2 - Average</option>
          <option value="1">1 - Poor</option>
        </select>

        <label>Comment</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your feedback"
        />

        <button type="submit">Submit Feedback</button>
      </form>

      {message && <p>{message}</p>}

      <h3>My Previous Feedback</h3>

      {loading ? (
        <p>Loading feedback...</p>
      ) : feedback.length === 0 ? (
        <p>No feedback submitted yet.</p>
      ) : (
        feedback.map((item) => (
          <div key={item.id}>
            <p><strong>Material:</strong> {item.material_title || `Material #${item.material}`}</p>
            <p><strong>Rating:</strong> {item.rating}/5</p>
            <p><strong>Comment:</strong> {item.comment || 'No comment'}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Feedback;
