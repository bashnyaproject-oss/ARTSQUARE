import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// Используем ОРИГИНАЛЬНЫЙ полный ArtSquare со всеми страницами
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// Simple theme toggle: use window.__artsquare_toggleTheme()
window.__artsquare_toggleTheme = function() {
  document.documentElement.classList.toggle('dark')
}



