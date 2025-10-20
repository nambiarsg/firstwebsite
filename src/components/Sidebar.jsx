import React, { useState } from 'react'
import { 
  BarChart3, 
  Search, 
  Users, 
  Globe, 
  Calendar,
  Filter,
  Tag,
  Target,
  Key,
  ChevronLeft,
  ChevronRight,
  HelpCircle
} from 'lucide-react'

const Sidebar = ({ collapsed, onToggle }) => {
  const [activeSection, setActiveSection] = useState('paid-search')

  const menuItems = [
    {
      title: 'DASHBOARDS',
      items: [
        { id: 'paid-search', label: 'Paid Search', icon: Search, active: true },
        { id: 'executive-summary', label: 'Executive Summary', icon: BarChart3 },
        { id: 'performance-overview', label: 'Performance Overview', icon: Target },
        { id: 'segment-analysis', label: 'Segment Analysis', icon: Users }
      ]
    },
    {
      title: '',
      items: [
        { id: 'paid-social', label: 'Paid Social', icon: Users },
        { id: 'search-engine-opt', label: 'Search Engine Opt.', icon: Search },
        { id: 'organic-social', label: 'Organic Social', icon: Globe }
      ]
    }
  ]

  const filters = [
    { id: 'date', label: 'Date', icon: Calendar },
    { id: 'channel', label: 'Channel', icon: Filter },
    { id: 'campaign', label: 'Campaign', icon: Tag },
    { id: 'ad-group', label: 'Ad Group', icon: Target },
    { id: 'keyword', label: 'Keyword', icon: Key }
  ]

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">
            <span>im</span>
          </div>
          {!collapsed && <span className="logo-text">Campaign Monitor</span>}
        </div>
        <button className="collapse-btn" onClick={onToggle}>
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <div className="sidebar-content">
        {menuItems.map((section, sectionIndex) => (
          <div key={sectionIndex} className="menu-section">
            {section.title && !collapsed && (
              <div className="section-title">{section.title}</div>
            )}
            {section.items.map((item) => (
              <button
                key={item.id}
                className={`menu-item ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setActiveSection(item.id)}
                title={collapsed ? item.label : ''}
              >
                <item.icon size={20} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </div>
        ))}

        <div className="menu-section">
          {!collapsed && <div className="section-title">FILTERS</div>}
          {filters.map((filter) => (
            <button
              key={filter.id}
              className="menu-item filter-item"
              title={collapsed ? filter.label : ''}
            >
              <filter.icon size={20} />
              {!collapsed && <span>{filter.label}</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <button className="help-btn" title="Need Help?">
          <HelpCircle size={20} />
          {!collapsed && (
            <div>
              <div className="help-text">Need Help?</div>
              <div className="help-link">Go to help center</div>
            </div>
          )}
        </button>
      </div>
    </div>
  )
}

export default Sidebar