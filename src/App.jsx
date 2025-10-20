import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import './App.css'
import './components/styles.css'

function App() {
  const [activeChannel, setActiveChannel] = useState('email')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="app">
      <Sidebar 
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className={`main-content ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <Header />
        <Dashboard 
          activeChannel={activeChannel}
          onChannelChange={setActiveChannel}
        />
      </div>
    </div>
  )
}

export default App