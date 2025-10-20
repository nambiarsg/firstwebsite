import React, { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const PerformanceChart = ({ channel, data }) => {
  const [selectedMetrics, setSelectedMetrics] = useState(['conversions', 'spend'])
  const [chartType, setChartType] = useState('automatic') // automatic, promotional, territory, platform

  // Generate sample data for demonstration
  const generateChartData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    
    return months.map((month, index) => ({
      month,
      conversions: Math.floor(Math.random() * 200) + 100 + (index * 10),
      previousYearConversions: Math.floor(Math.random() * 180) + 80 + (index * 8),
      spend: Math.floor(Math.random() * 100) + 50 + (index * 5),
      previousYearSpend: Math.floor(Math.random() * 90) + 40 + (index * 4),
      sent: Math.floor(Math.random() * 1000) + 500 + (index * 50),
      delivered: Math.floor(Math.random() * 950) + 450 + (index * 45),
      clicked: Math.floor(Math.random() * 100) + 20 + (index * 3)
    }))
  }

  const chartData = data?.chartData || generateChartData()

  const metrics = [
    { key: 'conversions', label: 'Conversions', color: '#10b981' },
    { key: 'previousYearConversions', label: 'Previous Year Conversions', color: '#6b7280' },
    { key: 'spend', label: 'Spend', color: '#f59e0b' },
    { key: 'previousYearSpend', label: 'Previous Year Spend', color: '#d1d5db' },
    { key: 'sent', label: 'Sent', color: '#3b82f6' },
    { key: 'delivered', label: 'Delivered', color: '#8b5cf6' },
    { key: 'clicked', label: 'Clicked', color: '#ef4444' }
  ]

  const chartTypes = [
    { key: 'automatic', label: 'Automatic Campaigns' },
    { key: 'promotional', label: 'Promotional Campaigns' },
    { key: 'territory', label: 'By Territory' },
    { key: 'platform', label: 'By Platform (iOS/Android)' }
  ]

  const toggleMetric = (metricKey) => {
    setSelectedMetrics(prev => 
      prev.includes(metricKey) 
        ? prev.filter(m => m !== metricKey)
        : [...prev, metricKey]
    )
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{`${label} 2022`}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value.toLocaleString()}`}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="performance-chart-section">
      <div className="chart-header">
        <div className="chart-title">
          <h3>Performance Trends</h3>
          <div className="chart-type-selector">
            {chartTypes.map(type => (
              <button
                key={type.key}
                className={`chart-type-btn ${chartType === type.key ? 'active' : ''}`}
                onClick={() => setChartType(type.key)}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>
        <div className="chart-controls">
          <div className="metric-toggles">
            {metrics.map(metric => (
              <button
                key={metric.key}
                className={`metric-toggle ${selectedMetrics.includes(metric.key) ? 'active' : ''}`}
                onClick={() => toggleMetric(metric.key)}
                style={{ '--metric-color': metric.color }}
              >
                <div className="metric-indicator"></div>
                {metric.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="month" 
              stroke="#64748b"
              fontSize={12}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {selectedMetrics.map(metricKey => {
              const metric = metrics.find(m => m.key === metricKey)
              return (
                <Line
                  key={metricKey}
                  type="monotone"
                  dataKey={metricKey}
                  stroke={metric.color}
                  strokeWidth={2}
                  dot={{ fill: metric.color, strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: metric.color, strokeWidth: 2 }}
                  name={metric.label}
                />
              )
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-insights">
        <div className="insight-card">
          <h4>Best Performing Campaign</h4>
          <p>Summer Sale 2022 - 45% conversion rate</p>
        </div>
        <div className="insight-card">
          <h4>Top Platform</h4>
          <p>iOS - 60% higher engagement than Android</p>
        </div>
        <div className="insight-card">
          <h4>Leading Territory</h4>
          <p>North America - $125K revenue this month</p>
        </div>
      </div>
    </div>
  )
}

export default PerformanceChart