import React from 'react'
import { Bell, Settings, User } from 'lucide-react'

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="page-title">Campaign Performance Monitor</h1>
          <p className="page-subtitle">Track and analyze your marketing campaigns across all channels</p>
        </div>
        <div className="header-right">
          <button className="header-btn">
            <Bell size={20} />
          </button>
          <button className="header-btn">
            <Settings size={20} />
          </button>
          <button className="header-btn profile-btn">
            <User size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header