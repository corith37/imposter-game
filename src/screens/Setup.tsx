import { useState, useEffect } from 'react';
import { useGameStore } from '../state/gameStore';
import { canStartGame, validatePlayerName, MAX_PLAYERS, MIN_PLAYERS } from '../utils/validation';

interface SetupProps {
  onOpenWordPacks: () => void;
  onOpenInstallHelp: () => void;
}

export function Setup({ onOpenWordPacks, onOpenInstallHelp }: SetupProps) {
  const {
    players,
    imposterOdds,
    mode,
    selectedCategoryId,
    categories,
    addPlayer,
    removePlayer,
    setImposterOdds,
    setMode,
    setSelectedCategory,
    startGame,
    loadCategories,
  } = useGameStore();

  const [newPlayerName, setNewPlayerName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const selectedCategory = categories.find(c => c.id === selectedCategoryId);
  
  // Filter categories based on mode
  const availableCategories = categories.filter(cat => 
    mode === 'no-word' ? cat.words.length > 0 : cat.pairs.length > 0
  );

  // Auto-select first available category if current selection doesn't work
  useEffect(() => {
    if (!availableCategories.find(c => c.id === selectedCategoryId) && availableCategories.length > 0) {
      setSelectedCategory(availableCategories[0].id);
    }
  }, [mode, availableCategories, selectedCategoryId, setSelectedCategory]);

  const handleAddPlayer = () => {
    const validation = validatePlayerName(newPlayerName, players);
    if (!validation.valid) {
      setError(validation.error || 'Invalid name');
      return;
    }
    addPlayer(newPlayerName.trim());
    setNewPlayerName('');
    setError(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddPlayer();
    }
  };

  const handleStartGame = () => {
    const validation = canStartGame(players, imposterOdds, selectedCategory, mode);
    if (!validation.valid) {
      setError(validation.error || 'Cannot start game');
      return;
    }
    setError(null);
    startGame();
  };

  const gameValidation = canStartGame(players, imposterOdds, selectedCategory, mode);

  // Calculate expected imposters based on odds
  const expectedImposters = players.length > 0 
    ? Math.round((imposterOdds / 100) * players.length * 10) / 10 
    : 0;

  return (
    <div className="screen bg-pattern animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1>Imposter</h1>
          <p className="text-muted text-small">Social deduction party game</p>
        </div>
        <div className="relative">
          <button 
            className="btn btn-icon btn-ghost"
            onClick={() => setShowMenu(!showMenu)}
            aria-label="Settings"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </button>
          {showMenu && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 top-full mt-2 z-20 card card-elevated" style={{ minWidth: '200px' }}>
                <button 
                  className="btn btn-ghost btn-full justify-start"
                  onClick={() => { onOpenWordPacks(); setShowMenu(false); }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  </svg>
                  Word Packs
                </button>
                <button 
                  className="btn btn-ghost btn-full justify-start"
                  onClick={() => { onOpenInstallHelp(); setShowMenu(false); }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
                    <line x1="12" y1="18" x2="12.01" y2="18"/>
                  </svg>
                  Install on iPhone
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Players section */}
      <div className="form-group">
        <label className="form-label">
          Players ({players.length}/{MAX_PLAYERS})
        </label>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            className="input flex-1"
            placeholder="Enter player name"
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={20}
            disabled={players.length >= MAX_PLAYERS}
          />
          <button
            className="btn btn-primary"
            onClick={handleAddPlayer}
            disabled={!newPlayerName.trim() || players.length >= MAX_PLAYERS}
          >
            Add
          </button>
        </div>
        
        {/* Player list */}
        <div className="flex flex-col gap-2 scroll-container" style={{ maxHeight: '200px' }}>
          {players.map((player) => (
            <div key={player} className="player-item">
              <span>{player}</span>
              <button
                className="btn btn-icon btn-ghost"
                onClick={() => removePlayer(player)}
                aria-label={`Remove ${player}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          ))}
          {players.length === 0 && (
            <p className="text-muted text-center" style={{ padding: '24px' }}>
              Add at least {MIN_PLAYERS} players to start
            </p>
          )}
        </div>
      </div>

      <div className="divider" />

      {/* Game settings */}
      <div className="form-group">
        <label className="form-label">
          Imposter Odds: {imposterOdds}%
        </label>
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={imposterOdds}
          onChange={(e) => setImposterOdds(Number(e.target.value))}
          className="slider"
          style={{
            width: '100%',
            height: '8px',
            borderRadius: '4px',
            background: `linear-gradient(to right, var(--accent-primary) ${imposterOdds}%, var(--bg-secondary) ${imposterOdds}%)`,
            appearance: 'none',
            cursor: 'pointer',
          }}
        />
        <div className="flex justify-between text-small text-muted" style={{ marginTop: '8px' }}>
          <span>0% (no imposters)</span>
          <span>100% (all imposters)</span>
        </div>
        <p className="text-muted text-small" style={{ marginTop: '8px', textAlign: 'center' }}>
          {players.length > 0 ? (
            <>
              ~{expectedImposters} expected imposter{expectedImposters !== 1 ? 's' : ''} out of {players.length} players
              <br />
              <span style={{ fontSize: '0.75rem' }}>
                (Each player has {imposterOdds}% chance to be imposter)
              </span>
            </>
          ) : (
            'Each player has a random chance to be an imposter'
          )}
        </p>
      </div>

      <div className="form-group">
        <label className="form-label">Imposter Mode</label>
        <div className="toggle-group">
          <button
            className={`toggle-option ${mode === 'no-word' ? 'active' : ''}`}
            onClick={() => setMode('no-word')}
          >
            No Word
          </button>
          <button
            className={`toggle-option ${mode === 'different-word' ? 'active' : ''}`}
            onClick={() => setMode('different-word')}
          >
            Different Word
          </button>
        </div>
        <p className="text-muted text-small" style={{ marginTop: '8px' }}>
          {mode === 'no-word' 
            ? "Imposter doesn't know the word" 
            : "Imposter gets a similar but different word"
          }
        </p>
      </div>

      <div className="form-group">
        <label className="form-label">Category</label>
        <select
          className="select"
          value={selectedCategoryId}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {availableCategories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name} ({mode === 'no-word' ? cat.words.length : cat.pairs.length})
            </option>
          ))}
        </select>
      </div>

      <div className="spacer" />

      {/* Error message */}
      {error && (
        <p className="text-small" style={{ color: 'var(--accent-danger)', marginBottom: '16px', textAlign: 'center' }}>
          {error}
        </p>
      )}

      {/* Start button */}
      <button
        className="btn btn-primary btn-large btn-full"
        onClick={handleStartGame}
        disabled={!gameValidation.valid}
      >
        Start Game
      </button>
    </div>
  );
}
