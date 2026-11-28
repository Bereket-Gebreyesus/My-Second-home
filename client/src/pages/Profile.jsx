import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import './Content.css';

export default function Profile() {
  const { user, loading, refresh } = useAuth();
  const [form, setForm] = useState(null);
  const [searches, setSearches] = useState([]);
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm({
      name: user.name || '',
      phone: user.phone || '',
      city: user.city || '',
      occupation: user.occupation || '',
      age: user.age || '',
      languages: (user.languages || []).join(', '),
      bio: user.bio || '',
      lookingFor: user.lookingFor || '',
    });
    api
      .getSavedSearches()
      .then((data) => setSearches(data.searches || []))
      .catch(() => setSearches([]));
  }, [user]);

  if (loading) return <main className="container empty">Loading…</main>;
  if (!user) return <Navigate to="/login?next=/profile" replace />;
  if (!form) return null;

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setStatus('');
    try {
      await api.updateMe(form);
      await refresh();
      setStatus('Profile saved. Landlords see this when you get in touch.');
    } catch (err) {
      setStatus(err.message);
    } finally {
      setSaving(false);
    }
  };

  const removeSearch = async (id) => {
    await api.deleteSearch(id);
    setSearches((items) => items.filter((item) => item._id !== id));
  };

  return (
    <main>
      <div className="container page-intro">
        <p className="eyebrow">Your profile</p>
        <h1>Introduce yourself.</h1>
        <p>A clear profile is the difference between a reply and a listing that stays quiet.</p>
      </div>
      <section className="section">
        <div className="container">
          <form className="profile-form" onSubmit={onSubmit}>
            {status && (
              <div className={`alert ${status.includes('saved') ? 'alert-success' : ''}`}>{status}</div>
            )}
            <div className="profile-grid">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" value={form.name} onChange={set('name')} required />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" value={form.phone} onChange={set('phone')} />
              </div>
              <div className="field">
                <label htmlFor="city">City you want</label>
                <input id="city" value={form.city} onChange={set('city')} />
              </div>
              <div className="field">
                <label htmlFor="occupation">Occupation</label>
                <input
                  id="occupation"
                  value={form.occupation}
                  onChange={set('occupation')}
                  placeholder="Student, designer, nurse…"
                />
              </div>
              <div className="field">
                <label htmlFor="age">Age</label>
                <input id="age" type="number" min="18" value={form.age} onChange={set('age')} />
              </div>
              <div className="field">
                <label htmlFor="languages">Languages</label>
                <input
                  id="languages"
                  value={form.languages}
                  onChange={set('languages')}
                  placeholder="English, Dutch"
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="bio">About you</label>
              <textarea id="bio" rows={3} value={form.bio} onChange={set('bio')} />
            </div>
            <div className="field">
              <label htmlFor="lookingFor">What you are looking for</label>
              <textarea id="lookingFor" rows={3} value={form.lookingFor} onChange={set('lookingFor')} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save profile'}
            </button>
          </form>

          <h2 className="section-title">Saved searches</h2>
          {searches.length ? (
            <ul className="saved-list">
              {searches.map((search) => {
                const params = new URLSearchParams(
                  Object.entries(search.query || {}).filter(([, value]) => value)
                );
                return (
                  <li key={search._id}>
                    <Link to={`/search?${params.toString()}`}>{search.label}</Link>
                    <button type="button" onClick={() => removeSearch(search._id)}>
                      Remove
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="empty">
              No saved searches yet. Use “Save this search” on the <Link to="/search">results page</Link>.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
