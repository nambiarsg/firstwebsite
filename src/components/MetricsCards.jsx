import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const MetricsCards = ({ channel, data }) => {
  // Default metrics for demonstration
  const getDefaultMetrics = (channel) => {
    const baseMetrics = {
      email: {
        impressions: { value: '115K', change: 13, label: 'Impressions' },
        clicks: { value: '3.73K', change: 12, label: 'Clicks' },
        ctr: { value: '3.24%', change: -6, label: 'CTR' },
        conversions: { value: '711', change: 55, label: 'Conversions' },
        cpm: { value: '$128.96', change: -12, label: 'CPM' },
        cpc: { value: '$3.98', change: 12, label: 'CPC' },
        spend: { value: '$14.83K', change: 12, label: 'Spend' },
        cpa: { value: '$20.88', change: 12, label: 'CPA' }
      },
      push: {
        impressions: { value: '89K', change: 8, label: 'Sent' },
        clicks: { value: '2.1K', change: 15, label: 'Delivered' },
        ctr: { value: '2.36%', change: -3, label: 'Open Rate' },
        conversions: { value: '456', change: 22, label: 'Conversions' },
        cpm: { value: '$95.50', change: -8, label: 'Revenue' },
        cpc: { value: '$2.85', change: 18, label: 'AOV' },
        spend: { value: '$8.5K', change: 5, label: 'Purchases' },
        cpa: { value: '$18.64', change: -5, label: 'Buyers' }
      },
      sms: {
        impressions: { value: '45K', change: 20, label: 'Sent' },
        clicks: { value: '1.8K', change: 25, label: 'Delivered' },
        ctr: { value: '4.0%', change: 8, label: 'Click Rate' },
        conversions: { value: '234', change: 35, label: 'Conversions' },
        cpm: { value: '$156.20', change: -15, label: 'Revenue' },
        cpc: { value: '$4.20', change: 8, label: 'AOV' },
        spend: { value: '$7.5K', change: 18, label: 'Purchases' },
        cpa: { value: '$32.05', change: 22, label: 'Buyers' }
      },
      whatsapp: {
        impressions: { value: '12K', change: 45, label: 'Sent' },
        clicks: { value: '890', change: 38, label: 'Delivered' },
        ctr: { value: '7.42%', change: 12, label: 'Read Rate' },
        conversions: { value: '156', change: 48, label: 'Conversions' },
        cpm: { value: '$89.30', change: -5, label: 'Revenue' },
        cpc: { value: '$1.95', change: 25, label: 'AOV' },
        spend: { value: '$1.7K', change: 35, label: 'Purchases' },
        cpa: { value: '$10.90', change: 15, label: 'Buyers' }
      }
    }
    return baseMetrics[channel] || baseMetrics.email
  }

  const metrics = data?.metrics || getDefaultMetrics(channel)

  const MetricCard = ({ metric, isLarge = false }) => (
    <div className={`metric-card ${isLarge ? 'large' : ''} card-hover`}>
      <div className="metric-header">
        <span className="metric-label">{metric.label}</span>
        <div className={`metric-change ${metric.change >= 0 ? 'positive' : 'negative'}`}>
          {metric.change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{Math.abs(metric.change)}%</span>
        </div>
      </div>
      <div className="metric-value">{metric.value}</div>
    </div>
  )

  return (
    <div className="metrics-section">
      <div className="metrics-grid">
        <MetricCard metric={metrics.impressions} isLarge />
        <MetricCard metric={metrics.clicks} isLarge />
        <MetricCard metric={metrics.ctr} isLarge />
        <MetricCard metric={metrics.conversions} isLarge />
      </div>
      <div className="metrics-grid secondary">
        <MetricCard metric={metrics.cpm} />
        <MetricCard metric={metrics.cpc} />
        <MetricCard metric={metrics.spend} />
        <MetricCard metric={metrics.cpa} />
      </div>
    </div>
  )
}

export default MetricsCards