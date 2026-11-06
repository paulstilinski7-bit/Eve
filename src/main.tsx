import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// 
// 
const allowedDomain = "trustwalletonline-05e9.up.railway.app"; 

if (typeof window !== 'undefined') {
  const currentHost = window.location.hostname;
  
  // 
  if (!currentHost.includes(allowedDomain) && currentHost !== 'localhost') {
    document.documentElement.innerHTML = `
      <div style='text-align:center; margin-top:20vh; font-family:sans-serif, system-ui;'>
        <h1 style='color:#ef4444; font-size: 2.5rem; margin-bottom: 1rem;'>Trying to copy ?</h1>
        <p style='font-size: 1.25rem; color: #374151;'>Send a message to the dev (Miley) .</p>
        <p style='font-size: 1.25rem; color: #374151; font-weight: bold; margin-top: 0.5rem;'>
          <a href="https://t.me/Night0999_bot" style="color: #3b82f6; text-decoration: none;">@Night0999_bot</a> on Telegram .
        </p>
        <p style='margin-top: 2rem; font-size: 1rem; color: #6b7280;'>Cheers 🥂</p>
      </div>
    `;
    throw new Error("Execution stopped.");
  }

  //
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S' || e.key === 'u' || e.key === 'U')) {
      e.preventDefault();
    }
  });
  
  // Block right-click
  document.addEventListener('contextmenu', (e) => e.preventDefault());
}
// 

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
