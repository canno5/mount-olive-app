import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './hook/useAuth'
// import './component/js/script.js'
createRoot(document.getElementById('root')).render(
  <AuthProvider>
  <BrowserRouter>
  <StrictMode>
    <App />
  </StrictMode></BrowserRouter>
  </AuthProvider>,
)
