import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import readerBg from '../assets/frames/frame_001.jpg';
import readerPanel from '../assets/frames/frame_126.jpg';

export const ReaderExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTheme, setActiveTheme] = useState<'oled' | 'sepia' | 'contrast'>('oled');
  const [zoomLevel, setZoomLevel] = useState(100);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const readerTiltY = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15]);
  const readerScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.96]);

  const FEATURES = [
    {
      title: 'OFFLINE MODE',
      tag: 'Read Anywhere',
      desc: 'Download entire graphic arcs with ultra-compact compression. Zero connectivity required on subways, flights, or wilderness retreats.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      ),
    },
    {
      title: 'MULTI-DEVICE SYNC',
      tag: 'Continuous Flow',
      desc: 'Pick up on your tablet exactly at the panel you left off on your phone or ultrawide desktop, down to the exact scroll pixel.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
    },
    {
      title: 'CUSTOM READING THEMES',
      tag: 'OLED Pure Black',
      desc: 'Engineered for night reading. Choose from Deep Obsidian, Warm Vintage Sepia, or High-Contrast Manga Ink tones.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      ),
    },
    {
      title: 'ZERO ADS',
      tag: 'Pure Storytelling',
      desc: 'No pop-ups, no banners, no artificial paywalls mid-chapter. Unbroken narrative immersion designed exclusively for comics.',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="10" />
          <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
        </svg>
      ),
    },
  ];

  return (
    <section className="reader-experience-section" id="experience" ref={sectionRef}>
      <div className="reader-container">
        {/* Section Header */}
        <div className="section-meta-tag">
          <span className="meta-dot" />
          <span>SECTION 02 — THE READER ENGINE</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="section-title-wrap"
        >
          <h2 className="section-headline">
            BUILT FOR <span className="headline-glow">READERS</span>
          </h2>
          <p className="section-description">
            A distraction-free viewport engineered from the ground up for high-fidelity manga, manhwa, and graphic novels.
            Fluid vertical scrolling with sub-pixel precision.
          </p>
        </motion.div>

        {/* The Reader Device Showcase */}
        <motion.div
          className="reader-device-mockup"
          style={{
            rotateX: readerTiltY,
            scale: readerScale,
          }}
        >
          {/* Reader Top Navigation Bar */}
          <div className="reader-ui-bar top">
            <div className="reader-ui-left">
              <span className="reader-status-dot" />
              <span className="reader-title-label">THE CELESTIAL VORTEX — CH. 184</span>
            </div>

            <div className="reader-ui-center">
              <button
                className={`reader-theme-btn ${activeTheme === 'oled' ? 'active' : ''}`}
                onClick={() => setActiveTheme('oled')}
              >
                OLED
              </button>
              <button
                className={`reader-theme-btn ${activeTheme === 'sepia' ? 'active' : ''}`}
                onClick={() => setActiveTheme('sepia')}
              >
                SEPIA
              </button>
              <button
                className={`reader-theme-btn ${activeTheme === 'contrast' ? 'active' : ''}`}
                onClick={() => setActiveTheme('contrast')}
              >
                INK
              </button>
            </div>

            <div className="reader-ui-right">
              <span className="reader-page-indicator">PAGE 34 / 52</span>
            </div>
          </div>

          {/* Reader Viewport Screen */}
          <div className={`reader-screen-viewport theme-${activeTheme}`}>
            <div className="reader-canvas-content">
              <div className="comic-strip-panel">
                <img src={readerBg} alt="Comic panel episode" className="panel-img" />
                <div className="comic-dialogue-bubble">
                  <span>“If the heavenly decree falls... then I shall shatter the heavens.”</span>
                </div>
              </div>

              <div className="comic-strip-panel">
                <img src={readerPanel} alt="Climactic rune spell panel" className="panel-img" />
                <div className="comic-sfx-overlay">
                  <span>BOOM</span>
                </div>
              </div>
            </div>

            {/* Ambient reader glow inside */}
            <div className="reader-ambient-light" />
          </div>

          {/* Reader Bottom Controls */}
          <div className="reader-ui-bar bottom">
            <div className="reader-slider-wrap">
              <span className="reader-time">CH. 184</span>
              <div className="reader-progress-track">
                <div className="reader-progress-fill" style={{ width: '65%' }} />
              </div>
              <span className="reader-time">CH. 185 NEXT</span>
            </div>

            <div className="reader-zoom-wrap">
              <button
                className="zoom-btn"
                onClick={() => setZoomLevel((z) => Math.max(80, z - 10))}
              >
                −
              </button>
              <span className="zoom-text">{zoomLevel}%</span>
              <button
                className="zoom-btn"
                onClick={() => setZoomLevel((z) => Math.min(140, z + 10))}
              >
                +
              </button>
            </div>
          </div>
        </motion.div>

        {/* 4 Floating Glassmorphism Feature Cards */}
        <div className="reader-features-grid">
          {FEATURES.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="reader-feature-glass-card"
            >
              <div className="feature-icon-wrapper">{feat.icon}</div>
              <span className="feature-tag">{feat.tag}</span>
              <h3 className="feature-title">{feat.title}</h3>
              <p className="feature-desc">{feat.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Section CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="reader-cta-wrap"
        >
          <button className="primary-cta-button" aria-label="Start reading free">
            <span>START READING FREE</span>
            <span className="cta-arrow">→</span>
          </button>
          <span className="cta-subnote">No credit card required · Instant access to 2,000+ free chapters</span>
        </motion.div>
      </div>
    </section>
  );
};
