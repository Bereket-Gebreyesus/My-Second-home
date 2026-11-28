import { Link } from 'react-router-dom';
import './Content.css';

const TIPS = [
  {
    title: 'See the home first',
    text: 'Visit in person or ask for a live video walkthrough. Photos alone are not enough.',
  },
  {
    title: 'Do not pay a stranger upfront',
    text: 'A deposit request before any viewing is a common scam pattern. Walk away.',
  },
  {
    title: 'Keep the conversation here',
    text: 'Messaging inside My Second Home leaves a record tied to the listing and the account.',
  },
  {
    title: 'Check registration',
    text: 'If you need municipal registration, confirm it is allowed before you commit. The listing filter marks homes that say yes.',
  },
  {
    title: 'Meet shared houses carefully',
    text: 'Ask who already lives there, how bills are split, and what the house rules actually are.',
  },
  {
    title: 'Trust a too-good price',
    text: 'A city-centre room far below nearby listings deserves extra questions, not a faster payment.',
  },
];

export default function Safety() {
  return (
    <main>
      <div className="container page-intro">
        <p className="eyebrow">Safety</p>
        <h1>Your safety comes before a quick move-in.</h1>
        <p>
          The Netherlands has a tight rental market, and that pressure is exactly what scammers use.
          Slow down on the payment step.
        </p>
      </div>
      <section className="section">
        <div className="container content-grid">
          {TIPS.map((tip) => (
            <article key={tip.title} className="content-card">
              <h2>{tip.title}</h2>
              <p>{tip.text}</p>
            </article>
          ))}
        </div>
        <div className="container content-actions">
          <Link to="/search" className="btn btn-navy">
            Browse homes
          </Link>
          <Link to="/how-it-works" className="btn btn-secondary">
            How it works
          </Link>
        </div>
      </section>
    </main>
  );
}
