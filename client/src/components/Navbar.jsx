import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      setUnread(0);
      return;
    }
    api
      .unreadCount()
      .then((data) => setUnread(data.count || 0))
      .catch(() => setUnread(0));
  }, [user, location.pathname]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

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

        <button
          type="button"
          className="nav-toggle"
          aria-label="Open menu"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>

        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Primary">
          <NavLink to="/search">Rent</NavLink>
          <NavLink to="/place-advert">Rent out</NavLink>
          <NavLink to="/how-it-works">How it works</NavLink>
          <NavLink to="/safety">Safety</NavLink>
          {user && (
            <NavLink to="/messages">
              Messages
              {unread > 0 && <span className="nav-count">{unread}</span>}
            </NavLink>
          )}
          {user && <NavLink to="/dashboard">Account</NavLink>}
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/profile" className="nav-user">
                {user.name.split(' ')[0]}
              </Link>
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
