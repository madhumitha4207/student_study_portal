
import { useEffect, useState } from 'react';
import api from '../services/api';


function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('departments');
  const [departments, setDepartments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [form, setForm] = useState({
    name: '',
    code: '',
    department: '',
    semester: 1,
    username: '',
    first_name: '',
    last_name: '',
    email: ''
  });

  const resetForm = () => {
    setForm({
      name: '',
      code: '',
      department: '',
      semester: 1,
      username: '',
      first_name: '',
      last_name: '',
      email: ''
    });
  };

  const loadData = async () => {
    try {
      setError('');
      const [d, s, st] = await Promise.all([
        api.get('/api/admin/departments/'),
        api.get('/api/admin/subjects/'),
        api.get('/api/admin/students/')
      ]);

      setDepartments(d.data.results || d.data);
      setSubjects(s.data.results || s.data);
      setStudents(st.data.results || st.data);
    } catch (err) {
      setError('Unable to load admin data. Check your login and API connection.');
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      if (activeTab === 'departments') {
        await api.post('/api/admin/departments/', {
          name: form.name,
          code: form.code
        });
      } else if (activeTab === 'subjects') {
        await api.post('/api/admin/subjects/', {
          name: form.name,
          code: form.code,
          department: Number(form.department),
          semester: Number(form.semester)
        });
      } else {
        await api.post('/api/admin/students/', {
          username: form.username,
          first_name: form.first_name,
          last_name: form.last_name,
          email: form.email
        });
      }

      setMessage('Record added successfully!');
      resetForm();
      loadData();
    } catch (err) {
      setError(
        JSON.stringify(err.response?.data || 'Unable to save record.')
      );
    }
  };

  const deleteRecord = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) {
      return;
    }

    try {
      const endpoint = `/api/admin/${activeTab}/${id}/`;
      await api.delete(endpoint);
      setMessage('Record deleted successfully!');
      loadData();
    } catch (err) {
      setError('Unable to delete record.');
    }
  };

  const filteredData = (
    activeTab === 'departments'
      ? departments
      : activeTab === 'subjects'
        ? subjects
        : students
  ).filter((item) => {
    const value = JSON.stringify(item).toLowerCase();
    return value.includes(search.toLowerCase());
  });

  return (
    <div className="card" style={{ padding: '24px' }}>
      <h1>Admin Dashboard</h1>
      <p>Manage departments, subjects and students.</p>

      <div style={{
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
        margin: '20px 0'
      }}>
        {['departments', 'subjects', 'students'].map(tab => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              resetForm();
              setSearch('');
              setMessage('');
              setError('');
            }}
            style={{
              padding: '10px 18px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              background: activeTab === tab ? '#166534' : '#e5e7eb',
              color: activeTab === tab ? 'white' : '#111827'
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        marginBottom: '20px'
      }}>
        <div className="card">Departments: {departments.length}</div>
        <div className="card">Subjects: {subjects.length}</div>
        <div className="card">Students: {students.length}</div>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {message && <p style={{ color: 'green' }}>{message}</p>}

      <h3>Add {activeTab.slice(0, -1)}</h3>

      <form onSubmit={handleSubmit} style={{
        display: 'grid',
        gap: '12px',
        maxWidth: '500px',
        marginBottom: '25px'
      }}>
        {activeTab === 'departments' && (
          <>
            <input name="name" placeholder="Department Name"
              value={form.name} onChange={handleChange} required />
            <input name="code" placeholder="Department Code"
              value={form.code} onChange={handleChange} required />
          </>
        )}

        {activeTab === 'subjects' && (
          <>
            <input name="name" placeholder="Subject Name"
              value={form.name} onChange={handleChange} required />
            <input name="code" placeholder="Subject Code"
              value={form.code} onChange={handleChange} required />

            <select name="department" value={form.department}
              onChange={handleChange} required>
              <option value="">Select Department</option>
              {departments.map(d => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>

            <input type="number" name="semester" min="1" max="8"
              value={form.semester} onChange={handleChange} required />
          </>
        )}

        {activeTab === 'students' && (
          <>
            <input name="username" placeholder="Username"
              value={form.username} onChange={handleChange} required />
            <input name="first_name" placeholder="First Name"
              value={form.first_name} onChange={handleChange} />
            <input name="last_name" placeholder="Last Name"
              value={form.last_name} onChange={handleChange} />
            <input type="email" name="email" placeholder="Email"
              value={form.email} onChange={handleChange} />
          </>
        )}

        <button type="submit" style={{
          padding: '11px',
          background: '#166534',
          color: 'white',
          border: 'none',
          borderRadius: '7px',
          cursor: 'pointer'
        }}>
          Add Record
        </button>
      </form>

      <h3>Existing {activeTab}</h3>

      <input
        placeholder="Search records..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: '10px', width: '100%', maxWidth: '400px' }}
      />

      <div style={{ overflowX: 'auto', marginTop: '15px' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse'
        }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '10px' }}>ID</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Details</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map(item => (
              <tr key={item.id}>
                <td style={{ padding: '10px' }}>{item.id}</td>
                <td style={{ padding: '10px' }}>
                  {activeTab === 'departments' && (
                    <>{item.name} ({item.code})</>
                  )}
                  {activeTab === 'subjects' && (
                    <>{item.name} ({item.code}) – Semester {item.semester}</>
                  )}
                  {activeTab === 'students' && (
                    <>{item.username} – {item.first_name} {item.last_name} – {item.email}</>
                  )}
                </td>
                <td style={{ padding: '10px' }}>
                  <button onClick={() => deleteRecord(item.id)}
                    style={{ color: '#b91c1c', cursor: 'pointer' }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan="3" style={{ padding: '15px' }}>
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;