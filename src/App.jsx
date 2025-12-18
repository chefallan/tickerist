import { useEffect, useRef, useState } from 'react';
import './App.css';

export default function App() {
  const containerRef = useRef(null);
  const scriptRef = useRef(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    // Load the CoinGecko widget script
    if (!scriptRef.current) {
      const script = document.createElement('script');
      script.src = 'https://widgets.coingecko.com/gecko-coin-ticker-widget.js';
      script.async = true;
      document.body.appendChild(script);
      scriptRef.current = script;
    }

    // Set up auto soft refresh every 30 seconds
    const refreshInterval = setInterval(() => {
      if (containerRef.current) {
        // Remove old widget
        const oldWidget = containerRef.current.querySelector('gecko-coin-ticker-widget');
        if (oldWidget) {
          oldWidget.remove();
        }

        // Recreate the widget element
        const newWidget = document.createElement('gecko-coin-ticker-widget');
        newWidget.setAttribute('locale', 'en');
        newWidget.setAttribute('dark-mode', 'true');
        newWidget.setAttribute('outlined', 'true');
        newWidget.setAttribute('coin-id', 'solana');
        newWidget.setAttribute('initial-currency', 'usd');

        containerRef.current.appendChild(newWidget);

        // Trigger widget re-render if available
        if (window.customElements) {
          window.customElements.upgrade(newWidget);
        }

        setLastUpdate(new Date());
      }
    }, 30000); // Refresh every 30 seconds

    return () => {
      clearInterval(refreshInterval);
    };
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="app-wrapper">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="app-title">Tickerist</h1>
            <p className="app-subtitle">Real-time Solana Price Tracker</p>
          </div>
          <div className="header-right">
            <div className="update-info">
              <span className="update-label">Last Updated:</span>
              <span className="update-time">{formatTime(lastUpdate)}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <div className="ticker-container">
          <div className="ticker-card">
            <div className="card-header">
              <h2>Solana (SOL)</h2>
              <div className="refresh-indicator">
                <span className="pulse-dot"></span>
                <span className="refresh-text">Live Data</span>
              </div>
            </div>
            
            <div ref={containerRef} className="ticker-widget">
              <gecko-coin-ticker-widget
                locale="en"
                dark-mode="true"
                outlined="true"
                coin-id="solana"
                initial-currency="usd"
              ></gecko-coin-ticker-widget>
            </div>

            <div className="card-footer">
              <p className="footer-text">Updates every 30 seconds • CoinGecko API</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>&copy; 2025 Tickerist. Real-time cryptocurrency tracking.</p>
      </footer>
    </div>
  );
}
