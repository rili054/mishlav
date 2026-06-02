import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { UserProvider } from './Context/UserContext'
import { ToastProvider } from './Context/ToastContext'
import { WardProvider } from './Context/WardContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UserProvider>
      <WardProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </WardProvider>
    </UserProvider>
  </React.StrictMode>
)
