import React from 'react'
import { CATEGORIES, PRIORITIES } from '../utils/helpers'
import './FilterBar.css'

const STATUS_FILTERS = ['all', 'active', 'completed']

export default function FilterBar({ filters, onChange }) {
  function set(key, val) {
    onChange({ ...filters, [key]: val })
  }

  return (
    <div className="filter-bar">
      <div className="search-wrap">
        <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.8"/>
          <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
        <input
          className="search-input"
          type="text"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={e => set('search', e.target.value)}
        />
        {filters.search && (
          <button className="search-clear" onClick={() => set('search', '')} aria-label="Clear search">✕</button>
        )}
      </div>

      <div className="filter-chips-row">
        <div className="filter-group">
          {STATUS_FILTERS.map(s => (
            <button
              key={s}
              className={`chip ${filters.status === s ? 'chip-active' : ''}`}
              onClick={() => set('status', s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        <div className="filter-selects">
          <select
            className="filter-select"
            value={filters.priority}
            onChange={e => set('priority', e.target.value)}
          >
            <option value="all">All Priorities</option>
            {PRIORITIES.map(p => (
              <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
            ))}
          </select>

          <select
            className="filter-select"
            value={filters.category}
            onChange={e => set('category', e.target.value)}
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
