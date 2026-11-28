import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">My Second Home</p>
          <p className="footer-tag">
            An English rental marketplace for rooms, studios and apartments across the Netherlands.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/search">All listings</Link>
          <Link to="/search?propertyType=room">Rooms</Link>
          <Link to="/search?city=Amsterdam">Amsterdam</Link>
          <Link to="/search?city=Rotterdam">Rotterdam</Link>
          <Link to="/search?city=Utrecht">Utrecht</Link>
        </div>
        <div>
          <h4>Landlords</h4>
          <Link to="/place-advert">Place an advert</Link>
          <Link to="/how-it-works">How it works</Link>
          <Link to="/register">Create account</Link>
        </div>
        <div>
          <h4>Trust</h4>
          <Link to="/safety">Safety tips</Link>
          <Link to="/profile">Your profile</Link>
          <Link to="/messages">Messages</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} My Second Home</span>
        <span>Search free · Advertise free · Message directly</span>
      </div>
    </footer>
  );
}
