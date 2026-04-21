import React from 'react'
import './StatsBar.css'

const STAT_CONFIG = [
  { key: 'total',     label: 'Total Tasks',  icon: '📋', color: '#a78bfa' },
  { key: 'completed', label: 'Completed',    icon: '✅', color: '#34d399' },
  { key: 'pending',   label: 'Pending',      icon: '⏳', color: '#fbbf24' },
  { key: 'overdue',   label: 'Overdue',      icon: '🔥', color: '#f87171' },
]

export default function StatsBar({ stats }) {
  return (
    <div className="stats-bar">
      {STAT_CONFIG.map(({ key, label, icon, color }) => (
        <div className="stat-card glass" key={key}>
          <div className="stat-icon" style={{ color }}>{icon}</div>
          <div className="stat-value" style={{ color }}>{stats[key]}</div>
          <div className="stat-label">{label}</div>
          <div className="stat-glow" style={{ background: color }} />
        </div>
      ))}
    </div>
  )
}
