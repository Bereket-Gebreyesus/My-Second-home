import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">My Second Home</p>
          <p className="footer-tag">
            The easiest way to rent a room, studio or apartment across the Netherlands.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/search">All listings</Link>
          <Link to="/search?city=Amsterdam">Amsterdam</Link>
          <Link to="/search?city=Rotterdam">Rotterdam</Link>
          <Link to="/search?city=Utrecht">Utrecht</Link>
        </div>
        <div>
          <h4>Landlords</h4>
          <Link to="/place-advert">Place an advert</Link>
          <Link to="/register">Create account</Link>
        </div>
        <div>
          <h4>Help</h4>
          <a href="#how">How it works</a>
          <a href="#safety">Safety tips</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} My Second Home</span>
        <span>English · Inspired by the Kamernet experience</span>
      </div>
    </footer>
  );
}
