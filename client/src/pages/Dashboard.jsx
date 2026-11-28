import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import ListingCard from '../components/ListingCard';
import { api, formatRent } from '../api';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const [tab, setTab] = useState('favourites');
  const [favourites, setFavourites] = useState([]);
  const [mine, setMine] = useState([]);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    if (!user) return;
    setBusy(true);
    Promise.all([api.getFavorites(), api.getMine()])
      .then(([fav, my]) => {
        setFavourites(fav.items || []);
        setMine(my.items || []);
      })
      .catch(() => {})
      .finally(() => setBusy(false));
  }, [user]);

  if (loading) return <main className="container empty">Loading…</main>;
  if (!user) return <Navigate to="/login?next=/dashboard" replace />;

  const removeListing = async (id) => {
    if (!confirm('Delete this listing?')) return;
    await api.deleteListing(id);
    setMine((items) => items.filter((i) => i._id !== id));
  };

  return (
    <main className="dashboard">
      <div className="container">
        <header className="dash-head">
          <div>
            <h1>Hi, {user.name.split(' ')[0]}</h1>
            <p>Manage your favourites, adverts and messages.</p>
          </div>
          <div className="dash-actions">
            <Link to="/profile" className="btn btn-secondary">
              Edit profile
            </Link>
            <Link to="/place-advert" className="btn btn-primary">
              Place advert
            </Link>
          </div>
        </header>

        <div className="dash-tabs">
          <button
            type="button"
            className={tab === 'favourites' ? 'active' : ''}
            onClick={() => setTab('favourites')}
          >
            Favourites ({favourites.length})
          </button>
          <button
            type="button"
            className={tab === 'adverts' ? 'active' : ''}
            onClick={() => setTab('adverts')}
          >
            My adverts ({mine.length})
          </button>
        </div>

        {busy ? (
          <div className="empty">Loading…</div>
        ) : tab === 'favourites' ? (
          favourites.length ? (
            <div className="listings-grid">
              {favourites.map((l) => (
                <ListingCard key={l._id} listing={l} />
              ))}
            </div>
          ) : (
            <div className="empty">
              No favourites yet. <Link to="/search">Browse homes</Link>
            </div>
          )
        ) : mine.length ? (
          <div className="mine-list">
            {mine.map((l) => (
              <article key={l._id} className="mine-row">
                <img src={l.images?.[0]} alt="" />
                <div>
                  <Link to={`/listings/${l._id}`}>
                    <h3>{l.title}</h3>
                  </Link>
                  <p>
                    {formatRent(l.rent)} · {l.city} · <span className="badge">{l.status}</span>
                  </p>
                </div>
                <div className="mine-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      api
                        .updateListing(l._id, {
                          status: l.status === 'active' ? 'rented' : 'active',
                        })
                        .then((res) =>
                          setMine((items) =>
                            items.map((i) => (i._id === l._id ? res.listing : i))
                          )
                        )
                    }
                  >
                    Mark {l.status === 'active' ? 'rented' : 'active'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => removeListing(l._id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty">
            You have no adverts. <Link to="/place-advert">Place one for free</Link>
          </div>
        )}
      </div>
    </main>
  );
}
