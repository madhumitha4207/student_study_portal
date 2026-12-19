
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ user, children, requiredRole }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole === 'admin' && !user.is_staff) {
    return <Navigate to="/student" replace />;
  }

  if (requiredRole === 'student' && user.is_staff) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}

export default ProtectedRoute;
