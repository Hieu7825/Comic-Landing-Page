import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  const LINKS = [
    { label: 'BROWSE', href: '#library' },
    { label: 'GENRES', href: '#library' },
    { label: 'CREATORS', href: '#world' },
    { label: 'FAQ', href: '#experience' },
    { label: 'SUPPORT', href: '#experience' },
    { label: 'TERMS', href: '#' },
  ];

  return (
    <footer className="comichub-footer">
      <div className="footer-glow-line" />

      <div className="footer-container">
        {/* Top Tier: Newsletter + Brand Message */}
        <div className="footer-top-grid">
          <div className="footer-brand-column">
            <h2 className="footer-brand-logo">COMICHUB</h2>
            <p className="footer-tagline">READ. DISCOVER. COLLECT.</p>
            <p className="footer-mission">
              “YOUR NEXT FAVORITE STORY.”
            </p>
          </div>

          <div className="footer-newsletter-column">
            <h3 className="newsletter-title">JOIN THE COMICHUB WORLD</h3>
            <p className="newsletter-desc">
              Weekly curated comic drops, exclusive chapter early access, and creator interviews directly to your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="newsletter-input"
                aria-label="Email for ComicHub newsletter"
              />
              <button
                type="submit"
                className="newsletter-submit-btn"
                aria-label="Join newsletter"
              >
                {subscribed ? 'JOINED ✓' : 'JOIN →'}
              </button>
            </form>
          </div>
        </div>

        {/* Middle Tier: Navigation Links */}
        <div className="footer-links-row">
          <nav className="footer-nav" aria-label="Footer links">
            {LINKS.map((link, idx) => (
              <React.Fragment key={link.label}>
                <a href={link.href} className="footer-link">
                  {link.label}
                </a>
                {idx < LINKS.length - 1 && <span className="footer-link-divider">/</span>}
              </React.Fragment>
            ))}
          </nav>
        </div>

        {/* Bottom Tier: Copyright & Meta */}
        <div className="footer-bottom-row">
          <p className="footer-copyright">
            COMICHUB 2026 · ALL RIGHTS RESERVED
          </p>
          <p className="footer-subtext">
            DIGITAL COMICS · MANGA · WEBTOON PLATFORM
          </p>
        </div>
      </div>
    </footer>
  );
};
