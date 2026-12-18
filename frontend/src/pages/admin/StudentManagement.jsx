import { useEffect, useState } from 'react';
import api from '../../services/api';

function StudentManagement() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const emptyForm = {
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        password: ''
    };

    const [form, setForm] = useState(emptyForm);

    const getConfig = () => ({
        headers: {
            Authorization: `Token ${localStorage.getItem('token')}`
        }
    });

    const fetchStudents = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await api.get(
                '/api/admin/students/',
                getConfig()
            );

            setStudents(response.data.results || response.data);
        } catch (err) {
            setError('Unable to load students.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const studentData = { ...form };

            if (!studentData.password) {
                delete studentData.password;
            }

            if (editingId) {
                await api.put(
                    `/api/admin/students/${editingId}/`,
                    studentData,
                    getConfig()
                );
                alert('Student updated successfully!');
            } else {
                await api.post(
                    '/api/admin/students/',
                    studentData,
                    getConfig()
                );
                alert('Student added successfully!');
            }

            setForm(emptyForm);
            setEditingId(null);
            setShowForm(false);
            fetchStudents();

        } catch (err) {
            alert(
                JSON.stringify(
                    err.response?.data || 'Unable to save student.'
                )
            );
        }
    };

    const handleEdit = (student) => {
        setForm({
            username: student.username,
            first_name: student.first_name || '',
            last_name: student.last_name || '',
            email: student.email || '',
            password: ''
        });

        setEditingId(student.id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this student?'
        );

        if (!confirmDelete) return;

        try {
            await api.delete(
                `/api/admin/students/${id}/`,
                getConfig()
            );

            alert('Student deleted successfully!');
            fetchStudents();

        } catch (err) {
            alert('Unable to delete student.');
        }
    };

    const handleCancel = () => {
        setForm(emptyForm);
        setEditingId(null);
        setShowForm(false);
    };

    return (
        <div className="card">
            <h2>Student Management</h2>

            <p style={{ marginTop: '8px', color: 'var(--text-muted)' }}>
                Add, view, update and delete student details.
            </p>

            <button
                className="btn-primary"
                style={{ marginTop: '20px' }}
                onClick={() => {
                    setForm(emptyForm);
                    setEditingId(null);
                    setShowForm(true);
                }}
            >
                + Add Student
            </button>

            {showForm && (
                <form
                    onSubmit={handleSubmit}
                    style={{ marginTop: '24px' }}
                >
                    <h3>
                        {editingId ? 'Edit Student' : 'Add New Student'}
                    </h3>

                    {[
                        ['username', 'Username'],
                        ['first_name', 'First Name'],
                        ['last_name', 'Last Name'],
                        ['email', 'Email'],
                        ['password', editingId
                            ? 'New Password (optional)'
                            : 'Password']
                    ].map(([name, label]) => (
                        <div className="form-group" key={name}>
                            <label>{label}</label>

                            <input
                                className="form-input"
                                type={name === 'password' ? 'password' :
                                    name === 'email' ? 'email' : 'text'}
                                name={name}
                                value={form[name]}
                                onChange={handleChange}
                                required={
                                    name === 'username' ||
                                    (!editingId && name === 'password')
                                }
                                minLength={
                                    name === 'password' ? 8 : undefined
                                }
                            />
                        </div>
                    ))}

                    <button type="submit" className="btn-primary">
                        {editingId ? 'Update Student' : 'Save Student'}
                    </button>

                    <button
                        type="button"
                        className="btn-mint"
                        style={{ marginLeft: '10px' }}
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                </form>
            )}

            {loading ? (
                <p style={{ marginTop: '20px' }}>Loading students...</p>
            ) : error ? (
                <p style={{ color: 'red', marginTop: '20px' }}>
                    {error}
                </p>
            ) : (
                <div style={{ overflowX: 'auto', marginTop: '24px' }}>
                    <table
                        style={{
                            width: '100%',
                            borderCollapse: 'collapse'
                        }}
                    >
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Username</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Email</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {students.length > 0 ? (
                                students.map((student) => (
                                    <tr key={student.id}>
                                        <td>{student.id}</td>
                                        <td>{student.username}</td>
                                        <td>{student.first_name}</td>
                                        <td>{student.last_name}</td>
                                        <td>{student.email}</td>
                                        <td>
                                            <button
                                                className="btn-mint"
                                                onClick={() => handleEdit(student)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn-primary"
                                                style={{ marginLeft: '6px' }}
                                                onClick={() => handleDelete(student.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="6"
                                        style={{
                                            textAlign: 'center',
                                            padding: '20px'
                                        }}
                                    >
                                        No students found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default StudentManagement;