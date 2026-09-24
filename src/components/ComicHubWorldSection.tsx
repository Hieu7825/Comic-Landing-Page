import React from 'react';
import { motion } from 'framer-motion';

import panelA from '../assets/frames/frame_001.jpg';
import panelB from '../assets/frames/frame_096.jpg';
import panelC from '../assets/frames/frame_126.jpg';

export const ComicHubWorldSection: React.FC = () => {
  const PILLARS = [
    {
      title: 'CREATOR-DRIVEN',
      stat: '85% Rev-Share',
      desc: 'Empowering over 1,200 visionary indie mangaka and established studios with unmatched creator grants, artistic autonomy, and global translation pipelines.',
      detail: 'Direct tip jars · Fan subscriptions · Merchandise drops',
    },
    {
      title: 'COMMUNITY-POWERED',
      stat: '12M+ Readers',
      desc: 'Join lively theory discussions, time-synced margin commentary, fan-art showcases, and weekend community read-alongs spanning 140+ countries.',
      detail: 'Spoiler-free tags · Live reaction emojis · Fan translations',
    },
    {
      title: 'STORY-OBSESSED',
      stat: '450k+ Chapters',
      desc: 'From serialized cultivation epics to psychological cyberpunk noir, we live and breathe the art form of visual storytelling without compromise.',
      detail: 'Weekly releases · Lossless inks · Director’s cut panels',
    },
  ];

  return (
    <section className="comichub-world-section" id="world">
      {/* Background Ink Splash & Atmosphere */}
      <div className="world-ambient-ink" />

      <div className="world-container">
        {/* Section Header */}
        <div className="section-meta-tag">
          <span className="meta-dot" />
          <span>SECTION 04 — THE ECOSYSTEM</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="section-title-wrap text-center"
        >
          <h2 className="section-headline">
            JOIN THE <span className="headline-glow">COMICHUB WORLD</span>
          </h2>
          <p className="section-description max-w-2xl mx-auto">
            More than an app. A global collective of storytellers, artists, and passionate readers
            redefining how the world experiences comics, manga, and webtoons.
          </p>
        </motion.div>

        {/* Dynamic Comic-Panel Mosaic */}
        <div className="world-comic-mosaic">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mosaic-panel main-panel"
          >
            <img src={panelA} alt="ComicHub hero panel" className="mosaic-img" />
            <div className="mosaic-overlay" />
            <div className="mosaic-caption">
              <span className="mosaic-tag">ORIGINAL SERIAL</span>
              <h4 className="mosaic-title">THE PATH OF ASHES</h4>
              <p className="mosaic-quote">“The world burns in ink; we shall write its rebirth.”</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mosaic-panel sub-panel-top"
          >
            <img src={panelB} alt="Celestial storm panel" className="mosaic-img" />
            <div className="mosaic-overlay" />
            <div className="mosaic-caption">
              <span className="mosaic-tag">GLOBAL EVENT</span>
              <h4 className="mosaic-title">CELESTIAL RECKONING</h4>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mosaic-panel sub-panel-bottom"
          >
            <img src={panelC} alt="Ancient rune grimoire panel" className="mosaic-img" />
            <div className="mosaic-overlay" />
            <div className="mosaic-caption">
              <span className="mosaic-tag">EXCLUSIVE LORE</span>
              <h4 className="mosaic-title">ARCHIVES OF THE UNSEEN</h4>
            </div>
          </motion.div>
        </div>

        {/* 3 Pillars: CREATOR-DRIVEN, COMMUNITY-POWERED, STORY-OBSESSED */}
        <div className="world-pillars-grid">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="pillar-glass-card"
            >
              <div className="pillar-header">
                <span className="pillar-stat">{pillar.stat}</span>
                <span className="pillar-badge">PILLAR 0{idx + 1}</span>
              </div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
              <div className="pillar-detail-box">
                <span>{pillar.detail}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ending Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="world-cta-container"
        >
          <button className="primary-cta-button large" aria-label="Explore ComicHub">
            <span>EXPLORE COMICHUB</span>
            <span className="cta-arrow">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
