import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

import stepImg1 from '../assets/frames/frame_010.jpg';
import stepImg2 from '../assets/frames/frame_045.jpg';
import stepImg3 from '../assets/frames/frame_090.jpg';
import stepImg4 from '../assets/frames/frame_126.jpg';

const STEPS = [
  {
    number: '01',
    title: 'DISCOVER',
    subtitle: 'FIND YOUR OBSESSION',
    desc: 'Intelligent visual search and universe tags connect you instantly with groundbreaking manga, high-octane webtoons, and cult-classic indie graphic novels tailored to your taste.',
    image: stepImg1,
    tag: 'EXPLORE & BROWSE',
  },
  {
    number: '02',
    title: 'FOLLOW',
    subtitle: 'NEVER MISS A CHAPTER',
    desc: 'Subscribe to your favorite mangaka and creators. Receive instant release notifications, developer devlogs, concept sketch art drops, and exclusive community behind-the-scenes.',
    image: stepImg2,
    tag: 'REAL-TIME PINGS',
  },
  {
    number: '03',
    title: 'READ',
    subtitle: 'PURE VISUAL IMMERSION',
    desc: 'Bask in a zero-distraction reading environment with lossless panel rendering, vertical infinite scroll, customizable OLED dark palettes, and instant offline caching.',
    image: stepImg3,
    tag: 'SUB-PIXEL ENGINE',
  },
  {
    number: '04',
    title: 'COLLECT',
    subtitle: 'OWN THE LEGACY',
    desc: 'Bookmark key panels, unlock commemorative collector badges, curate public story shelves, and access limited physical print runs directly through ComicHub Vault.',
    image: stepImg4,
    tag: 'DIGITAL VAULT',
  },
];

export const HowItWorksSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Transform for horizontal scroll on desktop
  const xTranslate = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']);

  return (
    <section className="how-it-works-section" id="how-it-works" ref={containerRef}>
      {/* Desktop Sticky Container */}
      <div className="how-it-works-sticky">
        <div className="section-meta-tag mb-4">
          <span className="meta-dot" />
          <span>SECTION 03 — HOW IT WORKS</span>
        </div>

        <div className="how-it-works-header">
          <h2 className="section-headline">
            THE <span className="headline-glow">COMICHUB JOURNEY</span>
          </h2>
          <p className="section-description">
            Four seamless steps from curiosity to lifelong fandom.
          </p>
        </div>

        {/* Desktop Horizontal Track */}
        <div className="horizontal-scroll-track-wrapper">
          <motion.div
            className="horizontal-scroll-track"
            style={{ x: xTranslate }}
          >
            {STEPS.map((step) => (
              <div key={step.number} className="step-card-slide">
                <div className="step-card-inner">
                  <div className="step-number-watermark">{step.number}</div>

                  <div className="step-image-container">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="step-img"
                    />
                    <div className="step-img-overlay" />
                    <span className="step-tag-badge">{step.tag}</span>
                  </div>

                  <div className="step-content">
                    <span className="step-subtitle">{step.subtitle}</span>
                    <h3 className="step-title">
                      <span className="step-num-accent">{step.number}</span> {step.title}
                    </h3>
                    <p className="step-desc">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="how-it-works-progress-bar">
          <motion.div
            className="how-it-works-progress-fill"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </div>

      {/* Mobile Vertical Fallback */}
      <div className="how-it-works-mobile-list">
        {STEPS.map((step) => (
          <div key={step.number} className="mobile-step-card">
            <div className="mobile-step-img-wrap">
              <img src={step.image} alt={step.title} className="mobile-step-img" />
              <div className="step-number-badge">{step.number}</div>
            </div>
            <div className="mobile-step-body">
              <span className="step-subtitle">{step.subtitle}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
