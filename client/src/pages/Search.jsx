import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ListingCard from '../components/ListingCard';
import SearchBar from '../components/SearchBar';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import './Search.css';

export default function Search() {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState({ items: [], total: 0, pages: 1, page: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savedNote, setSavedNote] = useState('');

  const query = useMemo(
    () => ({
      city: params.get('city') || '',
      propertyType: params.get('propertyType') || '',
      maxRent: params.get('maxRent') || '',
      minSize: params.get('minSize') || '',
      furnished: params.get('furnished') || '',
      rentalTerm: params.get('rentalTerm') || '',
      suitableFor: params.get('suitableFor') || '',
      pets: params.get('pets') || '',
      registration: params.get('registration') || '',
      internet: params.get('internet') || '',
      genderPreference: params.get('genderPreference') || '',
      sort: params.get('sort') || 'newest',
      page: params.get('page') || '1',
      q: params.get('q') || '',
    }),
    [params]
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    api
      .getListings(query)
      .then((res) => {
        if (!cancelled) setData(res);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [query]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'all' || value === 'false') next.delete(key);
    else next.set(key, value);
    if (key !== 'page') next.delete('page');
    setParams(next);
  };

  const saveThisSearch = async () => {
    if (!user) {
      window.location.href = '/login?next=/search';
      return;
    }
    const filters = { ...query };
    delete filters.page;
    delete filters.sort;
    try {
      await api.saveSearch({ query: filters });
      setSavedNote('Search saved to your profile.');
    } catch (err) {
      setSavedNote(err.message);
    }
  };

  return (
    <main className="search-page">
      <div className="container">
        <div className="search-top">
          <h1>
            {query.city ? `Homes in ${query.city}` : 'Rooms, studios & apartments'}
          </h1>
          <p>{loading ? 'Searching…' : `${data.total} homes available`}</p>
          <SearchBar initial={query} compact />
        </div>

        <div className="search-layout">
          <aside className="filters">
            <h2>Filters</h2>
            <div className="field">
              <label htmlFor="sort">Sort by</label>
              <select
                id="sort"
                value={query.sort}
                onChange={(e) => update('sort', e.target.value)}
              >
                <option value="newest">Newest</option>
                <option value="price_asc">Price: low to high</option>
                <option value="price_desc">Price: high to low</option>
                <option value="size_desc">Largest first</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="type-f">Property type</label>
              <select
                id="type-f"
                value={query.propertyType || 'all'}
                onChange={(e) => update('propertyType', e.target.value)}
              >
                <option value="all">All types</option>
                <option value="room">Room</option>
                <option value="studio">Studio</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="max-f">Max rent (€)</label>
              <input
                id="max-f"
                type="number"
                value={query.maxRent}
                placeholder="e.g. 900"
                onChange={(e) => update('maxRent', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="size-f">Min size (m²)</label>
              <input
                id="size-f"
                type="number"
                value={query.minSize}
                placeholder="e.g. 15"
                onChange={(e) => update('minSize', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="term-f">Stay</label>
              <select
                id="term-f"
                value={query.rentalTerm || 'all'}
                onChange={(e) => update('rentalTerm', e.target.value)}
              >
                <option value="all">Any length</option>
                <option value="short">Short stay</option>
                <option value="long">Long stay</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="who-f">Suitable for</label>
              <select
                id="who-f"
                value={query.suitableFor || ''}
                onChange={(e) => update('suitableFor', e.target.value)}
              >
                <option value="">Anyone</option>
                <option value="students">Students</option>
                <option value="expats">Expats</option>
                <option value="professionals">Professionals</option>
                <option value="couples">Couples</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="q-f">Keyword</label>
              <input
                id="q-f"
                value={query.q}
                placeholder="Neighbourhood, canal…"
                onChange={(e) => update('q', e.target.value)}
              />
            </div>
            <label className="check">
              <input
                type="checkbox"
                checked={query.furnished === 'true'}
                onChange={(e) => update('furnished', e.target.checked ? 'true' : '')}
              />
              Furnished only
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={query.registration === 'true'}
                onChange={(e) => update('registration', e.target.checked ? 'true' : '')}
              />
              Registration possible
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={query.pets === 'true'}
                onChange={(e) => update('pets', e.target.checked ? 'true' : '')}
              />
              Pets allowed
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={query.internet === 'true'}
                onChange={(e) => update('internet', e.target.checked ? 'true' : '')}
              />
              Internet included
            </label>
            <button type="button" className="btn btn-secondary btn-sm" onClick={saveThisSearch}>
              Save this search
            </button>
            {savedNote && <p className="save-note">{savedNote}</p>}
          </aside>

          <section>
            {error && <div className="alert">{error}</div>}
            {loading ? (
              <div className="empty">Loading listings…</div>
            ) : data.items.length ? (
              <>
                <div className="listings-grid">
                  {data.items.map((l) => (
                    <ListingCard key={l._id} listing={l} />
                  ))}
                </div>
                {data.pages > 1 && (
                  <div className="pager">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={data.page <= 1}
                      onClick={() => update('page', String(data.page - 1))}
                    >
                      Previous
                    </button>
                    <span>
                      Page {data.page} of {data.pages}
                    </span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={data.page >= data.pages}
                      onClick={() => update('page', String(data.page + 1))}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="empty">No homes match these filters. Try widening your search.</div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
