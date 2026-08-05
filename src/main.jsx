import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
import DraftEditor_Starter from './DraftEditor_Starter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <DraftEditor_Starter />
  </StrictMode>,
)
