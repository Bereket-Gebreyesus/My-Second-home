import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './SearchBar.css';

const TYPES = [
  { value: 'all', label: 'All types' },
  { value: 'room', label: 'Room' },
  { value: 'studio', label: 'Studio' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'house', label: 'House' },
];

export default function SearchBar({ initial = {}, compact = false }) {
  const navigate = useNavigate();
  const [city, setCity] = useState(initial.city || '');
  const [propertyType, setPropertyType] = useState(initial.propertyType || 'all');
  const [maxRent, setMaxRent] = useState(initial.maxRent || '');
  const [minSize, setMinSize] = useState(initial.minSize || '');

  const onSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city.trim()) params.set('city', city.trim());
    if (propertyType && propertyType !== 'all') params.set('propertyType', propertyType);
    if (maxRent) params.set('maxRent', maxRent);
    if (minSize) params.set('minSize', minSize);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <form className={`search-bar ${compact ? 'is-compact' : ''}`} onSubmit={onSubmit}>
      <div className="search-field grow">
        <label htmlFor="city">City or area</label>
        <input
          id="city"
          placeholder="e.g. Amsterdam, Utrecht…"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>
      <div className="search-field">
        <label htmlFor="type">Property type</label>
        <select id="type" value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
          {TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <div className="search-field">
        <label htmlFor="rent">Max rent (€)</label>
        <input
          id="rent"
          type="number"
          min="0"
          placeholder="Any"
          value={maxRent}
          onChange={(e) => setMaxRent(e.target.value)}
        />
      </div>
      <div className="search-field">
        <label htmlFor="size">Min size (m²)</label>
        <input
          id="size"
          type="number"
          min="0"
          placeholder="Any"
          value={minSize}
          onChange={(e) => setMinSize(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary search-submit">
        Search
      </button>
    </form>
  );
}
