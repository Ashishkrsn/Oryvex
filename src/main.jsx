import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ORYVEX application render error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ minHeight: '100vh', padding: '48px 24px', background: '#050811', color: '#f7f8fc', fontFamily: 'Arial, sans-serif' }}>
          <div style={{ maxWidth: 760, margin: '8vh auto', padding: 32, border: '1px solid #263b64', borderRadius: 16, background: '#0a1020' }}>
            <p style={{ color: '#438dff', letterSpacing: 2, fontSize: 12, fontWeight: 700 }}>ORYVEX · APPLICATION ERROR</p>
            <h1 style={{ fontSize: 28, margin: '12px 0' }}>The page could not be rendered.</h1>
            <p style={{ color: '#aab3c5', lineHeight: 1.6 }}>A component encountered an error. Open the browser developer console (F12) and check the message below.</p>
            <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', padding: 16, borderRadius: 8, background: '#050811', color: '#ffb4b4', fontSize: 13 }}>{String(this.state.error?.stack || this.state.error)}</pre>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Missing #root element. Check index.html.');
}

createRoot(rootElement).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>,
);
