import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import './scss/style.scss'
import './scss/Admin/operator/addoperator.scss'

import 'bootstrap/dist/css/bootstrap.min.css'
import '@coreui/coreui/dist/css/coreui.min.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
