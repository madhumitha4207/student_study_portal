import { Navigate } from 'react-router-dom';

function ProtectedRoute({ user, children, adminOnly = false }) {
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && !user.is_staff) {
        return <Navigate to="/student" replace />;
    }

    return children;
}

export default ProtectedRoute;