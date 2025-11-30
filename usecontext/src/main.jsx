
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ContextCount from './context/count.jsx'

createRoot(document.getElementById('root')).render(
  <ContextCount>
    <App />
  </ContextCount>,
)

