import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { UserProvider } from './Context/UserContext'
import { ToastProvider } from './Context/ToastContext'
import { WardProvider } from './Context/WardContext'
import { ChatProvider } from './Context/ChatContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <UserProvider>
    <WardProvider>
      <ToastProvider>
        <ChatProvider>
          <App />
        </ChatProvider>
      </ToastProvider>
    </WardProvider>
  </UserProvider>
)
