import React, { useState } from 'react';
import { motion } from 'framer-motion';

import cover1 from '../assets/frames/frame_096.jpg';
import cover2 from '../assets/frames/frame_126.jpg';
import cover3 from '../assets/frames/frame_050.jpg';
import cover4 from '../assets/frames/frame_080.jpg';
import cover5 from '../assets/frames/frame_020.jpg';
import cover6 from '../assets/frames/frame_115.jpg';

const COMICS = [
  {
    id: 'c1',
    title: 'THE CELESTIAL VORTEX',
    author: 'Jin Woo-Hyun',
    genre: 'Cultivation · Action',
    rating: '4.98',
    chapters: '184 Ch.',
    tag: 'Trending #1',
    image: cover1,
    desc: 'When the heavenly palm tore through the mist, an exiled swordsman unlocked the seven lost gates.',
  },
  {
    id: 'c2',
    title: 'GRIMOIRE OF THE VOID',
    author: 'Kaelen Thorne',
    genre: 'Dark Fantasy · Lore',
    rating: '4.95',
    chapters: '92 Ch.',
    tag: 'Masterpiece',
    image: cover2,
    desc: 'Bound by runic fire, an ancient grimoire awakens only for those willing to pay in memories.',
  },
  {
    id: 'c3',
    title: 'GHOSTBLADE: ASH WASTES',
    author: 'WLOP & Studio Ink',
    genre: 'Martial Arts · Epic',
    rating: '4.97',
    chapters: '145 Ch.',
    tag: 'Staff Pick',
    image: cover3,
    desc: 'A solitary phantom blade travels the barren dunes where fallen dynasties slumber.',
  },
  {
    id: 'c4',
    title: 'NINE HEAVENS RISING',
    author: 'Chen Mo',
    genre: 'Wuxia · Supernatural',
    rating: '4.92',
    chapters: '210 Ch.',
    tag: 'Popular',
    image: cover4,
    desc: 'Channeling primordial thunder through severed meridian pathways to defy the imperial decree.',
  },
  {
    id: 'c5',
    title: 'RONIN OF THE MIST',
    author: 'Renzo Takahashi',
    genre: 'Seinen · Historical',
    rating: '4.94',
    chapters: '78 Ch.',
    tag: 'New Arc',
    image: cover5,
    desc: 'Wind whispers across the bloodstained ridge. Only one samurai remembers the promised peace.',
  },
  {
    id: 'c6',
    title: 'TOME OF FALLEN STARS',
    author: 'Sylvia Vane',
    genre: 'Arcane · Cyber-Myth',
    rating: '4.91',
    chapters: '116 Ch.',
    tag: 'Updated Today',
    image: cover6,
    desc: 'Deciphering astrological cipher scripts in a dystopian megacity powered by captured demons.',
  },
];

const CATEGORIES = ['All Categories', 'Action & Shonen', 'Dark Fantasy', 'Cultivation', 'Seinen', 'Webtoons'];

export const LibrarySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All Categories');

  return (
    <section className="library-section" id="library">
      {/* Background radial spotlight accent */}
      <div className="library-ambient-spotlight" />

      <div className="library-container">
        {/* Section Header */}
        <div className="section-meta-tag">
          <span className="meta-dot" />
          <span>SECTION 01 — THE ARCHIVES</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="section-title-wrap"
        >
          <h2 className="section-headline">
            EVERY STORY, <span className="headline-glow">ONE PLACE</span>
          </h2>
          <p className="section-description">
            Curated from global studios, visionary indie mangaka, and master webtoonists.
            Immerse yourself in thousands of serialized universes, updated daily with lossless visual resolution.
          </p>
        </motion.div>

        {/* 3 Core Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="library-highlights-bar"
        >
          <div className="highlight-pill">
            <span className="highlight-num">10,000+</span>
            <span className="highlight-label">Thousands of Titles</span>
          </div>
          <div className="highlight-divider" />
          <div className="highlight-pill">
            <span className="highlight-num">24 / 7</span>
            <span className="highlight-label">Daily New Chapters</span>
          </div>
          <div className="highlight-divider" />
          <div className="highlight-pill">
            <span className="highlight-num">100%</span>
            <span className="highlight-label">All Genres, All Ages</span>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <div className="library-filter-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-tab-btn ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Grid */}
        <div className="editorial-grid">
          {COMICS.map((comic, idx) => (
            <motion.article
              key={comic.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="comic-editorial-card"
            >
              <div className="card-cover-wrapper">
                <img
                  src={comic.image}
                  alt={comic.title}
                  className="card-cover-image"
                  loading="lazy"
                />
                <div className="card-overlay-gradient" />
                <span className="card-tag-badge">{comic.tag}</span>
                <span className="card-chapters-badge">{comic.chapters}</span>
              </div>

              <div className="card-info">
                <div className="card-meta">
                  <span className="card-genre">{comic.genre}</span>
                  <span className="card-rating">★ {comic.rating}</span>
                </div>
                <h3 className="card-title">{comic.title}</h3>
                <p className="card-author">By {comic.author}</p>
                <p className="card-desc">{comic.desc}</p>

                <div className="card-action">
                  <span className="card-read-link">READ EPISODE 1 →</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
