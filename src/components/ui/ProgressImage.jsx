import { useState, useEffect } from 'react';

export default function ProgressImage({
  src,
  alt,
  className = '',
  fetchPriority,
  decoding = 'async',
  loading,
}) {
  const [loaded, setLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    if (loaded) {
      setShowLoader(false);
      return;
    }
    const timer = setTimeout(() => setShowLoader(true), 150);
    return () => clearTimeout(timer);
  }, [loaded, src]);

  return (
    <>
      {!loaded && showLoader && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            background: 'rgba(15, 23, 42, 0.06)',
            zIndex: 2,
          }}
        >
          <style>{`
            @keyframes waveBox {
              0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
              30% { transform: translateY(-8px); opacity: 1; }
            }
            .wave-box {
              width: 10px;
              height: 10px;
              border-radius: 3px;
              background: #2563eb;
              animation: waveBox 0.9s infinite ease-in-out;
            }
          `}</style>
          <span className="wave-box" style={{ animationDelay: '0s' }} />
          <span className="wave-box" style={{ animationDelay: '0.15s' }} />
          <span className="wave-box" style={{ animationDelay: '0.3s' }} />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        fetchPriority={fetchPriority}
        decoding={decoding}
        loading={loading}
        className={`${className} ${loaded ? 'loaded' : ''}`}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </>
  );
}
