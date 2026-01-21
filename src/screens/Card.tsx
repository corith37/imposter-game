import { useGameStore } from '../state/gameStore';

export function Card() {
  const { 
    currentViewer, 
    assignments, 
    cardState,
    categoryName,
    imposterNames,
    revealCard,
    hideCard,
    backToNames 
  } = useGameStore();

  // Find the current player's assignment
  const assignment = assignments.find(a => a.playerName === currentViewer);
  
  if (!assignment) {
    return (
      <div className="screen bg-pattern flex items-center justify-center">
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  const isImposter = assignment.isImposter;
  const word = assignment.word;
  
  // Get other imposters (excluding current player)
  const otherImposters = imposterNames.filter(name => name !== currentViewer);

  // Hidden state - tap to reveal
  if (cardState === 'hidden') {
    return (
      <div className="screen bg-pattern animate-fade-in flex flex-col">
        <div className="text-center mb-6">
          <p className="text-muted">{currentViewer}'s turn</p>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <button
            className="role-card"
            onClick={revealCard}
            style={{ 
              cursor: 'pointer',
              width: '100%',
              maxWidth: '320px',
            }}
          >
            <div className="animate-pulse">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>
            <p className="text-muted" style={{ marginTop: '24px', fontSize: '1.25rem' }}>
              Tap to reveal your role
            </p>
          </button>
        </div>

        <p className="text-small text-muted text-center">
          Make sure no one else can see your screen
        </p>
      </div>
    );
  }

  // Revealed state - show role and word
  if (cardState === 'revealed') {
    return (
      <div className="screen bg-pattern animate-scale-in flex flex-col">
        <div className="text-center mb-6">
          <p className="text-muted">{currentViewer}</p>
        </div>

        <div className="flex-1 flex items-center justify-center" style={{ overflow: 'auto' }}>
          <div 
            className={`role-card ${isImposter ? 'imposter' : 'crew'} blur-content revealed`}
            style={{ 
              width: '100%',
              maxWidth: '320px',
              minHeight: 'auto',
            }}
          >
            {isImposter ? (
              <>
                <span 
                  className="role-title"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Imposter
                </span>
                
                {/* Show category to imposter */}
                <p className="text-small" style={{ 
                  color: 'var(--accent-warning)', 
                  marginBottom: '12px',
                  padding: '4px 12px',
                  background: 'rgba(255, 204, 0, 0.1)',
                  borderRadius: '8px',
                }}>
                  Category: {categoryName}
                </p>
                
                {word ? (
                  <>
                    <p className="text-small text-muted" style={{ marginBottom: '8px' }}>
                      Your word is
                    </p>
                    <span className="role-word" style={{ color: 'var(--accent-primary)' }}>
                      {word}
                    </span>
                    <p className="text-small text-muted" style={{ marginTop: '12px' }}>
                      (Different from the crew's word)
                    </p>
                  </>
                ) : (
                  <p className="text-muted" style={{ marginTop: '8px', fontSize: '1rem' }}>
                    You don't know the word.<br/>
                    Blend in and don't get caught!
                  </p>
                )}

                {/* Show other imposters if there are any */}
                {otherImposters.length > 0 && (
                  <div style={{ 
                    marginTop: '20px', 
                    padding: '12px',
                    background: 'rgba(255, 51, 102, 0.1)',
                    borderRadius: '12px',
                    width: '100%',
                  }}>
                    <p className="text-small" style={{ 
                      color: 'var(--accent-primary)',
                      marginBottom: '8px',
                      fontWeight: 600,
                    }}>
                      Fellow Imposter{otherImposters.length > 1 ? 's' : ''}:
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
                      {otherImposters.map(name => (
                        <span 
                          key={name}
                          className="badge badge-imposter"
                          style={{ fontSize: '0.875rem' }}
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {imposterNames.length === 1 && (
                  <p className="text-small text-muted" style={{ marginTop: '16px' }}>
                    You're the only imposter!
                  </p>
                )}
              </>
            ) : (
              <>
                <span 
                  className="role-title"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  Crew
                </span>
                <p className="text-small text-muted" style={{ marginBottom: '8px' }}>
                  The secret word is
                </p>
                <span className="role-word" style={{ color: 'var(--accent-secondary)' }}>
                  {word}
                </span>
                <p className="text-small text-muted" style={{ marginTop: '16px' }}>
                  Find the imposter{imposterNames.length !== 1 ? 's' : ''}!
                </p>
              </>
            )}
          </div>
        </div>

        <button
          className="btn btn-secondary btn-large btn-full"
          onClick={hideCard}
          style={{ marginTop: '16px' }}
        >
          Hide Card
        </button>
      </div>
    );
  }

  // Re-hidden state - ready to pass phone
  return (
    <div className="screen bg-pattern animate-fade-in flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="card" style={{ padding: '40px 32px', maxWidth: '320px' }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <h2 style={{ marginBottom: '8px' }}>Card Hidden</h2>
          <p className="text-muted">
            Hand the phone back to the game host
          </p>
        </div>
      </div>

      <button
        className="btn btn-primary btn-large btn-full"
        onClick={backToNames}
      >
        Back to Names
      </button>
    </div>
  );
}
