import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();
  const userInStorage = localStorage.getItem('loggedInUser');

  const isAuthenticated =
    isLoggedIn ||
    (!!userInStorage && userInStorage !== 'undefined' && userInStorage !== 'null');

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export default ProtectedRoute;
