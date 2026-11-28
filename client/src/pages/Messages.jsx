import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { api, formatDate, formatRent } from '../api';
import { useAuth } from '../context/AuthContext';
import './Messages.css';

function otherPerson(message, userId) {
  const fromId = String(message.from?._id || message.from);
  return fromId === String(userId) ? message.to : message.from;
}

export default function Messages() {
  const { user, loading } = useAuth();
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(true);
  const [activeKey, setActiveKey] = useState('');
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const load = () =>
    api
      .getMessages()
      .then((data) => setMessages(data.messages || []))
      .catch((err) => setError(err.message))
      .finally(() => setBusy(false));

  useEffect(() => {
    if (!user) return;
    load();
  }, [user]);

  const threads = useMemo(() => {
    const map = new Map();
    messages.forEach((message) => {
      const other = otherPerson(message, user?.id);
      const key = `${message.listing?._id || 'listing'}-${other?._id || 'user'}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(message);
    });
    return [...map.entries()].map(([key, items]) => ({
      key,
      items: [...items].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    }));
  }, [messages, user]);

  useEffect(() => {
    if (!activeKey && threads[0]) setActiveKey(threads[0].key);
  }, [threads, activeKey]);

  if (loading) return <main className="container empty">Loading…</main>;
  if (!user) return <Navigate to="/login?next=/messages" replace />;

  const active = threads.find((thread) => thread.key === activeKey) || threads[0];

  const openThread = async (thread) => {
    setActiveKey(thread.key);
    const unread = thread.items.filter(
      (message) => !message.read && String(message.to?._id || message.to) === String(user.id)
    );
    await Promise.all(unread.map((message) => api.markRead(message._id).catch(() => {})));
    if (unread.length) {
      setMessages((list) =>
        list.map((message) =>
          unread.some((item) => item._id === message._id) ? { ...message, read: true } : message
        )
      );
    }
  };

  const sendReply = async (event) => {
    event.preventDefault();
    if (!active || !reply.trim()) return;
    const latest = active.items[active.items.length - 1];
    const other = otherPerson(latest, user.id);
    const landlordId = String(latest.listing?.landlord?._id || latest.listing?.landlord || '');
    const iAmLandlord = landlordId === String(user.id);
    setSending(true);
    setError('');
    try {
      const payload = {
        listingId: latest.listing?._id,
        body: reply.trim(),
        subject: latest.subject,
      };
      if (iAmLandlord) payload.toUserId = other?._id;
      await api.sendMessage(payload);
      setReply('');
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="messages-page">
      <div className="container">
        <div className="page-intro">
          <p className="eyebrow">Inbox</p>
          <h1>Messages</h1>
          <p>Conversations stay attached to the listing, so a viewing request does not get lost.</p>
        </div>

        {error && <div className="alert">{error}</div>}

        {busy ? (
          <div className="empty">Loading…</div>
        ) : threads.length ? (
          <div className="inbox">
            <aside className="thread-list">
              {threads.map((thread) => {
                const latest = thread.items[thread.items.length - 1];
                const other = otherPerson(latest, user.id);
                const unread = thread.items.some(
                  (message) => !message.read && String(message.to?._id || message.to) === String(user.id)
                );
                return (
                  <button
                    key={thread.key}
                    type="button"
                    className={`${thread.key === active?.key ? 'is-active' : ''} ${unread ? 'is-unread' : ''}`}
                    onClick={() => openThread(thread)}
                  >
                    <strong>{other?.name || 'User'}</strong>
                    <span>{latest.listing?.title}</span>
                  </button>
                );
              })}
            </aside>

            {active && (
              <section className="thread">
                <header>
                  <div>
                    <h2>{otherPerson(active.items[0], user.id)?.name}</h2>
                    {active.items[0].listing && (
                      <Link to={`/listings/${active.items[0].listing._id}`}>
                        {active.items[0].listing.title} · {formatRent(active.items[0].listing.rent)} ·{' '}
                        {active.items[0].listing.city}
                      </Link>
                    )}
                  </div>
                </header>
                <div className="thread-log">
                  {active.items.map((message) => {
                    const mine = String(message.from?._id || message.from) === String(user.id);
                    return (
                      <article key={message._id} className={mine ? 'mine' : ''}>
                        <p>{message.body}</p>
                        <time>{formatDate(message.createdAt)}</time>
                      </article>
                    );
                  })}
                </div>
                <form onSubmit={sendReply} className="thread-reply">
                  <textarea
                    rows={3}
                    value={reply}
                    onChange={(event) => setReply(event.target.value)}
                    placeholder="Write a reply…"
                    required
                  />
                  <button type="submit" className="btn btn-primary" disabled={sending}>
                    {sending ? 'Sending…' : 'Reply'}
                  </button>
                </form>
              </section>
            )}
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
