import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import "./lib/bootstrap/js/bootstrap.bundle.min.js";



createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <App/>
  </StrictMode>,
)
