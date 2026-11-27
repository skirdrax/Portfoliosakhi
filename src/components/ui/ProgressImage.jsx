import { useState, useEffect } from 'react';

export default function ProgressImage({
  src,
  alt,
  className = '',
  fetchPriority,
  decoding = 'async',
  loading,
}) {
  const [percent, setPercent] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [blobUrl, setBlobUrl] = useState(null);

  useEffect(() => {
    let active = true;
    let objectUrl = null;

    async function loadWithProgress() {
      try {
        const res = await fetch(src);
        if (!res.ok || !res.body) throw new Error('Stream unavailable');

        const total = Number(res.headers.get('content-length')) || 0;
        const reader = res.body.getReader();
        const chunks = [];
        let received = 0;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.length;
          if (active && total > 0) {
            setPercent(Math.min(99, Math.round((received / total) * 100)));
          }
        }

        const blob = new Blob(chunks);
        objectUrl = URL.createObjectURL(blob);
        if (active) {
          setBlobUrl(objectUrl);
          setPercent(100);
          setLoaded(true);
        }
      } catch {
        if (active) {
          setBlobUrl(src);
          setPercent(100);
          setLoaded(true);
        }
      }
    }

    loadWithProgress();

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  return (
    <>
      {!loaded && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(15, 23, 42, 0.06)',
            zIndex: 2,
            fontSize: '14px',
            fontWeight: 700,
            color: '#2563eb',
            fontFamily: 'monospace',
          }}
        >
          {percent}%
        </div>
      )}
      {blobUrl && (
        <img
          src={blobUrl}
          alt={alt}
          fetchPriority={fetchPriority}
          decoding={decoding}
          loading={loading}
          className={`${className} ${loaded ? 'loaded' : ''}`}
        />
      )}
    </>
  );
}
