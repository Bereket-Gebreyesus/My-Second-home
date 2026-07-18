import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, formatDate, formatRent, propertyLabel } from '../api';
import { useAuth } from '../context/AuthContext';
import './ListingDetail.css';

export default function ListingDetail() {
  const { id } = useParams();
  const { user, toggleFavorite } = useAuth();
  const [listing, setListing] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [subject, setSubject] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    api
      .getListing(id)
      .then((d) => {
        setListing(d.listing);
        setSubject(`Interest in: ${d.listing.title}`);
      })
      .catch((err) => setError(err.message));
  }, [id]);

  const fav = user?.favorites?.some((f) => String(f) === String(id));

  const send = async (e) => {
    e.preventDefault();
    if (!user) {
      window.location.href = `/login?next=/listings/${id}`;
      return;
    }
    setSending(true);
    setStatus('');
    try {
      await api.sendMessage({ listingId: id, body: msg, subject });
      setMsg('');
      setStatus('Message sent to the landlord.');
    } catch (err) {
      setStatus(err.message);
    } finally {
      setSending(false);
    }
  };

  if (error) {
    return (
      <main className="container detail-page">
        <div className="alert">{error}</div>
        <Link to="/search">Back to search</Link>
      </main>
    );
  }

  if (!listing) {
    return <main className="container detail-page empty">Loading listing…</main>;
  }

  const images = listing.images?.length
    ? listing.images
    : ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200'];

  return (
    <main className="detail-page">
      <div className="container">
        <Link to="/search" className="back-link">
          ← Back to results
        </Link>

        <div className="detail-gallery">
          <img src={images[activeImg]} alt={listing.title} className="detail-hero-img" />
          {images.length > 1 && (
            <div className="thumbs">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  className={i === activeImg ? 'active' : ''}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-layout">
          <section>
            <div className="detail-head">
              <span className="badge">{propertyLabel(listing.propertyType)}</span>
              <h1>{listing.title}</h1>
              <p className="detail-loc">
                {listing.city}
                {listing.neighborhood ? ` · ${listing.neighborhood}` : ''}
                {listing.postalCode ? ` · ${listing.postalCode}` : ''}
              </p>
            </div>

            <div className="detail-stats">
              <div>
                <strong>{formatRent(listing.rent)}</strong>
                <span>per month</span>
              </div>
              <div>
                <strong>{listing.size} m²</strong>
                <span>living space</span>
              </div>
              <div>
                <strong>{listing.rooms}</strong>
                <span>{listing.rooms === 1 ? 'room' : 'rooms'}</span>
              </div>
              <div>
                <strong>{listing.furnished ? 'Yes' : 'No'}</strong>
                <span>furnished</span>
              </div>
            </div>

            <div className="detail-block">
              <h2>Description</h2>
              <p>{listing.description}</p>
            </div>

            {!!listing.amenities?.length && (
              <div className="detail-block">
                <h2>Amenities</h2>
                <ul className="amenity-list">
                  {listing.amenities.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="detail-block">
              <h2>Costs & availability</h2>
              <dl className="cost-list">
                <div>
                  <dt>Deposit</dt>
                  <dd>{formatRent(listing.deposit || 0)}</dd>
                </div>
                <div>
                  <dt>Utilities</dt>
                  <dd>{listing.utilities ? `${formatRent(listing.utilities)} / month` : 'Not specified'}</dd>
                </div>
                <div>
                  <dt>Available from</dt>
                  <dd>{formatDate(listing.availableFrom)}</dd>
                </div>
                <div>
                  <dt>Gender preference</dt>
                  <dd style={{ textTransform: 'capitalize' }}>{listing.genderPreference}</dd>
                </div>
              </dl>
            </div>
          </section>

          <aside className="contact-panel">
            <p className="contact-price">
              {formatRent(listing.rent)}
              <span>/month</span>
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-block"
              onClick={() => (user ? toggleFavorite(listing._id) : (window.location.href = '/login'))}
            >
              {fav ? 'Saved to favourites' : 'Save to favourites'}
            </button>

            <div className="landlord-box">
              <p className="landlord-label">Listed by</p>
              <p className="landlord-name">{listing.landlord?.name || 'Landlord'}</p>
              {listing.landlord?.bio && <p className="landlord-bio">{listing.landlord.bio}</p>}
            </div>

            <form onSubmit={send} className="contact-form">
              <h3>Contact landlord</h3>
              {!user && (
                <p className="login-hint">
                  <Link to={`/login?next=/listings/${id}`}>Log in</Link> to send a message.
                </p>
              )}
              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Introduce yourself and ask about a viewing…"
                  required
                />
              </div>
              {status && (
                <div className={`alert ${status.includes('sent') ? 'alert-success' : ''}`}>
                  {status}
                </div>
              )}
              <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
                {sending ? 'Sending…' : 'Send message'}
              </button>
            </form>
          </aside>
        </div>
      </div>
    </main>
  );
}
