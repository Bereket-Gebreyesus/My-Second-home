import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import './PlaceAdvert.css';

const AMENITIES = [
  'WiFi',
  'Furnished',
  'Private bathroom',
  'Shared kitchen',
  'Washing machine',
  'Bike storage',
  'Balcony',
  'Garden',
  'Parking',
  'Heating',
];

const empty = {
  title: '',
  description: '',
  propertyType: 'room',
  city: '',
  neighborhood: '',
  postalCode: '',
  rent: '',
  deposit: '',
  utilities: '',
  size: '',
  rooms: '1',
  furnished: true,
  genderPreference: 'any',
  amenities: [],
  images: '',
};

export default function PlaceAdvert() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  if (loading) return <main className="container empty">Loading…</main>;
  if (!user) return <Navigate to="/login?next=/place-advert" replace />;

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const toggleAmenity = (a) => {
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(a)
        ? f.amenities.filter((x) => x !== a)
        : [...f.amenities, a],
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const images = form.images
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const { listing } = await api.createListing({
        ...form,
        rent: Number(form.rent),
        deposit: Number(form.deposit || 0),
        utilities: Number(form.utilities || 0),
        size: Number(form.size),
        rooms: Number(form.rooms),
        images,
      });
      navigate(`/listings/${listing._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="place-page">
      <div className="container">
        <header className="place-head">
          <h1>Place an advert</h1>
          <p>Advertise your room, studio or apartment for free and reach seekers across the Netherlands.</p>
        </header>

        <form className="place-form" onSubmit={onSubmit}>
          {error && <div className="alert">{error}</div>}

          <div className="field">
            <label htmlFor="title">Title</label>
            <input id="title" value={form.title} onChange={set('title')} required placeholder="e.g. Bright room near Vondelpark" />
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              rows={5}
              value={form.description}
              onChange={set('description')}
              required
              placeholder="Describe the home, housemates, neighbourhood…"
            />
          </div>

          <div className="place-grid">
            <div className="field">
              <label htmlFor="propertyType">Property type</label>
              <select id="propertyType" value={form.propertyType} onChange={set('propertyType')}>
                <option value="room">Room</option>
                <option value="studio">Studio</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="city">City</label>
              <input id="city" value={form.city} onChange={set('city')} required />
            </div>
            <div className="field">
              <label htmlFor="neighborhood">Neighbourhood</label>
              <input id="neighborhood" value={form.neighborhood} onChange={set('neighborhood')} />
            </div>
            <div className="field">
              <label htmlFor="postalCode">Postal code</label>
              <input id="postalCode" value={form.postalCode} onChange={set('postalCode')} />
            </div>
            <div className="field">
              <label htmlFor="rent">Rent (€ / month)</label>
              <input id="rent" type="number" min="0" value={form.rent} onChange={set('rent')} required />
            </div>
            <div className="field">
              <label htmlFor="deposit">Deposit (€)</label>
              <input id="deposit" type="number" min="0" value={form.deposit} onChange={set('deposit')} />
            </div>
            <div className="field">
              <label htmlFor="utilities">Utilities (€ / month)</label>
              <input id="utilities" type="number" min="0" value={form.utilities} onChange={set('utilities')} />
            </div>
            <div className="field">
              <label htmlFor="size">Size (m²)</label>
              <input id="size" type="number" min="1" value={form.size} onChange={set('size')} required />
            </div>
            <div className="field">
              <label htmlFor="rooms">Rooms</label>
              <input id="rooms" type="number" min="1" value={form.rooms} onChange={set('rooms')} />
            </div>
            <div className="field">
              <label htmlFor="genderPreference">Gender preference</label>
              <select
                id="genderPreference"
                value={form.genderPreference}
                onChange={set('genderPreference')}
              >
                <option value="any">Any</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>
          </div>

          <label className="check">
            <input type="checkbox" checked={form.furnished} onChange={set('furnished')} />
            Furnished
          </label>

          <fieldset className="amenities">
            <legend>Amenities</legend>
            <div className="amenity-picks">
              {AMENITIES.map((a) => (
                <label key={a}>
                  <input
                    type="checkbox"
                    checked={form.amenities.includes(a)}
                    onChange={() => toggleAmenity(a)}
                  />
                  {a}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="images">Image URLs (one per line, optional)</label>
            <textarea
              id="images"
              rows={3}
              value={form.images}
              onChange={set('images')}
              placeholder="https://…"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Publishing…' : 'Publish advert'}
          </button>
        </form>
      </div>
    </main>
  );
}
