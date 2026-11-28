import { Link } from 'react-router-dom';
import { formatRent, propertyLabel, termLabel } from '../api';
import { useAuth } from '../context/AuthContext';
import './ListingCard.css';

export default function ListingCard({ listing }) {
  const { user, toggleFavorite } = useAuth();
  const fav = user?.favorites?.some((f) => String(f) === String(listing._id));

  const onFav = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      window.location.href = '/login';
      return;
    }
    await toggleFavorite(listing._id);
  };

  return (
    <Link to={`/listings/${listing._id}`} className="listing-card">
      <div className="listing-media">
        <img
          src={
            listing.images?.[0] ||
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'
          }
          alt={listing.title}
          loading="lazy"
        />
        <span className="badge listing-type">{propertyLabel(listing.propertyType)}</span>
        <span className="listing-price-chip">
          {formatRent(listing.rent)}
          <small>/mo</small>
        </span>
        <button
          type="button"
          className={`fav-btn ${fav ? 'is-fav' : ''}`}
          aria-label={fav ? 'Remove from favourites' : 'Save to favourites'}
          onClick={onFav}
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill={fav ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
        </button>
      </div>
      <div className="listing-body">
        <h3>{listing.title}</h3>
        <p className="listing-meta">
          {listing.city}
          {listing.neighborhood ? ` · ${listing.neighborhood}` : ''}
        </p>
        <div className="listing-chips">
          <span>{listing.size} m²</span>
          {listing.furnished && <span>Furnished</span>}
          {termLabel(listing.rentalTerm) && <span>{termLabel(listing.rentalTerm)}</span>}
          {listing.registrationAllowed && <span>Registration</span>}
        </div>
      </div>
    </Link>
  );
}
