import './Navbar.css';

/**
 * Shared top navigation bar.
 * Props:
 *   title    - Page title displayed on the left
 *   children - Action buttons rendered on the right
 */
const Navbar = ({ title, children }) => (
  <header className="navbar">
    <h1 className="navbar-title">{title}</h1>
    <div className="navbar-actions">{children}</div>
  </header>
);

export default Navbar;
