import { useState } from 'react';

const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '2rem 1rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  title: {
    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
    fontWeight: 800,
    background: 'linear-gradient(90deg, #a78bfa, #f472b6, #fb923c)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: 'rgba(255,255,255,0.6)',
    fontWeight: 400,
  },
  card: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '1.25rem',
    padding: '2rem',
    width: '100%',
    maxWidth: '640px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
  },
  inputGroup: {
    display: 'flex',
    gap: '0.75rem',
    marginBottom: '1rem',
  },
  input: {
    flex: 1,
    padding: '0.875rem 1.25rem',
    borderRadius: '0.75rem',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    background: 'rgba(255, 255, 255, 0.08)',
    color: '#fff',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  button: {
    padding: '0.875rem 1.75rem',
    borderRadius: '0.75rem',
    border: 'none',
    background: 'linear-gradient(135deg, #8b5cf6, #d946ef)',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'opacity 0.2s, transform 0.1s',
    whiteSpace: 'nowrap',
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  error: {
    color: '#f87171',
    background: 'rgba(248, 113, 113, 0.1)',
    border: '1px solid rgba(248, 113, 113, 0.2)',
    borderRadius: '0.75rem',
    padding: '0.75rem 1rem',
    marginBottom: '1rem',
    fontSize: '0.9rem',
  },
  channelInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1.5rem',
    padding: '1rem',
    background: 'rgba(139, 92, 246, 0.1)',
    border: '1px solid rgba(139, 92, 246, 0.2)',
    borderRadius: '0.75rem',
  },
  channelAvatar: {
    width: 48,
    height: 48,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #8b5cf6, #d946ef)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.25rem',
    fontWeight: 700,
    flexShrink: 0,
  },
  channelName: {
    fontSize: '1.15rem',
    fontWeight: 600,
  },
  channelMeta: {
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.5)',
    marginTop: '0.2rem',
  },
  videoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  videoCard: {
    display: 'flex',
    gap: '1rem',
    padding: '1rem',
    background: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '0.75rem',
    transition: 'background 0.2s, border-color 0.2s',
    cursor: 'pointer',
    textDecoration: 'none',
    color: '#fff',
  },
  videoThumbnail: {
    width: 160,
    height: 90,
    borderRadius: '0.5rem',
    objectFit: 'cover',
    flexShrink: 0,
  },
  videoInfo: {
    flex: 1,
    minWidth: 0,
  },
  videoTitle: {
    fontSize: '0.95rem',
    fontWeight: 600,
    marginBottom: '0.35rem',
    lineHeight: 1.3,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  videoMeta: {
    fontSize: '0.8rem',
    color: 'rgba(255,255,255,0.45)',
  },
  videoViews: {
    fontSize: '0.8rem',
    color: 'rgba(139, 92, 246, 0.8)',
    marginTop: '0.25rem',
  },
  spinner: {
    display: 'inline-block',
    width: 20,
    height: 20,
    border: '2px solid rgba(255,255,255,0.3)',
    borderTopColor: '#fff',
    borderRadius: '50%',
    animation: 'spin 0.6s linear infinite',
  },
  resultsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  resultsTitle: {
    fontSize: '1rem',
    fontWeight: 600,
    color: 'rgba(255,255,255,0.8)',
  },
  badge: {
    background: 'rgba(139, 92, 246, 0.2)',
    color: '#a78bfa',
    padding: '0.25rem 0.75rem',
    borderRadius: '999px',
    fontSize: '0.8rem',
    fontWeight: 600,
  },
};

function formatDate(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now - date;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days} days ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}

function formatViews(views) {
  const n = parseInt(views, 10);
  if (isNaN(n)) return '0 views';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M views`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K views`;
  return `${n} views`;
}

export default function App() {
  const [channelUrl, setChannelUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleScan = async () => {
    if (!channelUrl.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channelUrl: channelUrl.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to scan channel');
        return;
      }

      setResult(data);
    } catch (err) {
      setError('Network error. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleScan();
  };

  return (
    <div style={styles.app}>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        input::placeholder {
          color: rgba(255,255,255,0.35);
        }
        a.video-card:hover {
          background: rgba(255,255,255,0.08) !important;
          border-color: rgba(139, 92, 246, 0.3) !important;
        }
        button:hover:not(:disabled) {
          opacity: 0.9;
          transform: translateY(-1px);
        }
        button:active:not(:disabled) {
          transform: translateY(0);
        }
        input:focus {
          border-color: rgba(139, 92, 246, 0.5) !important;
        }
        @media (max-width: 600px) {
          .video-card {
            flex-direction: column !important;
          }
          .video-thumb {
            width: 100% !important;
            height: auto !important;
            aspect-ratio: 16/9;
          }
        }
      `}</style>

      <header style={styles.header}>
        <h1 style={styles.title}>AI App Builder</h1>
        <p style={styles.subtitle}>YouTube Channel Scanner — Powered by AI</p>
      </header>

      <div style={styles.card}>
        <div style={styles.inputGroup}>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter YouTube channel URL or ID..."
            value={channelUrl}
            onChange={(e) => setChannelUrl(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <button
            style={{
              ...styles.button,
              ...(loading ? styles.buttonDisabled : {}),
            }}
            onClick={handleScan}
            disabled={loading}
          >
            {loading ? <span style={styles.spinner} /> : 'Scan'}
          </button>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        {result && (
          <>
            <div style={styles.channelInfo}>
              <div style={styles.channelAvatar}>
                {result.channel.title.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={styles.channelName}>{result.channel.title}</div>
                <div style={styles.channelMeta}>by {result.channel.author}</div>
              </div>
            </div>

            <div style={styles.resultsHeader}>
              <span style={styles.resultsTitle}>Latest Videos</span>
              <span style={styles.badge}>{result.videos.length} videos</span>
            </div>

            <div style={styles.videoList}>
              {result.videos.map((video) => (
                <a
                  key={video.id}
                  href={video.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-card"
                  style={styles.videoCard}
                >
                  <img
                    className="video-thumb"
                    style={styles.videoThumbnail}
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                  />
                  <div style={styles.videoInfo}>
                    <div style={styles.videoTitle}>{video.title}</div>
                    <div style={styles.videoMeta}>
                      {formatDate(video.published)}
                    </div>
                    <div style={styles.videoViews}>
                      {formatViews(video.views)}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
