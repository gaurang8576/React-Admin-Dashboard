import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import './UserMenu.css';

/** Reads the logged-in user's display name from localStorage. */
const getDisplayName = () => {
  try {
    const stored = localStorage.getItem('loggedInUser');
    if (!stored) return 'User';
    const parsed = JSON.parse(stored);
    return parsed?.data?.fullName || parsed?.data?.userName || parsed?.fullName || 'User';
  } catch {
    return 'User';
  }
};

/**
 * Top-right user greeting with a dropdown logout menu.
 * Renders: "Hi! <Name> ▾"  →  onClick shows dropdown with name + Logout.
 */
const UserMenu = () => {
  const { logout }      = useAuth();
  const navigate        = useNavigate();
  const [open, setOpen] = useState(false);
  const menuRef         = useRef(null);
  const name            = getDisplayName();

  // Close when user clicks anywhere outside the menu
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLogout = () => {
    logout();
    localStorage.removeItem('loggedInUser');
    navigate('/login');
  };

  return (
    <div className="user-menu" ref={menuRef}>
      <button
        className={`user-menu-trigger ${open ? 'open' : ''}`}
        onClick={() => setOpen(prev => !prev)}
      >
        Hi!&nbsp;<span className="user-name">{name}</span>
        <span className="chevron">▼</span>
      </button>

      {open && (
        <div className="user-menu-dropdown">
          <div className="user-menu-info">
            <p className="info-label">Logged in as</p>
            <p className="info-name">{name}</p>
          </div>
          <button className="user-menu-logout" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
