import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="My Second Home home">
          <span className="brand-mark" aria-hidden>
            <svg viewBox="0 0 32 32" width="28" height="28">
              <rect width="32" height="32" rx="8" fill="currentColor" />
              <path d="M16 7L25 14V25H19V18H13V25H7V14L16 7Z" fill="#fff8f0" />
            </svg>
          </span>
          <span className="brand-text">
            My Second <em>Home</em>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          <NavLink to="/search">Rent</NavLink>
          <NavLink to="/place-advert">Rent out</NavLink>
          {user && <NavLink to="/messages">Messages</NavLink>}
          {user && <NavLink to="/dashboard">My account</NavLink>}
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <span className="nav-user">{user.name.split(' ')[0]}</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Log in
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
