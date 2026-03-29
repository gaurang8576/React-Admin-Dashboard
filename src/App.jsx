import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute/ProtectedRoute';
import GuestRoute     from './components/layout/GuestRoute/GuestRoute';
import Screensaver from './features/screensaver/ScreenSaver';
import Login      from './features/auth/login/Login';
import Register   from './features/auth/register/Register';
import Home       from './features/users/Home';
import BusVendors from './features/vendors/BusVendors';

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Routes>

        {/* ── Guest-only routes (redirect to /home if already logged in) ── */}
        <Route path="/"         element={<GuestRoute><Screensaver /></GuestRoute>} />
        <Route path="/login"    element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

        {/* ── Protected routes (redirect to /login if not authenticated) ── */}
        <Route path="/home"        element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/bus-vendors" element={<ProtectedRoute><BusVendors /></ProtectedRoute>} />

        {/* ── Catch-all ── */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </AuthProvider>
  );
}

export default App;
