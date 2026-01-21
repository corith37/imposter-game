import { useState, useEffect, useCallback, useRef } from 'react';
import { useGameStore } from '../state/gameStore';

const DEFAULT_TIME = 3 * 60; // 3 minutes in seconds

export function Discussion() {
  const { discussionOrder, startVoting } = useGameStore();
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = useCallback(() => {
    setIsRunning(true);
  }, []);

  const pauseTimer = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(DEFAULT_TIME);
  }, []);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  return (
    <div className="screen bg-pattern animate-fade-in flex flex-col">
      <div className="text-center mb-6">
        <h2>Discussion Time</h2>
        <p className="text-muted">Everyone gives clues about the word</p>
      </div>

      {/* Timer */}
      <div className="card mb-6" style={{ padding: '32px' }}>
        <div 
          className="timer-display"
          style={{ 
            color: timeLeft <= 30 ? 'var(--accent-danger)' : 'var(--text-primary)',
            animation: timeLeft <= 10 && isRunning ? 'pulse 1s infinite' : 'none'
          }}
        >
          {formatTime(timeLeft)}
        </div>
        <div className="timer-controls">
          {!isRunning ? (
            <button className="btn btn-primary" onClick={startTimer} disabled={timeLeft === 0}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
              Start
            </button>
          ) : (
            <button className="btn btn-secondary" onClick={pauseTimer}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="4" width="4" height="16"/>
                <rect x="14" y="4" width="4" height="16"/>
              </svg>
              Pause
            </button>
          )}
          <button className="btn btn-ghost" onClick={resetTimer}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
            </svg>
            Reset
          </button>
        </div>
      </div>

      {/* Suggested clue order */}
      <div className="mb-4">
        <h3>Suggested Speaking Order</h3>
        <p className="text-small text-muted mb-4">
          Each player gives a one-word clue about the word
        </p>
      </div>

      <div className="order-list scroll-container flex-1">
        {discussionOrder.map((player, index) => (
          <div key={player} className="order-item">
            <span className="order-number">{index + 1}</span>
            <span style={{ fontWeight: 500 }}>{player}</span>
          </div>
        ))}
      </div>

      <div className="spacer" style={{ minHeight: '24px' }} />

      <button
        className="btn btn-primary btn-large btn-full"
        onClick={startVoting}
      >
        Start Voting
      </button>
    </div>
  );
}
