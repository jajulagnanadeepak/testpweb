import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <main className="page">
      <section className="card">
        <div className="eyebrow">PWEB DEPLOYMENT TEST</div>
        <h1>Failure recovery test site</h1>
        <p className="intro">
          This is a safe sample application for testing failed builds and
          confirming that an existing live deployment remains available.
        </p>
        <div className="status">
          <span className="dot" />
          <span>Valid build configuration</span>
        </div>
        <p className="hint">
          Expected successful build command: <code>npm run build</code>
        </p>
        <footer>Sample project · Version 1.0.0</footer>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
