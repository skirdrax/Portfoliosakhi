import { useState, useRef } from 'react';
import { ORGANIZATIONS } from '../../data/organizations';
import SocialLinks from '../ui/SocialLinks';

export default function About() {
  const [showOrgPopup, setShowOrgPopup] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const aboutImgRef = useRef(null);

  const handleMouseEnter = () => {
    const el = aboutImgRef.current;
    if (!el) return;
    el.style.transform = 'translateY(-8px) scale(1.03)';
    el.style.boxShadow = '0 20px 40px rgba(37, 99, 235, 0.25)';
    el.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease';
  };

  const handleMouseLeave = () => {
    const el = aboutImgRef.current;
    if (!el) return;
    el.style.transform = 'translateY(0) scale(1)';
    el.style.boxShadow = '';
    el.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease';
  };

  return (
    <section id="tentang">
      <p className="section-tag reveal" data-aos="fade-up" data-aos-delay="50">
        About Me
      </p>
      <h2
        className="section-title reveal d1"
        data-aos="fade-up"
        data-aos-delay="60">
        Short Profile
      </h2>

      <div className="about-container">
        <div className="about-text-wrapper">
          <p className="about-text" data-aos="fade-right" data-aos-delay="60">
            Hi! I'm <strong>Sakhi Ardra Handaru</strong>, an active Informatics
            Engineering, D4 Software Engineering student at Politeknik Negeri
            Indramayu with a strong passion for developing innovative and
            impactful digital solutions. I have expertise in Web Development
            (React, Laravel, Vite), Database Management (MySQL), UI/UX Design
            (Figma), Computer Networks, and Internet of Things (IoT), SEO.
          </p>

          <p className="about-text" data-aos="fade-right" data-aos-delay="60">
            I believe that good technology is one that provides a meaningful
            experience for its users. Currently, I am open to contributing more
            broadly — whether through internships, collaborative projects, or
            full-time positions in both industry and government sectors. I am
            ready to learn, adapt, and through innovative digital solutions.
          </p>

          <div className="stats-wrapper">
            {[
              ['8+', 'Projects Completed'],
              ['2+', 'Years of Experience'],
            ].map(([n, l], i) => (
              <div
                key={i}
                className="stat-card"
                data-aos="fade-up"
                data-aos-delay={80 + i * 20}>
                <p className="stat-n">
                  {n.split('+')[0]}
                  <span>+</span>
                </p>
                <p className="stat-label">{l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-image-wrapper">
          <div
            className="about-img-wrap"
            ref={aboutImgRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            data-aos="fade-left"
            data-aos-delay="60">
            {!imageLoaded && (
              <div className="about-img-loading">
                <div className="about-img-spinner"></div>
              </div>
            )}

            <img
              src="/assets/skhi-about.jpeg"
              alt="Sakhi Ardra"
              loading="lazy"
              decoding="async"
              className={`about-img ${imageLoaded ? 'loaded' : ''}`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageLoaded(true)}
            />

            <div className="about-img-corner tl"></div>
            <div className="about-img-corner br"></div>
          </div>
        </div>
      </div>

      <SocialLinks />

      {/* Organization Popup */}
      {showOrgPopup && (
        <div className="org-popup-overlay" onClick={() => setShowOrgPopup(false)}>
          <div className="org-popup-content" onClick={(e) => e.stopPropagation()}>
            {showOrgPopup.image ? (
              <img
                src={showOrgPopup.image}
                alt={showOrgPopup.name}
                loading="lazy"
                decoding="async"
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 12,
                  objectFit: 'cover',
                  marginBottom: 20,
                  border: '3px solid var(--bg-card)',
                }}
              />
            ) : (
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 12,
                  margin: '0 auto 20px',
                  border: '2px dashed var(--border)',
                  background: 'var(--bg-card)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-secondary)',
                  fontSize: '12px',
                }}
              >
                Foto belum tersedia
              </div>
            )}
            <h3 style={{ marginBottom: 12, fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)' }}>
              {showOrgPopup.fullName}
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px', textAlign: 'justify', lineHeight: 1.6 }}>
              {showOrgPopup.description}
            </p>
            <button
              className="org-popup-cancel"
              style={{
                background: 'transparent',
                border: '2px solid var(--border)',
                color: 'var(--text-secondary)',
                padding: '8px 24px',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onClick={() => setShowOrgPopup(false)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Education */}
      <div className="education-section">
        <p className="section-tag reveal" data-aos="fade-up">
          Education
        </p>
        <div className="magang-list reveal d1" data-aos="fade-up" style={{ maxWidth: '600px' }}>
          {[
            {
              href: 'https://polindra.ac.id/',
              img: '/assets/polindra.png',
              name: 'Politeknik Negeri Indramayu',
              sub: 'Informatics Engineering · D4 Software Engineering',
              year: '2024 — PRESENT',
              badge: 'Undergraduate',
            },
            {
              href: 'https://smait.sekolahbunayya.sch.id/',
              img: '/assets/bunayya.png',
              name: 'SMAIT BUNAYYA',
              sub: 'Sciences (IPA)',
              year: '2021 — 2024',
              badge: 'Senior High School',
            },
          ].map((e, idx, arr) => (
            <div key={e.href} className="magang-card" data-aos="fade-up" data-aos-delay={idx * 100}>
              <div className="magang-timeline">
                <div className="timeline-dot" />
                {idx < arr.length - 1 && <div className="timeline-line" />}
              </div>
              <a
                href={e.href}
                className="magang-body"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  textDecoration: 'none',
                  borderRadius: '16px',
                  color: 'inherit',
                }}>
                <span
                  className="magang-badge"
                  style={{
                    position: 'absolute',
                    top: '14px',
                    right: '14px',
                    borderRadius: '99px',
                  }}
                >
                  {e.badge}
                </span>
                <div className="edu-logo" style={{ flexShrink: 0 }}>
                  <img src={e.img} alt={e.name} loading="lazy" decoding="async" />
                </div>
                <div>
                  <h4 className="edu-name">{e.name}</h4>
                  <p className="edu-sub">{e.sub}</p>
                  <p className="edu-year">{e.year}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Box Organisasi di About */}
      <div className="org-boxes" data-aos="fade-up">
        <h3 className="section-tag" data-aos="fade-up" style={{ marginBottom: '16px', color: 'var(--text-primary)', fontSize: '14px' }}>Organisasi</h3>
        <div className="org-grid">
          {[...ORGANIZATIONS].map((org, i) => (
            <div
              key={org.id}
              className="org-box"
              data-aos="fade-up"
              data-aos-delay={i * 100}
              onClick={() => setShowOrgPopup(org)}
              style={{
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                cursor: 'pointer',
              }}
            >
              <div
                className="org-logo"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 10,
                  background: '#e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 8px',
                  overflow: 'hidden',
                }}
              >
                {org.logo ? (
                  <img
                    src={org.logo}
                    alt={org.name}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : null}
              </div>
              <h4 className="org-name" style={{ textAlign: 'center', marginBottom: 0, fontSize: '14px' }}>
                {org.name}
              </h4>
              <p className="org-desc" style={{ textAlign: 'center', fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
                {org.role}
              </p>
            </div>
          ))}
        </div>
      </div>
  </section>
);
}