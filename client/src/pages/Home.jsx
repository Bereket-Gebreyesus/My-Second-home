import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import ListingCard from '../components/ListingCard';
import { api } from '../api';
import { getRecent } from '../recent';
import './Home.css';

const CITY_IMAGES = {
  Amsterdam: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=900&q=80',
  Rotterdam: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80',
  Utrecht: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=900&q=80',
  'The Hague': 'https://images.unsplash.com/photo-1565791380713-1756b9a053bd?w=900&q=80',
  Eindhoven: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80',
  Groningen: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=900&q=80',
};

const TYPES = [
  { label: 'Rooms', to: '/search?propertyType=room', text: 'A private room in a shared home.' },
  { label: 'Studios', to: '/search?propertyType=studio', text: 'Your own kitchen and front door.' },
  { label: 'Apartments', to: '/search?propertyType=apartment', text: 'One or more bedrooms, longer stays.' },
  { label: 'Student homes', to: '/search?suitableFor=students', text: 'Places marked as suitable for students.' },
];

export default function Home() {
  const [cities, setCities] = useState([]);
  const [latest, setLatest] = useState([]);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    api.getCities().then(setCities).catch(() => setCities([]));
    api
      .getListings({ limit: 6, sort: 'newest' })
      .then((d) => setLatest(d.items || []))
      .catch(() => setLatest([]));
    setRecent(getRecent());
  }, []);

  const popular = (
    cities.length ? cities : Object.keys(CITY_IMAGES).map((city) => ({ city, count: 0 }))
  ).slice(0, 6);

  const homeCount = cities.reduce((sum, city) => sum + (city.count || 0), 0);

  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy fade-up">
            <p className="eyebrow">English rental search · Netherlands</p>
            <h1>Find a room that feels like a second home.</h1>
            <p className="hero-sub">
              Browse rooms, studios and apartments, then message landlords directly. Built for
              students, starters and expats.
            </p>
            <ul className="hero-points">
              <li>Free to search and advertise</li>
              <li>Filters for stay length, registration and pets</li>
              <li>Save searches and reply in one inbox</li>
            </ul>
          </div>
          <div className="hero-mosaic fade-up-delay" aria-hidden>
            <img
              className="mosaic-a"
              src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&q=80"
              alt=""
            />
            <img
              className="mosaic-b"
              src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=700&q=80"
              alt=""
            />
            <img
              className="mosaic-c"
              src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=700&q=80"
              alt=""
            />
            <div className="hero-float">
              <strong>{homeCount || '—'} homes</strong>
              <span>live across Dutch cities</span>
            </div>
          </div>
        </div>
        <div className="container hero-search-wrap fade-up-delay-2">
          <SearchBar />
        </div>
      </section>

      <section className="section type-section">
        <div className="container">
          <div className="section-head">
            <h2>What are you looking for?</h2>
            <p>Start with a property type, then narrow by city, rent and house rules.</p>
          </div>
          <div className="type-grid">
            {TYPES.map((type) => (
              <Link key={type.label} to={type.to} className="type-card">
                <span>{type.label}</span>
                <p>{type.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="container landlord-cta-inner">
          <div>
            <p className="eyebrow">For landlords</p>
            <h2>Advertise a room for free</h2>
            <p>
              Publish photos, rent, registration and house rules. Students and expats can message
              you the same day.
            </p>
          </div>
          <div className="landlord-cta-actions">
            <Link to="/place-advert" className="btn btn-primary">
              Place advert
            </Link>
            <Link to="/how-it-works" className="btn btn-secondary">
              How it works
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Popular cities</h2>
            <p>The places people search most often.</p>
          </div>
          <div className="city-grid">
            {popular.map((city) => (
              <Link
                key={city.city}
                to={`/search?city=${encodeURIComponent(city.city)}`}
                className="city-tile"
              >
                <img src={CITY_IMAGES[city.city] || CITY_IMAGES.Amsterdam} alt="" loading="lazy" />
                <div className="city-tile-info">
                  <strong>{city.city}</strong>
                  <span>{city.count} homes available</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section latest-section">
        <div className="container">
          <div className="section-head row-head">
            <div>
              <h2>New this week</h2>
              <p>Fresh rooms, studios and apartments from landlords.</p>
            </div>
            <Link to="/search" className="btn btn-secondary">
              View all homes
            </Link>
          </div>
          <div className="listings-grid">
            {latest.map((listing) => (
              <ListingCard key={listing._id} listing={listing} />
            ))}
          </div>
          {!latest.length && (
            <p className="empty">No listings yet. Place an advert or run the seed script.</p>
          )}
        </div>
      </section>

      {!!recent.length && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2>Recently viewed</h2>
              <p>Pick up where you left off.</p>
            </div>
            <div className="listings-grid">
              {recent.map((listing) => (
                <ListingCard key={listing._id} listing={listing} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container steps">
          <article>
            <span className="step-num">01</span>
            <h3>Search with real filters</h3>
            <p>City, rent, size, stay length, pets, internet and municipal registration.</p>
          </article>
          <article>
            <span className="step-num">02</span>
            <h3>Introduce yourself</h3>
            <p>A short profile helps landlords reply faster. Save favourites and searches.</p>
          </article>
          <article>
            <span className="step-num">03</span>
            <h3>Message and view</h3>
            <p>Request a viewing in the inbox, then agree the details with the landlord.</p>
          </article>
        </div>
        <div className="container safety-banner">
          <div>
            <h2>Look before you pay</h2>
            <p>Never transfer a deposit before you have seen the home, in person or on a live call.</p>
          </div>
          <Link to="/safety" className="btn btn-navy">
            Safety tips
          </Link>
        </div>
      </section>
    </main>
  );
}
