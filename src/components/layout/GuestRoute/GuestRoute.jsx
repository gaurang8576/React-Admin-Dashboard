import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

/**
 * GuestRoute — the inverse of ProtectedRoute.
 * If the user IS logged in, redirect them to /home instead of showing
 * the login / register / screensaver pages again.
 */
function GuestRoute({ children }) {
  const { isLoggedIn } = useAuth();
  const userInStorage  = localStorage.getItem('loggedInUser');

  const isAuthenticated =
    isLoggedIn ||
    (!!userInStorage && userInStorage !== 'undefined' && userInStorage !== 'null');

  if (isAuthenticated) return <Navigate to="/home" replace />;
  return children;
}

export default GuestRoute;
