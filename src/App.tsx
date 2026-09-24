import { useState, useEffect, useCallback, useRef } from 'react';
import { ScrollCanvas } from './components/ScrollCanvas';
import { LibrarySection } from './components/LibrarySection';
import { ReaderExperienceSection } from './components/ReaderExperienceSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ComicHubWorldSection } from './components/ComicHubWorldSection';
import { Footer } from './components/Footer';
import './App.css';
import './components/sections.css';

export default function App() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [readingActive, setReadingActive] = useState(false);

  // Subtle smooth parallax tracker
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
    const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
    setMousePos({ x, y });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setIsSearchOpen(false);
        setIsSignInOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleStartReading = () => {
    setReadingActive(true);
    // Smooth scroll down to explore sequence
    if (containerRef.current) {
      const scrollTarget = window.innerHeight * 1.5;
      window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
    }
    setTimeout(() => {
      setReadingActive(false);
    }, 1500);
  };

  return (
    <>
      <section
        ref={containerRef}
        className="hero-scroll-container"
        style={{ height: '400vh', position: 'relative' }}
      >
        <div className="hero-sticky-wrapper" id="hero-section">
          {/* Full-screen sticky HTML5 canvas scroll animation */}
          <ScrollCanvas containerRef={containerRef} />

        {/* Atmospheric overlays for text contrast and seamless editorial blending */}
        <div className="hero-vignette-top" />
        <div className="hero-vignette-bottom" />

        {/* Subtle floating particles (ink dust echoing the floating stones in the artwork) */}
        <div className="hero-particles" aria-hidden="true">
          {[
            { size: 3, left: '18%', top: '25%', dur: '14s', delay: '0s' },
            { size: 4, left: '32%', top: '40%', dur: '18s', delay: '2s' },
            { size: 2, left: '74%', top: '20%', dur: '16s', delay: '1s' },
            { size: 5, left: '85%', top: '60%', dur: '20s', delay: '3s' },
            { size: 3, left: '45%', top: '75%', dur: '15s', delay: '4s' },
          ].map((p, idx) => (
            <div
              key={idx}
              className="particle"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                left: p.left,
                top: p.top,
                animationDuration: p.dur,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>

        {/* ====================================================================
            TOP HEADER
            ==================================================================== */}
        <header className="hero-header">
          {/* Top-left: circular menu icon + MENU */}
          <div className="header-left" onClick={() => setIsMenuOpen(true)}>
            <button
              className="circle-btn"
              aria-label="Open Menu"
              title="Menu"
            >
              <svg
                width="18"
                height="14"
                viewBox="0 0 18 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="0" y1="1" x2="18" y2="1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="0" y1="7" x2="13" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="0" y1="13" x2="18" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <span className="menu-text">MENU</span>
          </div>

          {/* Top-center: brand logo COMICHUB + small tagline */}
          <div className="header-center">
            <h1 className="brand-logo">COMICHUB</h1>
            <p className="brand-tagline">Read. Discover. Collect.</p>
          </div>

          {/* Top-right: SIGN IN + circular search icon */}
          <div className="header-right">
            <button
              className="signin-btn"
              onClick={() => setIsSignInOpen(true)}
              aria-label="Sign In"
            >
              SIGN IN
            </button>

            <button
              className="circle-btn"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search comics"
              title="Search"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </div>
        </header>

        {/* ====================================================================
            LATERAL VERTICAL LABELS
            ==================================================================== */}
        {/* Left vertical text: SCROLL TO EXPLORE */}
        <div className="vertical-indicator left" aria-label="Scroll to explore">
          <div className="vertical-line">
            <div className="vertical-line-dot" />
          </div>
          <span className="vertical-text">SCROLL TO EXPLORE</span>
        </div>

        {/* Right vertical text: MANGA · WEBTOON · GRAPHIC NOVELS */}
        <div className="vertical-indicator right" aria-label="Platform categories">
          <span className="vertical-text">MANGA · WEBTOON · GRAPHIC NOVELS</span>
        </div>

        {/* ====================================================================
            CENTER MAIN HEADLINE, SUBTITLE, CTA
            ==================================================================== */}
        <section
          className="hero-center-content"
          style={{
            transform: `translate3d(${mousePos.x * 6}px, ${mousePos.y * 5}px, 0)`,
            transition: 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
        >
          <div className="headline-wrap">
            <h2 className="main-headline">
              <span className="headline-line">YOUR NEXT</span>
              <span className="headline-line accent">FAVORITE STORY</span>
            </h2>
          </div>

          <p className="hero-subtitle">
            THOUSANDS OF COMICS · ONE PLATFORM
          </p>

          <button
            className="cta-button"
            onClick={handleStartReading}
            aria-label="Start reading"
          >
            <span>{readingActive ? 'EXPLORING...' : 'START READING'}</span>
            <span className="cta-arrow">→</span>
          </button>
        </section>

        {/* ====================================================================
            BOTTOM BENEFIT BAR
            ==================================================================== */}
        <footer className="hero-bottom-container">
          <div className="benefit-glass-bar">
            <span className="benefit-item">NEW CHAPTERS DAILY</span>
            <span className="benefit-divider">/</span>
            <span className="benefit-item">OFFLINE READING</span>
            <span className="benefit-divider">·</span>
            <span className="benefit-item">MULTI-DEVICE SYNC</span>
            <span className="benefit-divider">/</span>
            <span className="benefit-item">FOR ALL GENRES · ALL AGES</span>
          </div>
        </footer>

        {/* ====================================================================
            INTERACTIVE MODALS
            ==================================================================== */}
        {/* Menu Modal / Drawer */}
        {isMenuOpen && (
          <div className="modal-overlay" onClick={() => setIsMenuOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close-btn"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
              <h3 className="modal-title">EXPLORE COMICHUB</h3>
              <p className="modal-desc">Select a category or universe to explore</p>
              <div className="menu-nav-links">
                {[
                  { name: 'Featured & Top Rated', tag: 'Trending' },
                  { name: 'Manga & Shonen', tag: '3,200+' },
                  { name: 'Webtoons & Manhwa', tag: 'Full Color' },
                  { name: 'Dark Fantasy & Martial Arts', tag: 'Popular' },
                  { name: 'Sci-Fi & Cyberpunk', tag: 'New' },
                  { name: 'Graphic Novels & Indie', tag: 'Exclusive' },
                ].map((item, idx) => (
                  <div key={idx} className="menu-nav-item" onClick={() => setIsMenuOpen(false)}>
                    <span>{item.name}</span>
                    <span className="tag-badge">{item.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search Modal */}
        {isSearchOpen && (
          <div className="modal-overlay" onClick={() => setIsSearchOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close-btn"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
              <h3 className="modal-title">SEARCH COMICS</h3>
              <p className="modal-desc">Search titles, creators, genres, or keywords</p>
              <div className="search-input-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  autoFocus
                  placeholder="Search Solo Leveling, Berserk, Tower of God..."
                />
              </div>
              <div className="tags-list">
                {['Cultivation', 'Martial Arts', 'Cyberpunk', 'Isekai', 'Dark Fantasy', 'Romance'].map((tag, idx) => (
                  <span key={idx} className="tag-badge" onClick={() => setIsSearchOpen(false)}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Sign In Modal */}
        {isSignInOpen && (
          <div className="modal-overlay" onClick={() => setIsSignInOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close-btn"
                onClick={() => setIsSignInOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
              <h3 className="modal-title">ACCESS YOUR LIBRARY</h3>
              <p className="modal-desc">Sign in to sync your reading progress across devices</p>
              <form onSubmit={(e) => { e.preventDefault(); setIsSignInOpen(false); }}>
                <div className="form-group">
                  <label className="form-label">Email or Username</label>
                  <input className="form-input" type="email" placeholder="reader@comichub.io" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input className="form-input" type="password" placeholder="••••••••" required />
                </div>
                <button type="submit" className="form-submit-btn">SIGN IN TO COMICHUB</button>
              </form>
            </div>
          </div>
        )}
        </div>
      </section>

      {/* 4 Core Platform Sections & Spacious Editorial Footer */}
      <LibrarySection />
      <ReaderExperienceSection />
      <HowItWorksSection />
      <ComicHubWorldSection />
      <Footer />
    </>
  );
}
