import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppProviders } from './app/providers'
import { captureInstallPrompt } from '@/lib/pwaInstall'
import './tailwind.css'
import App from './App.tsx'

captureInstallPrompt()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>,
)
