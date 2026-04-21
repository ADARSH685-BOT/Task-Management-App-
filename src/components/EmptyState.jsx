import React from 'react'
import './EmptyState.css'

export default function EmptyState({ hasFilters }) {
  return (
    <div className="empty-state">
      <div className="empty-illustration">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="56" fill="rgba(124,58,237,0.06)" stroke="rgba(124,58,237,0.15)" strokeWidth="1.5"/>
          <rect x="34" y="38" width="52" height="6" rx="3" fill="rgba(124,58,237,0.2)"/>
          <rect x="34" y="52" width="38" height="6" rx="3" fill="rgba(124,58,237,0.12)"/>
          <rect x="34" y="66" width="44" height="6" rx="3" fill="rgba(124,58,237,0.12)"/>
          <circle cx="82" cy="80" r="18" fill="rgba(6,182,212,0.1)" stroke="rgba(6,182,212,0.3)" strokeWidth="1.5"/>
          <path d="M76 80l4 4 8-8" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <h3 className="empty-title">
        {hasFilters ? 'No matching tasks' : 'No tasks yet'}
      </h3>
      <p className="empty-desc">
        {hasFilters
          ? 'Try adjusting your filters or search query.'
          : 'Add your first task above and start getting things done.'}
      </p>
    </div>
  )
}
