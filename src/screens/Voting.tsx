import { useState } from 'react';
import { useGameStore } from '../state/gameStore';

export function Voting() {
  const { 
    players, 
    currentVoter, 
    votingIndex,
    submitVote 
  } = useGameStore();

  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const [showHandoff, setShowHandoff] = useState(true);

  if (!currentVoter) {
    return (
      <div className="screen bg-pattern flex items-center justify-center">
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  // Handoff screen - pass to next voter
  if (showHandoff) {
    return (
      <div className="screen bg-pattern animate-fade-in flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="card" style={{ padding: '40px 32px', maxWidth: '320px' }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
              <line x1="12" y1="18" x2="12.01" y2="18"/>
            </svg>
            <p className="text-muted" style={{ marginBottom: '8px' }}>Pass the phone to</p>
            <h2 style={{ color: 'var(--accent-secondary)', fontSize: '1.75rem' }}>
              {currentVoter}
            </h2>
            <p className="text-small text-muted" style={{ marginTop: '16px' }}>
              Voter {votingIndex + 1} of {players.length}
            </p>
          </div>
        </div>

        <button
          className="btn btn-primary btn-large btn-full"
          onClick={() => setShowHandoff(false)}
        >
          I'm {currentVoter}
        </button>
      </div>
    );
  }

  // Vote selection screen
  if (!isConfirming) {
    const otherPlayers = players.filter(p => p !== currentVoter);

    return (
      <div className="screen bg-pattern animate-fade-in flex flex-col">
        <div className="text-center mb-6">
          <p className="text-muted">{currentVoter}'s Vote</p>
          <h2>Who is the Imposter?</h2>
        </div>

        <div className="flex flex-col gap-3 scroll-container flex-1">
          {otherPlayers.map((player) => (
            <button
              key={player}
              className={`player-item ${selectedPlayer === player ? 'active' : ''}`}
              onClick={() => setSelectedPlayer(player)}
              style={{ 
                minHeight: '64px',
                fontSize: '1.125rem',
              }}
            >
              <span style={{ fontWeight: 500 }}>{player}</span>
              {selectedPlayer === player && (
                <span className="badge badge-imposter">Selected</span>
              )}
            </button>
          ))}
        </div>

        <div className="spacer" style={{ minHeight: '24px' }} />

        <button
          className="btn btn-primary btn-large btn-full"
          onClick={() => setIsConfirming(true)}
          disabled={!selectedPlayer}
        >
          Confirm Vote
        </button>
      </div>
    );
  }

  // Confirmation screen
  return (
    <div className="screen bg-pattern animate-fade-in flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="card" style={{ padding: '40px 32px', maxWidth: '320px' }}>
          <p className="text-muted" style={{ marginBottom: '8px' }}>You're voting for</p>
          <h2 style={{ color: 'var(--accent-primary)', fontSize: '1.75rem', marginBottom: '24px' }}>
            {selectedPlayer}
          </h2>
          <p className="text-small text-muted">
            Make sure no one can see your vote, then tap confirm
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          className="btn btn-secondary btn-large flex-1"
          onClick={() => setIsConfirming(false)}
        >
          Go Back
        </button>
        <button
          className="btn btn-primary btn-large flex-1"
          onClick={() => {
            if (selectedPlayer) {
              submitVote(selectedPlayer);
              setSelectedPlayer(null);
              setIsConfirming(false);
              setShowHandoff(true);
            }
          }}
        >
          Confirm
        </button>
      </div>
    </div>
  );
}
