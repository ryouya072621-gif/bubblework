import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { LoginPage, DemoPage } from './pages';
import './index.css';

// デモモード（Firebase設定なしで動作確認用）
const isDemoMode = !import.meta.env.VITE_FIREBASE_API_KEY ||
                   import.meta.env.VITE_FIREBASE_API_KEY === 'demo-api-key';

function App() {
  // デモモードの場合は認証なしで3Dシーンを表示
  if (isDemoMode) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<DemoPage />} />
        </Routes>
        <Toaster
          position="bottom-right"
          toastOptions={{
            className: 'glass-card',
            style: {
              background: 'rgba(15, 23, 42, 0.9)',
              color: '#fff',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            },
          }}
        />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DemoPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster
          position="bottom-right"
          toastOptions={{
            className: 'glass-card',
            style: {
              background: 'rgba(15, 23, 42, 0.9)',
              color: '#fff',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
