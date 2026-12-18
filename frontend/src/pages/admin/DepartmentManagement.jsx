import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import './DepartmentManagement.css';

function DepartmentManagement() {
    const [departments, setDepartments] = useState([]);
    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    const getConfig = () => ({
        headers: {
            Authorization: `Token ${localStorage.getItem('token')}`
        }
    });

    const loadDepartments = async () => {
        try {
            const response = await api.get(
                '/api/admin/departments/',
                getConfig()
            );

            setDepartments(response.data);
            setError('');
        } catch (err) {
            console.error(err);
            setError('Unable to load departments.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDepartments();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const departmentData = {
            name: name.trim(),
            code: code.trim().toUpperCase()
        };

        try {
            if (editingId) {
                await api.put(
                    `/api/admin/departments/${editingId}/`,
                    departmentData,
                    getConfig()
                );
            } else {
                await api.post(
                    '/api/admin/departments/',
                    departmentData,
                    getConfig()
                );
            }

            setName('');
            setCode('');
            setEditingId(null);

            await loadDepartments();
        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.name?.[0] ||
                err.response?.data?.code?.[0] ||
                'Unable to save department. Check the details.'
            );
        }
    };

    const handleEdit = (department) => {
        setEditingId(department.id);
        setName(department.name);
        setCode(department.code);
        setError('');
    };

    const handleDelete = async (id) => {
        if (
            !window.confirm(
                'Are you sure you want to delete this department?'
            )
        ) {
            return;
        }

        try {
            await api.delete(
                `/api/admin/departments/${id}/`,
                getConfig()
            );

            await loadDepartments();
        } catch (err) {
            console.error(err);
            setError('Unable to delete department.');
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setName('');
        setCode('');
        setError('');
    };

    const departmentCount = departments.length;

    return (
        <div className="card department-page">

            {/* Page Header */}
            <div className="department-header">
                <div>
                    <h2>Department Management</h2>

                    <p className="department-subtitle">
                        Manage your college departments.
                    </p>
                </div>

                <div className="department-count">
                    <span>Total Departments</span>
                    <h3>{departmentCount}</h3>
                </div>
            </div>

            {/* Department Form */}
            <form onSubmit={handleSubmit} className="department-form">

                <input
                    type="text"
                    placeholder="Department Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Department Code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    required
                />

                <button type="submit" className="btn-primary">
                    {editingId ? 'Update Department' : 'Add Department'}
                </button>

                {editingId && (
                    <button
                        type="button"
                        className="btn-mint"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                )}

            </form>

            {/* Error Message */}
            {error && (
                <p className="department-error">
                    {error}
                </p>
            )}

            {/* Department Table */}
            {loading ? (
                <p>Loading departments...</p>
            ) : (
                <div className="department-table-wrapper">

                    <table className="department-table">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Department Name</th>
                                <th>Department Code</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {departments.length === 0 ? (
                                <tr>
                                    <td colSpan="4">
                                        No departments found.
                                    </td>
                                </tr>
                            ) : (
                                departments.map((department) => (
                                    <tr key={department.id}>

                                        <td>{department.id}</td>

                                        <td>{department.name}</td>

                                        <td>{department.code}</td>

                                        <td>
                                            <button
                                                className="btn-mint"
                                                onClick={() =>
                                                    handleEdit(department)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="department-delete"
                                                onClick={() =>
                                                    handleDelete(department.id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
}

export default DepartmentManagement;