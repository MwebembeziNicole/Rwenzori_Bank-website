import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubscribe = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    setMessage(
      'Thank you for subscribing! This is a portfolio demonstration.'
    );

    setEmail('');
  };

  const footerGroups = [
    {
      title: 'PRODUCTS',
      links: [
        ['Personal accounts', '/personal-banking'],
        ['Business banking', '/business-banking'],
        ['Agri loans', '/loans'],
        ['School fees accounts', '/personal-banking'],
        ['Diaspora banking', '/personal-banking'],
      ],
    },
    {
      title: 'DIGITAL',
      links: [
        ['RCB Mobile', '/digital-banking'],
        ['Internet banking', '/internet-banking'],
        ['*270# USSD', '/digital-banking'],
        ['Agent banking', '/services'],
      ],
    },
    {
      title: 'ABOUT US',
      links: [
        ['Who we are', '/about'],
        ['Leadership', '/about'],
        ['Careers', '/careers'],
        ['Branch locator', '/branches'],
      ],
    },
    {
      title: 'HELP',
      links: [
        ['FAQs', '/faqs'],
        ['Tariff guide', '/tariffs'],
        ['Report fraud', '/contact'],
        ['Complaints', '/contact'],
        ['Contact us', '/contact'],
      ],
    },
  ];

  const branches = [
    'Fort Portal',
    'Kasese',
    'Kampala',
    'Mbarara',
    'Hoima',
    'Gulu',
  ];

  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        {/* Top section */}
        <div className="footer-top">

          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img
                src="/images/logo.png"
                alt="Rwenzori Commercial Bank"
              />
            </Link>

            <p className="footer-tagline">
              Reach higher. Bank closer.
            </p>

            <p className="footer-brand-description">
              Banking closer to the people, businesses and communities
              that make Uganda grow.
            </p>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h3>Stay connected.</h3>

            <p>
              Get the latest banking updates and community stories
              from Rwenzori Commercial Bank.
            </p>

            <form
              className="footer-newsletter-form"
              onSubmit={handleSubscribe}
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>

              <input
                id="footer-email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage('');
                }}
                required
              />

              <button type="submit">
                Subscribe
              </button>
            </form>

            {message && (
              <p className="footer-success-message" role="status">
                {message}
              </p>
            )}

            <span className="footer-newsletter-note">
              This subscription form is a demonstration.
            </span>
          </div>

        </div>

        {/* Footer links */}
        <div className="footer-links">

          {footerGroups.map((group) => (
            <div className="footer-column" key={group.title}>
              <h4>{group.title}</h4>

              <ul>
                {group.links.map(([label, path]) => (
                  <li key={label}>
                    <Link to={path}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Branches */}
          <div className="footer-column">
            <h4>BRANCHES</h4>

            <ul>
              {branches.map((branch) => (
                <li key={branch}>
                  <span>{branch}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Contact information */}
        <div className="footer-contact-strip">

          <div className="footer-contact-item">
            <span className="footer-contact-label">CALL US</span>
            <a href="tel:0800270270">0800 270 270</a>
            <small>Toll-free</small>
          </div>

          <div className="footer-contact-item">
            <span className="footer-contact-label">EMAIL US</span>
            <a href="mailto:hello@rwenzoribank.example">
              hello@rwenzoribank.example
            </a>
          </div>

          <div className="footer-contact-item">
            <span className="footer-contact-label">VISIT US</span>
            <span>Fort Portal, Uganda</span>
          </div>

        </div>

        {/* Bottom section */}
        <div className="footer-bottom">

          <p className="footer-copyright">
            © 2026 Rwenzori Commercial Bank. All rights reserved.
            <span>
              A fictional bank created for a portfolio project.
            </span>
          </p>

          <div className="footer-legal-links">
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>

          {/* Social media */}
          <div className="footer-socials" aria-label="Social media">

            <a
              href="https://facebook.com"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              f
            </a>

            <a
              href="https://x.com"
              aria-label="X"
              target="_blank"
              rel="noopener noreferrer"
            >
              𝕏
            </a>

            <a
              href="https://instagram.com"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              ◎
            </a>

            <a
              href="https://linkedin.com"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              in
            </a>

            <a
              href="https://whatsapp.com"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              ☎
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;