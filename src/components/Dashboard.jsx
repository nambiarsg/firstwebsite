import React, { useState } from 'react'
import { Mail, Bell, MessageSquare, MessageCircle, Upload } from 'lucide-react'
import MetricsCards from './MetricsCards'
import PerformanceChart from './PerformanceChart'
import TopChannels from './TopChannels'
import UploadSection from './UploadSection'

const Dashboard = ({ activeChannel, onChannelChange }) => {
  const [uploadedData, setUploadedData] = useState({})

  const channels = [
    { id: 'email', label: 'Email', icon: Mail, color: '#3b82f6' },
    { id: 'push', label: 'Push', icon: Bell, color: '#10b981' },
    { id: 'sms', label: 'SMS', icon: MessageSquare, color: '#f59e0b' },
    { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, color: '#25d366' }
  ]

  const handleDataUpload = (channelId, data) => {
    setUploadedData(prev => ({
      ...prev,
      [channelId]: data
    }))
  }

  const getChannelData = (channelId) => {
    return uploadedData[channelId] || null
  }

  return (
    <div className="dashboard">
      <div className="dashboard-tabs">
        {channels.map((channel) => (
          <button
            key={channel.id}
            className={`tab ${activeChannel === channel.id ? 'active' : ''}`}
            onClick={() => onChannelChange(channel.id)}
            style={{ '--channel-color': channel.color }}
          >
            <channel.icon size={20} />
            <span>{channel.label}</span>
          </button>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="dashboard-grid">
          <div className="main-section">
            <UploadSection 
              channel={activeChannel}
              onDataUpload={(data) => handleDataUpload(activeChannel, data)}
            />
            <MetricsCards 
              channel={activeChannel}
              data={getChannelData(activeChannel)}
            />
            <PerformanceChart 
              channel={activeChannel}
              data={getChannelData(activeChannel)}
            />
          </div>
          <div className="sidebar-section">
            <TopChannels />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard