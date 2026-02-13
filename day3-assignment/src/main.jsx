import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeChanger, ThemeContext } from './Context/ThemeContext.jsx'
import { UserProvider } from './Context/UserContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
    <ThemeChanger>
    <App />
    </ThemeChanger>
    </UserProvider>
  </StrictMode>,
)
