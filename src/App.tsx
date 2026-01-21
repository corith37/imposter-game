import { useState, useEffect } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { useGameStore } from './state/gameStore';
import { Setup } from './screens/Setup';
import { RevealList } from './screens/RevealList';
import { Card } from './screens/Card';
import { Discussion } from './screens/Discussion';
import { Voting } from './screens/Voting';
import { Results } from './screens/Results';
import { InstallHelp } from './screens/InstallHelp';
import { WordPackManager } from './screens/WordPackManager';

// App version for debugging
const APP_VERSION = '1.0.0';

type OverlayScreen = 'none' | 'install-help' | 'word-packs';

function App() {
  const { phase } = useGameStore();
  const [overlayScreen, setOverlayScreen] = useState<OverlayScreen>('none');

  // PWA update handling
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered:', r);
    },
    onRegisterError(error) {
      console.log('SW registration error', error);
    },
  });

  // Prevent accidental navigation during card view
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (phase === 'card' || phase === 'reveal') {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    const handlePopState = (e: PopStateEvent) => {
      if (phase === 'card') {
        e.preventDefault();
        window.history.pushState(null, '', window.location.href);
      }
    };

    // Push initial state to prevent back navigation issues
    if (phase === 'card' || phase === 'reveal') {
      window.history.pushState(null, '', window.location.href);
    }

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [phase]);

  // Render overlay screens
  if (overlayScreen === 'install-help') {
    return <InstallHelp onClose={() => setOverlayScreen('none')} />;
  }

  if (overlayScreen === 'word-packs') {
    return <WordPackManager onClose={() => setOverlayScreen('none')} />;
  }

  // Render game screens based on phase
  const renderScreen = () => {
    switch (phase) {
      case 'setup':
        return (
          <Setup
            onOpenWordPacks={() => setOverlayScreen('word-packs')}
            onOpenInstallHelp={() => setOverlayScreen('install-help')}
          />
        );
      case 'reveal':
        return <RevealList />;
      case 'card':
        return <Card />;
      case 'discussion':
        return <Discussion />;
      case 'voting':
        return <Voting />;
      case 'results':
        return <Results />;
      default:
        return <Setup
          onOpenWordPacks={() => setOverlayScreen('word-packs')}
          onOpenInstallHelp={() => setOverlayScreen('install-help')}
        />;
    }
  };

  return (
    <>
      {renderScreen()}
      
      {/* PWA Update Toast */}
      {needRefresh && (
        <div className="toast">
          <span>Update available!</span>
          <button
            className="btn btn-primary"
            style={{ padding: '8px 16px', minHeight: 'auto' }}
            onClick={() => updateServiceWorker(true)}
          >
            Reload
          </button>
          <button
            className="btn btn-ghost btn-icon"
            onClick={() => setNeedRefresh(false)}
            aria-label="Dismiss"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      )}

      {/* Version indicator (for debugging) */}
      <div 
        style={{ 
          position: 'fixed',
          bottom: 'max(8px, env(safe-area-inset-bottom))',
          right: '8px',
          fontSize: '0.625rem',
          color: 'var(--text-muted)',
          opacity: 0.5,
          pointerEvents: 'none',
        }}
      >
        v{APP_VERSION}
      </div>
    </>
  );
}

export default App;
