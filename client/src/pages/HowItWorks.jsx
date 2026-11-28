import { Link } from 'react-router-dom';
import './Content.css';

const STEPS = [
  {
    title: 'Search like a local',
    text: 'Filter by city, rent, size, furnished, stay length, pets, internet and whether you can register at the address.',
  },
  {
    title: 'Show who you are',
    text: 'A short profile — occupation, languages and what you are looking for — gives landlords a reason to reply.',
  },
  {
    title: 'Save what you like',
    text: 'Heart listings and save a search so you can come back to the same filters.',
  },
  {
    title: 'Message in one inbox',
    text: 'Request a viewing, ask about housemates, and keep the conversation on the listing.',
  },
  {
    title: 'Landlords publish for free',
    text: 'Upload photos, set house rules, and mark the advert rented when someone moves in.',
  },
  {
    title: 'Meet before you pay',
    text: 'Agree a viewing first. Deposits belong after you have seen the home and checked who you are paying.',
  },
];

export default function HowItWorks() {
  return (
    <main>
      <div className="container page-intro">
        <p className="eyebrow">How it works</p>
        <h1>From first search to a viewing.</h1>
        <p>
          My Second Home is a direct marketplace. There is no bidding wall between you and the
          person who listed the room.
        </p>
      </div>
      <section className="section">
        <div className="container content-grid">
          {STEPS.map((step, index) => (
            <article key={step.title} className="content-card">
              <span>0{index + 1}</span>
              <h2>{step.title}</h2>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <div className="container content-actions">
          <Link to="/search" className="btn btn-primary">
            Start searching
          </Link>
          <Link to="/place-advert" className="btn btn-secondary">
            Place an advert
          </Link>
        </div>
      </section>
    </main>
  );
}
