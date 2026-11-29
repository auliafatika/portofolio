import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

try {
  const redirect = sessionStorage.getItem('spa-redirect')
  if (redirect) {
    sessionStorage.removeItem('spa-redirect')
    const url = new URL(redirect, window.location.origin)
    window.history.replaceState({ route: url.pathname }, '', redirect)
  }
} catch {
  // Storage can be unavailable in private browsing; normal path parsing still works.
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
