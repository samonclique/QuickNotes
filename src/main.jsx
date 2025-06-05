import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './context/AuthContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      {/* AuthProvider wraps the App to provide authentication context */}
      {/* This allows components within App to access auth state and functions */}
      {/* For example, components can use useAuth to access user state, login, signup, etc. */}
      {/* This is useful for managing user authentication throughout the app */}
      <App />
    </AuthProvider>
  </StrictMode>,
)
