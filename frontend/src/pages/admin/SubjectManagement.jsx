import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import './SubjectManagement.css';

function SubjectManagement() {
    const [subjects, setSubjects] = useState([]);
    const [departments, setDepartments] = useState([]);

    const [form, setForm] = useState({
        name: '',
        code: '',
        department: '',
        semester: ''
    });

    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const getConfig = () => ({
        headers: {
            Authorization: `Token ${localStorage.getItem('token')}`
        }
    });

    // Load Subjects and Departments
    const loadData = async () => {
        try {
            setLoading(true);
            setError('');

            const [subjectResponse, departmentResponse] =
                await Promise.all([
                    api.get('/api/admin/subjects/', getConfig()),
                    api.get('/api/admin/departments/', getConfig())
                ]);

            setSubjects(
                subjectResponse.data.results || subjectResponse.data
            );

            setDepartments(
                departmentResponse.data.results || departmentResponse.data
            );

        } catch (err) {
            console.error(err);
            setError('Unable to load subjects or departments.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Handle Input Changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Reset Form
    const resetForm = () => {
        setForm({
            name: '',
            code: '',
            department: '',
            semester: ''
        });

        setEditingId(null);
        setError('');
    };

    // Add or Update Subject
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const data = {
            name: form.name.trim(),
            code: form.code.trim().toUpperCase(),
            department: Number(form.department),
            semester: Number(form.semester)
        };

        try {
            if (editingId !== null) {
                await api.put(
                    `/api/admin/subjects/${editingId}/`,
                    data,
                    getConfig()
                );
            } else {
                await api.post(
                    '/api/admin/subjects/',
                    data,
                    getConfig()
                );
            }

            resetForm();
            await loadData();

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.code?.[0] ||
                err.response?.data?.detail ||
                'Unable to save subject. Check the entered details.'
            );
        }
    };

    // Edit Subject
    const handleEdit = (subject) => {
        setForm({
            name: subject.name,
            code: subject.code,
            department: String(subject.department),
            semester: String(subject.semester)
        });

        setEditingId(subject.id);
        setError('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Delete Subject
    const handleDelete = async (id) => {
        if (!window.confirm(
            'Are you sure you want to delete this subject?'
        )) {
            return;
        }

        try {
            setError('');

            await api.delete(
                `/api/admin/subjects/${id}/`,
                getConfig()
            );

            await loadData();

        } catch (err) {
            console.error(err);
            setError('Unable to delete subject.');
        }
    };

    return (
        <div className="subject-page">

            {/* Page Header */}
            <div className="subject-header">
                <div>
                    <h2>📚 Subject Management</h2>
                    <p>
                        Organize, manage and maintain academic subjects.
                    </p>
                </div>

                <div className="subject-header-icon">
                    📖
                </div>
            </div>

            {/* Statistics */}
            <div className="subject-stats">

                <div className="subject-stat-card">
                    <div className="stat-icon purple-icon">📚</div>
                    <div>
                        <h3>{subjects.length}</h3>
                        <p>Total Subjects</p>
                    </div>
                </div>

                <div className="subject-stat-card">
                    <div className="stat-icon mint-icon">🏢</div>
                    <div>
                        <h3>{departments.length}</h3>
                        <p>Departments</p>
                    </div>
                </div>

                <div className="subject-stat-card">
                    <div className="stat-icon pink-icon">✏️</div>
                    <div>
                        <h3>
                            {editingId !== null ? 'Editing' : 'Manage'}
                        </h3>
                        <p>Subject Details</p>
                    </div>
                </div>

            </div>

            {/* Subject Form */}
            <div className="subject-card">

                <div className="subject-card-heading">
                    <div>
                        <h3>
                            {editingId !== null
                                ? '✏️ Update Subject'
                                : '➕ Add New Subject'}
                        </h3>

                        <p>
                            Enter the subject information below.
                        </p>
                    </div>
                </div>

                <form
                    className="subject-form"
                    onSubmit={handleSubmit}
                >

                    <div className="subject-input-group">
                        <label>Subject Name</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter subject name"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="subject-input-group">
                        <label>Subject Code</label>

                        <input
                            type="text"
                            name="code"
                            placeholder="Example: CS101"
                            value={form.code}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="subject-input-group">
                        <label>Department</label>

                        <select
                            name="department"
                            value={form.department}
                            onChange={handleChange}
                            required
                        >
                            <option value="">
                                Select Department
                            </option>

                            {departments.map((department) => (
                                <option
                                    key={department.id}
                                    value={department.id}
                                >
                                    {department.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="subject-input-group">
                        <label>Semester</label>

                        <input
                            type="number"
                            name="semester"
                            placeholder="Enter semester"
                            min="1"
                            max="12"
                            value={form.semester}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="subject-form-actions">

                        <button
                            type="submit"
                            className="subject-submit-btn"
                        >
                            {editingId !== null
                                ? 'Update Subject'
                                : 'Add Subject'}
                        </button>

                        {editingId !== null && (
                            <button
                                type="button"
                                className="subject-cancel-btn"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>
            </div>

            {/* Error Message */}
            {error && (
                <div className="subject-error">
                    ⚠️ {error}
                </div>
            )}

            {/* Subject Table */}
            <div className="subject-card subject-list-card">

                <div className="subject-card-heading">
                    <div>
                        <h3>📋 Subject List</h3>
                        <p>
                            View and manage all available subjects.
                        </p>
                    </div>

                    <span className="subject-count">
                        {subjects.length} Subjects
                    </span>
                </div>

                {loading ? (

                    <div className="subject-loading">
                        <div className="subject-spinner"></div>
                        <p>Loading subjects...</p>
                    </div>

                ) : (

                    <div className="subject-table-wrapper">

                        <table className="subject-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Subject Name</th>
                                    <th>Subject Code</th>
                                    <th>Department</th>
                                    <th>Semester</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {subjects.length > 0 ? (

                                    subjects.map((subject) => {

                                        const department =
                                            departments.find(
                                                (item) =>
                                                    String(item.id) ===
                                                    String(subject.department)
                                            );

                                        return (
                                            <tr key={subject.id}>

                                                <td>
                                                    <span className="subject-id">
                                                        #{subject.id}
                                                    </span>
                                                </td>

                                                <td className="subject-name">
                                                    {subject.name}
                                                </td>

                                                <td>
                                                    <span className="subject-code">
                                                        {subject.code}
                                                    </span>
                                                </td>

                                                <td>
                                                    {department?.name || 'Unknown'}
                                                </td>

                                                <td>
                                                    <span className="semester-badge">
                                                        Semester {subject.semester}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="subject-actions">

                                                        <button
                                                            className="subject-edit-btn"
                                                            onClick={() =>
                                                                handleEdit(subject)
                                                            }
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            className="subject-delete-btn"
                                                            onClick={() =>
                                                                handleDelete(subject.id)
                                                            }
                                                        >
                                                            Delete
                                                        </button>

                                                    </div>
                                                </td>

                                            </tr>
                                        );
                                    })

                                ) : (

                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="subject-empty"
                                        >
                                            📚 No subjects found.
                                            Add your first subject above!
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}

export default SubjectManagement;