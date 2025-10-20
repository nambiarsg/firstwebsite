import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const TopChannels = () => {
  const topChannels = [
    {
      source: 'Google',
      conversions: '21k',
      change: 3,
      positive: true
    },
    {
      source: 'Bing',
      conversions: '11k',
      change: -1,
      positive: false
    },
    {
      source: 'Yahoo',
      conversions: '8k',
      change: 9,
      positive: true
    },
    {
      source: 'Facebook',
      conversions: '6.2k',
      change: 15,
      positive: true
    },
    {
      source: 'Instagram',
      conversions: '4.8k',
      change: 22,
      positive: true
    }
  ]

  return (
    <div className="top-channels-widget">
      <div className="widget-header">
        <h3>Top Channels</h3>
        <div className="widget-legend">
          <div className="legend-item">
            <span className="legend-dot source"></span>
            <span>Source</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot conversions"></span>
            <span>Conversions</span>
          </div>
        </div>
      </div>

      <div className="channels-list">
        {topChannels.map((channel, index) => (
          <div key={channel.source} className="channel-item">
            <div className="channel-info">
              <div className="channel-source">{channel.source}</div>
              <div className="channel-conversions">{channel.conversions}</div>
            </div>
            <div className={`channel-change ${channel.positive ? 'positive' : 'negative'}`}>
              {channel.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span>{channel.change}%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="widget-footer">
        <button className="view-all-btn">View All Channels</button>
      </div>
    </div>
  )
}

export default TopChannels