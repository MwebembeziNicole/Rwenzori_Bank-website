import './Hero.css';

const quickLinks = [
  { label: 'Open an account', href: '#open-account' },
  { label: 'Personal banking', href: '#personal' },
  { label: 'Business banking', href: '#business' },
  { label: 'Loans', href: '#loans' },
];

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__container">
        <div className="hero__content">
          <h1>A savings account you can run from your phone</h1>
          <p>
            Open a Jenga Savings account with UGX 20,000. Move money to and
            from mobile money, and pay school fees without going to a branch.
          </p>
          <div className="hero__actions">
            <a href="#open-account" className="hero__button">Open an account</a>
            <a href="#services" className="hero__link">See all accounts</a>
          </div>
        </div>

        <img
          className="hero__image"
          src="/images/coffe.jpg"
          alt="A farmer smiling at her phone while holding a harvest basket"
        />
      </div>

      <nav className="hero__quick" aria-label="Quick links">
        <ul>
          {quickLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

export default Hero;