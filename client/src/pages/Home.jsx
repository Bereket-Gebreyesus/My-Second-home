import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import ListingCard from '../components/ListingCard';
import { api } from '../api';
import './Home.css';

const CITY_IMAGES = {
  Amsterdam: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=700&q=80',
  Rotterdam: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80',
  Utrecht: 'https://images.unsplash.com/photo-1558618047-f4c1c0f1b1e0?w=700&q=80',
  'The Hague': 'https://images.unsplash.com/photo-1565791380713-1756b9a053bd?w=700&q=80',
  Eindhoven: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&q=80',
  Groningen: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=700&q=80',
};

export default function Home() {
  const [cities, setCities] = useState([]);
  const [latest, setLatest] = useState([]);

  useEffect(() => {
    api.getCities().then(setCities).catch(() => setCities([]));
    api
      .getListings({ limit: 6, sort: 'newest' })
      .then((d) => setLatest(d.items || []))
      .catch(() => setLatest([]));
  }, []);

  const popular = (cities.length ? cities : Object.keys(CITY_IMAGES).map((c) => ({ city: c, count: 0 }))).slice(
    0,
    6
  );

  return (
    <main>
      <section className="hero">
        <div className="hero-bg" aria-hidden>
          <img
            src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1600&q=80"
            alt=""
          />
          <div className="hero-wash" />
        </div>
        <div className="container hero-content">
          <p className="hero-brand fade-up">My Second Home</p>
          <h1 className="fade-up-delay">Rent a room, studio or apartment</h1>
          <p className="hero-sub fade-up-delay-2">
            Search the largest English-friendly supply of homes across the Netherlands — and contact
            landlords directly.
          </p>
          <div className="hero-search fade-up-delay-2">
            <SearchBar />
          </div>
        </div>
      </section>

      <section className="section landlord-cta">
        <div className="container landlord-cta-inner">
          <div>
            <h2>Advertise and rent out for free</h2>
            <p>
              Looking for a new tenant? Put your property online and get in touch with students,
              starters and expats.
            </p>
          </div>
          <div className="landlord-cta-actions">
            <Link to="/place-advert" className="btn btn-primary">
              Place advert
            </Link>
            <Link to="/register" className="btn btn-secondary">
              Create account
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Find listings in popular cities</h2>
            <p>Browse rooms, studios and apartments in the places people search most.</p>
          </div>
          <div className="city-grid">
            {popular.map((c) => (
              <Link key={c.city} to={`/search?city=${encodeURIComponent(c.city)}`} className="city-tile">
                <img
                  src={CITY_IMAGES[c.city] || CITY_IMAGES.Amsterdam}
                  alt=""
                  loading="lazy"
                />
                <div className="city-tile-info">
                  <strong>{c.city}</strong>
                  <span>{c.count} homes available</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/search" className="btn btn-navy">
              View all homes
            </Link>
          </div>
        </div>
      </section>

      <section className="section latest-section">
        <div className="container">
          <div className="section-head">
            <h2>New homes every day</h2>
            <p>Fresh rooms, studios and apartments added by landlords across the country.</p>
          </div>
          <div className="listings-grid">
            {latest.map((l) => (
              <ListingCard key={l._id} listing={l} />
            ))}
          </div>
          {!latest.length && (
            <p className="empty">No listings yet — run the seed script or place an advert.</p>
          )}
        </div>
      </section>

      <section className="section" id="how">
        <div className="container">
          <div className="section-head">
            <h2>How My Second Home works</h2>
            <p>From first search to your new address — three simple steps.</p>
          </div>
          <div className="steps">
            <article>
              <span className="step-num">01</span>
              <h3>Start your search</h3>
              <p>Use free filters for city, rent, size and property type to narrow results.</p>
            </article>
            <article>
              <span className="step-num">02</span>
              <h3>Save favourites</h3>
              <p>Heart the rooms you like and message landlords when you are ready.</p>
            </article>
            <article>
              <span className="step-num">03</span>
              <h3>Find your new home</h3>
              <p>Plan a viewing, meet roommates, and move into your second home.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section safety" id="safety">
        <div className="container safety-inner">
          <h2>Your safety is our priority</h2>
          <p>
            Never transfer money before viewing a place. Meet in public when possible, and trust your
            instincts if an offer seems too good to be true.
          </p>
        </div>
      </section>
    </main>
  );
}
