import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/global.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Terjadi kesalahan tampilan.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100dvh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            textAlign: 'center',
            background: '#FAF5EF',
            color: '#3B281E',
            fontFamily: 'system-ui, sans-serif',
            gap: 12,
          }}
        >
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Ups, ada kendala memuat halaman</h2>
          <p style={{ fontSize: 13, opacity: 0.8, maxWidth: 360 }}>{this.state.message}</p>
          <button
            type="button"
            onClick={() => {
              try {
                localStorage.clear();
                sessionStorage.clear();
              } catch {
                // ignore
              }
              window.location.reload();
            }}
            style={{
              padding: '10px 18px',
              borderRadius: 999,
              border: 'none',
              background: '#9C6B4E',
              color: '#FFFFFF',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Bersihkan Cache &amp; Muat Ulang
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
