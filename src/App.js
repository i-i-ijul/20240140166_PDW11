import React from "react";
import "./App.css";

function App() {
  return (
    <div className="forum-wrapper">
      <div className="animated-bg"></div>
      <div className="overlay"></div>

      <div className="forum-container">
        <div className="forum-card glass-panel">
          <div className="logo-placeholder">
            <span className="icon">🌌</span>
          </div>

          <h1>Domain UMY</h1>
          <p className="subtitle">Pusat Komunitas & Eksplorasi Dunia Game</p>

          <div className="stats-box">
            <div className="stat-item">
              <span className="stat-value">12.4K</span>
              <span className="stat-label">Player Online</span>
            </div>
            <div className="divider"></div>
            <div className="stat-item">
              <span className="stat-value">850+</span>
              <span className="stat-label">Server Aktif</span>
            </div>
          </div>

          <button className="main-btn pulse-glow">Start</button>
        </div>
      </div>
    </div>
  );
}

export default App;
