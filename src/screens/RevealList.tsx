import { useGameStore } from '../state/gameStore';

export function RevealList() {
  const { players, viewedPlayers, selectPlayer } = useGameStore();

  const progress = viewedPlayers.length;
  const total = players.length;

  return (
    <div className="screen bg-pattern animate-fade-in">
      <div className="text-center mb-6">
        <h2>Tap Your Name</h2>
        <p className="text-muted">to view your secret card</p>
      </div>

      {/* Progress indicator */}
      <div className="card mb-6" style={{ padding: '12px 16px' }}>
        <div className="flex justify-between items-center mb-2">
          <span className="text-small text-muted">Progress</span>
          <span className="text-small text-mono">{progress}/{total}</span>
        </div>
        <div className="vote-bar">
          <div 
            className="vote-bar-fill" 
            style={{ 
              width: `${(progress / total) * 100}%`,
              background: 'var(--accent-secondary)'
            }} 
          />
        </div>
      </div>

      {/* Player list */}
      <div className="flex flex-col gap-3 scroll-container flex-1">
        {players.map((player) => {
          const isCompleted = viewedPlayers.includes(player);
          
          return (
            <button
              key={player}
              className={`player-item ${isCompleted ? 'completed' : ''}`}
              onClick={() => !isCompleted && selectPlayer(player)}
              disabled={isCompleted}
              style={{ 
                minHeight: '64px',
                fontSize: '1.125rem',
              }}
            >
              <span style={{ fontWeight: 600 }}>{player}</span>
              {isCompleted ? (
                <span className="badge badge-success">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Done
                </span>
              ) : (
                <span className="badge badge-pending">Tap to view</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Hint at bottom */}
      <div className="text-center mt-auto" style={{ paddingTop: '24px' }}>
        <p className="text-small text-muted">
          {progress === 0 
            ? "Pass the phone to each player privately"
            : progress < total 
              ? `${total - progress} player${total - progress === 1 ? '' : 's'} remaining`
              : "All players have viewed their cards!"
          }
        </p>
      </div>
    </div>
  );
}
