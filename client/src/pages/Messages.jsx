import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { api, formatDate, formatRent } from '../api';
import { useAuth } from '../context/AuthContext';
import './Messages.css';

export default function Messages() {
  const { user, loading } = useAuth();
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    if (!user) return;
    api
      .getMessages()
      .then((d) => setMessages(d.messages || []))
      .catch(() => {})
      .finally(() => setBusy(false));
  }, [user]);

  if (loading) return <main className="container empty">Loading…</main>;
  if (!user) return <Navigate to="/login?next=/messages" replace />;

  const mark = async (id) => {
    await api.markRead(id);
    setMessages((list) => list.map((m) => (m._id === id ? { ...m, read: true } : m)));
  };

  return (
    <main className="messages-page">
      <div className="container">
        <h1>Messages</h1>
        <p className="messages-sub">Conversations with landlords and seekers.</p>

        {busy ? (
          <div className="empty">Loading…</div>
        ) : messages.length ? (
          <div className="message-list">
            {messages.map((m) => {
              const incoming = String(m.to._id || m.to) === String(user.id);
              const other = incoming ? m.from : m.to;
              return (
                <article
                  key={m._id}
                  className={`message-row ${incoming && !m.read ? 'unread' : ''}`}
                  onClick={() => incoming && !m.read && mark(m._id)}
                >
                  {m.listing?.images?.[0] && (
                    <img src={m.listing.images[0]} alt="" />
                  )}
                  <div className="message-body">
                    <div className="message-meta">
                      <strong>{other?.name || 'User'}</strong>
                      <span>{formatDate(m.createdAt)}</span>
                    </div>
                    <p className="message-subject">{m.subject}</p>
                    <p className="message-text">{m.body}</p>
                    {m.listing && (
                      <Link to={`/listings/${m.listing._id}`} className="message-listing">
                        {m.listing.title} · {formatRent(m.listing.rent)} · {m.listing.city}
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty">
            No messages yet. <Link to="/search">Find a home</Link> and contact a landlord.
          </div>
        )}
      </div>
    </main>
  );
}
