import { NavLink, useNavigate } from 'react-router-dom';
import { FiBox, FiSun, FiMoon, FiLogOut, FiUser } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <nav className="navbar" id="main-navbar">
      <NavLink to="/" className="navbar-logo">
        <FiBox className="navbar-logo-icon" />
        Om Sai Ram Enterprises
      </NavLink>

      <div className="navbar-links">
        {user ? (
          <>
            <NavLink
              to="/"
              end
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              id="nav-home"
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/persons"
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              id="nav-persons"
            >
              People
            </NavLink>
            <NavLink
              to="/add"
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              id="nav-add"
            >
              Add Product
            </NavLink>
          </>
        ) : (
          <>
            <NavLink
              to="/login"
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              id="nav-login"
            >
              Login
            </NavLink>
            <NavLink
              to="/signup"
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              id="nav-signup"
            >
              Sign Up
            </NavLink>
          </>
        )}
      </div>

      <div className="navbar-actions">
        {user && (
          <div className="navbar-user" id="navbar-user-info">
            <div className="navbar-avatar">
              <FiUser />
            </div>
            <span className="navbar-user-name">{user.name}</span>
            <button
              className="btn btn-sm btn-secondary navbar-logout"
              onClick={handleLogout}
              id="logout-btn"
            >
              <FiLogOut />
              Logout
            </button>
          </div>
        )}

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          id="theme-toggle-btn"
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
