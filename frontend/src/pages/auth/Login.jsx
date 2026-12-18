import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';

function Login({ setUser }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await api.post('/accounts/api/login/', {
                username: username,
                password: password
            });

            const userData = res.data;

            localStorage.setItem('user', JSON.stringify(userData));

            if (userData.token) {
                localStorage.setItem('token', userData.token);
            }

            setUser(userData);

            if (userData.is_staff === true) {
                navigate('/admin');
            } else {
                navigate('/student');
            }

        } catch (err) {
            console.log(
                'LOGIN ERROR:',
                err.response?.status,
                err.response?.data || err.message
            );

            setError(
                err.response?.data?.error ||
                err.response?.data?.detail ||
                'Login failed. Please try again.'
            );
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h2 style={{ marginBottom: '8px', textAlign: 'center' }}>
                    Welcome Back
                </h2>

                <p
                    style={{
                        color: 'var(--text-muted)',
                        fontSize: '14px',
                        textAlign: 'center',
                        marginBottom: '24px'
                    }}
                >
                    Login to your Study Portal
                </p>

                {error && (
                    <div
                        style={{
                            background: '#fee2e2',
                            color: '#b91c1c',
                            padding: '10px',
                            borderRadius: '8px',
                            marginBottom: '16px',
                            fontSize: '13px'
                        }}
                    >
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin}>

                    <div className="form-group">
                        <label>Username</label>

                        <input
                            type="text"
                            className="form-input"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>

                        <input
                            type="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        style={{ width: '100%', marginTop: '8px' }}
                    >
                        Login
                    </button>

                </form>

                <p
                    style={{
                        textAlign: 'center',
                        marginTop: '16px',
                        fontSize: '14px'
                    }}
                >
                    New here?{' '}
                    <Link
                        to="/register"
                        style={{
                            color: 'var(--text-deep-green)',
                            fontWeight: '600'
                        }}
                    >
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;