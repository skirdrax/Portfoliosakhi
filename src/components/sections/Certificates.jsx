import { useState } from 'react';
import { certificates } from '../../data/certificates';

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedYear, setSelectedYear] = useState('All');

  const sortedCertificates = [...certificates].sort(
    (a, b) => Number(b.date) - Number(a.date)
  );

  const years = [
    'All',
    ...Array.from(new Set(sortedCertificates.map((c) => c.date))),
  ];

  const filteredCertificates =
    selectedYear === 'All'
      ? sortedCertificates
      : sortedCertificates.filter((c) => c.date === selectedYear);

  return (
    <section className="certificates-section">
      <div className="certificates-header">
        <p
          className="section-tag reveal"
          data-aos="fade-right"
          data-aos-delay="50">
          Certificates
        </p>
        <h2
          className="section-title reveal d1"
          data-aos="fade-left"
          data-aos-delay="60">
          Awards & Certifications
        </h2>
        <p
          className="certificates-sub reveal d2"
          data-aos="fade-up"
          data-aos-delay="70">
          Proof of competence and self-development through various professional
          certifications.
        </p>
      </div>

      {/* FILTER TAHUN */}
      <div
        className="certificates-filter"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '28px',
        }}
      >
        {years.map((year) => (
          <button
            key={year}
            type="button"
            onClick={() => setSelectedYear(year)}
            style={{
              padding: '7px 18px',
              borderRadius: '99px',
              border:
                selectedYear === year
                  ? '1px solid #2563eb'
                  : '1px solid var(--border, #e2e8f0)',
              background:
                selectedYear === year ? '#2563eb' : 'var(--bg-card, #ffffff)',
              color:
                selectedYear === year
                  ? '#ffffff'
                  : 'var(--text-secondary, #64748b)',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {year}
          </button>
        ))}
      </div>

      {/* ✅ GRID 4 KOLOM - BUKAN SLIDE */}
      <div className="certificates-grid" data-aos="fade-up" data-aos-delay="70">
        {filteredCertificates.map((cert) => (
          <div
            key={cert.id}
            className="certificate-card"
            onClick={() => setSelectedImage(cert.image)}>
            <div className="certificate-image">
              <img src={cert.image} alt={cert.title} loading="lazy" decoding="async" />
              <div className="certificate-overlay">
                <span>🔍 Click to view</span>
              </div>
            </div>
            <div className="certificate-info">
              <h3 className="certificate-title">{cert.title}</h3>
              <p className="certificate-issuer">{cert.issuer}</p>
              <span className="certificate-date">{cert.date}</span>
            </div>
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-link"
              onClick={(e) => e.stopPropagation()}>
              Verify Certificate →
            </a>
          </div>
        ))}
      </div>

      {/* MODAL PREVIEW */}
      {selectedImage && (
        <div
          className="cert-modal-overlay"
          onClick={() => setSelectedImage(null)}>
          <div
            className="cert-modal-content"
            onClick={(e) => e.stopPropagation()}>
            <button
              className="cert-modal-close"
              onClick={() => setSelectedImage(null)}>
              ✕
            </button>
            <img src={selectedImage} alt="Certificate Preview" decoding="async" />
          </div>
        </div>
      )}
    </section>
  );
}
