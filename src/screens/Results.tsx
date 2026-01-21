import { useGameStore } from '../state/gameStore';

export function Results() {
  const { 
    players,
    assignments, 
    crewWord, 
    imposterWord,
    mode,
    votes,
    playAgain 
  } = useGameStore();

  // Find imposters
  const imposters = assignments.filter(a => a.isImposter);
  const imposterNames = imposters.map(a => a.playerName);
  const crewMembers = assignments.filter(a => !a.isImposter);

  // Calculate vote tallies
  const voteTallies: Record<string, number> = {};
  for (const player of players) {
    voteTallies[player] = 0;
  }
  for (const votedFor of Object.values(votes)) {
    if (voteTallies[votedFor] !== undefined) {
      voteTallies[votedFor]++;
    }
  }

  // Sort players by votes received (descending)
  const sortedPlayers = [...players].sort((a, b) => voteTallies[b] - voteTallies[a]);

  // Determine outcome based on game state
  const maxVotes = Math.max(...Object.values(voteTallies), 0);
  const mostVoted = players.filter(p => voteTallies[p] === maxVotes);
  
  // Special cases
  const noImposters = imposters.length === 0;
  const allImposters = imposters.length === players.length;
  const imposterCaught = !noImposters && !allImposters && mostVoted.some(p => imposterNames.includes(p));

  // Determine outcome message
  let outcomeTitle: string;
  let outcomeMessage: string;
  let outcomeColor: string;
  let outcomeBgGradient: string;

  if (noImposters) {
    outcomeTitle = 'Plot Twist!';
    outcomeMessage = 'There were no imposters! Everyone was crew!';
    outcomeColor = 'var(--accent-secondary)';
    outcomeBgGradient = 'linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, rgba(0, 255, 136, 0.1) 100%)';
  } else if (allImposters) {
    outcomeTitle = 'Total Chaos!';
    outcomeMessage = 'Everyone was an imposter! No one to trust!';
    outcomeColor = 'var(--accent-primary)';
    outcomeBgGradient = 'linear-gradient(135deg, rgba(255, 51, 102, 0.1) 0%, rgba(255, 204, 0, 0.1) 100%)';
  } else if (imposterCaught) {
    outcomeTitle = 'Crew Wins!';
    outcomeMessage = `The imposter${imposters.length > 1 ? 's were' : ' was'} caught!`;
    outcomeColor = 'var(--accent-success)';
    outcomeBgGradient = 'linear-gradient(135deg, rgba(0, 255, 136, 0.1) 0%, rgba(0, 212, 255, 0.1) 100%)';
  } else {
    outcomeTitle = 'Imposter Wins!';
    outcomeMessage = `The imposter${imposters.length > 1 ? 's' : ''} escaped detection!`;
    outcomeColor = 'var(--accent-danger)';
    outcomeBgGradient = 'linear-gradient(135deg, rgba(255, 51, 102, 0.1) 0%, rgba(255, 68, 68, 0.1) 100%)';
  }

  return (
    <div className="screen bg-pattern animate-fade-in flex flex-col">
      <div className="text-center mb-6">
        <h2>Results</h2>
      </div>

      {/* Outcome banner */}
      <div 
        className="card mb-6" 
        style={{ 
          padding: '24px',
          background: outcomeBgGradient,
          borderColor: outcomeColor,
          textAlign: 'center',
        }}
      >
        <h3 style={{ 
          color: outcomeColor,
          marginBottom: '8px',
          fontSize: '1.5rem',
        }}>
          {outcomeTitle}
        </h3>
        <p className="text-muted">
          {outcomeMessage}
        </p>
      </div>

      {/* The imposters/crew section */}
      {noImposters ? (
        <div className="mb-6">
          <h3 style={{ marginBottom: '12px' }}>Everyone Was Crew!</h3>
          <div className="card" style={{ padding: '16px', borderColor: 'var(--accent-secondary)' }}>
            <p className="text-muted text-center">
              All {players.length} players were innocent crew members
            </p>
          </div>
        </div>
      ) : allImposters ? (
        <div className="mb-6">
          <h3 style={{ marginBottom: '12px' }}>Everyone Was An Imposter!</h3>
          <div className="card" style={{ padding: '16px', borderColor: 'var(--accent-primary)' }}>
            <p className="text-muted text-center">
              All {players.length} players were imposters
            </p>
          </div>
        </div>
      ) : (
        <div className="mb-6">
          <h3 style={{ marginBottom: '12px' }}>
            {imposters.length} Imposter{imposters.length > 1 ? 's' : ''}, {crewMembers.length} Crew
          </h3>
          <div className="flex flex-col gap-2">
            {imposters.map((imp) => (
              <div 
                key={imp.playerName}
                className="card"
                style={{ 
                  padding: '16px',
                  borderColor: 'var(--accent-primary)',
                }}
              >
                <div className="flex justify-between items-center">
                  <span style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                    {imp.playerName}
                  </span>
                  <span className="badge badge-imposter">Imposter</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* The words */}
      <div className="mb-6">
        <h3 style={{ marginBottom: '12px' }}>The Words</h3>
        <div className="card" style={{ padding: '16px' }}>
          <div className="flex justify-between items-center mb-2">
            <span className="text-muted">Crew Word</span>
            <span style={{ 
              fontFamily: 'var(--font-mono)', 
              fontWeight: 600,
              color: 'var(--accent-secondary)'
            }}>
              {crewWord}
            </span>
          </div>
          {mode === 'different-word' && imposterWord && (
            <div className="flex justify-between items-center">
              <span className="text-muted">Imposter Word</span>
              <span style={{ 
                fontFamily: 'var(--font-mono)', 
                fontWeight: 600,
                color: 'var(--accent-primary)'
              }}>
                {imposterWord}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Vote breakdown */}
      <div className="mb-6 flex-1">
        <h3 style={{ marginBottom: '12px' }}>Vote Breakdown</h3>
        <div className="flex flex-col gap-2 scroll-container">
          {sortedPlayers.map((player) => {
            const isImposter = imposterNames.includes(player);
            const voteCount = voteTallies[player];
            const maxPossibleVotes = players.length - 1; // Can't vote for yourself
            const percentage = maxPossibleVotes > 0 ? (voteCount / maxPossibleVotes) * 100 : 0;
            
            return (
              <div key={player} className="card" style={{ padding: '12px 16px' }}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <span style={{ fontWeight: 500 }}>{player}</span>
                    {isImposter && (
                      <span className="badge badge-imposter" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                        Imposter
                      </span>
                    )}
                  </div>
                  <span className="text-mono text-small">
                    {voteCount} vote{voteCount !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="vote-bar">
                  <div 
                    className="vote-bar-fill" 
                    style={{ 
                      width: `${percentage}%`,
                      background: isImposter ? 'var(--accent-primary)' : 'var(--accent-secondary)'
                    }} 
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button
        className="btn btn-primary btn-large btn-full"
        onClick={playAgain}
      >
        Play Again
      </button>
    </div>
  );
}
