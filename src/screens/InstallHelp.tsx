interface InstallHelpProps {
  onClose: () => void;
}

export function InstallHelp({ onClose }: InstallHelpProps) {
  return (
    <div className="screen bg-pattern animate-fade-in flex flex-col">
      {/* Header */}
      <div className="header">
        <button className="btn btn-icon btn-ghost" onClick={onClose} aria-label="Back">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
        </button>
        <span className="header-title">Install on iPhone</span>
      </div>

      <div className="scroll-container flex-1">
        <p className="text-muted mb-6">
          Add Imposter to your home screen for the best experience - works offline and launches instantly!
        </p>

        {/* Step 1 */}
        <div className="card mb-4">
          <div className="flex items-center gap-4 mb-3">
            <div 
              className="flex items-center justify-center"
              style={{
                width: '48px',
                height: '48px',
                background: 'var(--bg-elevated)',
                borderRadius: '12px',
                flexShrink: 0,
              }}
            >
              <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--accent-primary)' }}>1</span>
            </div>
            <div>
              <h3 style={{ marginBottom: '4px' }}>Open in Safari</h3>
              <p className="text-small text-muted">
                This feature only works in Safari browser
              </p>
            </div>
          </div>
          <div 
            className="flex items-center gap-3" 
            style={{ 
              padding: '12px', 
              background: 'var(--bg-secondary)', 
              borderRadius: 'var(--border-radius-sm)' 
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
            </svg>
            <span className="text-small">Safari Browser</span>
          </div>
        </div>

        {/* Step 2 */}
        <div className="card mb-4">
          <div className="flex items-center gap-4 mb-3">
            <div 
              className="flex items-center justify-center"
              style={{
                width: '48px',
                height: '48px',
                background: 'var(--bg-elevated)',
                borderRadius: '12px',
                flexShrink: 0,
              }}
            >
              <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--accent-primary)' }}>2</span>
            </div>
            <div>
              <h3 style={{ marginBottom: '4px' }}>Tap Share Button</h3>
              <p className="text-small text-muted">
                Find it at the bottom of the screen
              </p>
            </div>
          </div>
          <div 
            className="flex items-center gap-3" 
            style={{ 
              padding: '12px', 
              background: 'var(--bg-secondary)', 
              borderRadius: 'var(--border-radius-sm)' 
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
              <polyline points="16 6 12 2 8 6"/>
              <line x1="12" y1="2" x2="12" y2="15"/>
            </svg>
            <span className="text-small">Share Button (square with arrow)</span>
          </div>
        </div>

        {/* Step 3 */}
        <div className="card mb-4">
          <div className="flex items-center gap-4 mb-3">
            <div 
              className="flex items-center justify-center"
              style={{
                width: '48px',
                height: '48px',
                background: 'var(--bg-elevated)',
                borderRadius: '12px',
                flexShrink: 0,
              }}
            >
              <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--accent-primary)' }}>3</span>
            </div>
            <div>
              <h3 style={{ marginBottom: '4px' }}>Add to Home Screen</h3>
              <p className="text-small text-muted">
                Scroll down in the share menu
              </p>
            </div>
          </div>
          <div 
            className="flex items-center gap-3" 
            style={{ 
              padding: '12px', 
              background: 'var(--bg-secondary)', 
              borderRadius: 'var(--border-radius-sm)' 
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <line x1="12" y1="8" x2="12" y2="16"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            <span className="text-small">"Add to Home Screen"</span>
          </div>
        </div>

        {/* Step 4 */}
        <div className="card mb-4">
          <div className="flex items-center gap-4 mb-3">
            <div 
              className="flex items-center justify-center"
              style={{
                width: '48px',
                height: '48px',
                background: 'var(--bg-elevated)',
                borderRadius: '12px',
                flexShrink: 0,
              }}
            >
              <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--accent-primary)' }}>4</span>
            </div>
            <div>
              <h3 style={{ marginBottom: '4px' }}>Launch from Home Screen</h3>
              <p className="text-small text-muted">
                Tap the new Imposter icon
              </p>
            </div>
          </div>
          <div 
            className="flex items-center gap-3" 
            style={{ 
              padding: '12px', 
              background: 'var(--bg-secondary)', 
              borderRadius: 'var(--border-radius-sm)' 
            }}
          >
            <div 
              style={{
                width: '32px',
                height: '32px',
                background: 'var(--bg-primary)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-color)',
              }}
            >
              <span style={{ color: 'var(--accent-primary)', fontWeight: 900 }}>?</span>
            </div>
            <span className="text-small">Imposter app icon</span>
          </div>
        </div>

        {/* Benefits */}
        <div className="card" style={{ background: 'rgba(0, 212, 255, 0.05)', borderColor: 'var(--accent-secondary)' }}>
          <h3 style={{ color: 'var(--accent-secondary)', marginBottom: '12px' }}>
            Why install?
          </h3>
          <ul style={{ 
            listStyle: 'none', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '8px' 
          }}>
            <li className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span className="text-small">Works offline - no internet needed</span>
            </li>
            <li className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span className="text-small">Full screen experience</span>
            </li>
            <li className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span className="text-small">Instant launch from home screen</span>
            </li>
            <li className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span className="text-small">No App Store required</span>
            </li>
          </ul>
        </div>
      </div>

      <button
        className="btn btn-primary btn-large btn-full"
        onClick={onClose}
        style={{ marginTop: '24px' }}
      >
        Got it!
      </button>
    </div>
  );
}
