import React, { useState } from 'react'
import { formatDate, isOverdue, isDueToday, CATEGORY_COLORS } from '../utils/helpers'
import './TaskCard.css'

const PRIORITY_META = {
  high:   { label: 'High',   color: 'var(--priority-high)',   bg: 'var(--priority-high-bg)' },
  medium: { label: 'Medium', color: 'var(--priority-medium)', bg: 'var(--priority-medium-bg)' },
  low:    { label: 'Low',    color: 'var(--priority-low)',    bg: 'var(--priority-low-bg)' },
}

export default function TaskCard({ task, onToggle, onDelete, onEdit }) {
  const [removing, setRemoving] = useState(false)
  const overdue = isOverdue(task.dueDate, task.completed)
  const today   = isDueToday(task.dueDate)
  const pMeta   = PRIORITY_META[task.priority] || PRIORITY_META.medium
  const catStyle = CATEGORY_COLORS[task.category] || CATEGORY_COLORS.other

  function handleDelete() {
    setRemoving(true)
    setTimeout(() => onDelete(task.id), 280)
  }

  return (
    <div className={`task-card glass ${task.completed ? 'completed' : ''} ${removing ? 'removing' : ''}`}>
      {/* Priority accent bar */}
      <div className="card-accent" style={{ background: pMeta.color }} />

      <div className="card-body">
        {/* Checkbox + Title */}
        <div className="card-top">
          <button
            className={`checkbox ${task.completed ? 'checked' : ''}`}
            onClick={() => onToggle(task.id)}
            aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
          >
            {task.completed && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>

          <div className="card-title-wrap">
            <h3 className="card-title">{task.title}</h3>
            {task.description && (
              <p className="card-desc">{task.description}</p>
            )}
          </div>

          <div className="card-actions">
            <button className="action-btn edit-btn" onClick={() => onEdit(task)} aria-label="Edit task">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9.5 2.5l2 2L4 12H2v-2L9.5 2.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="action-btn delete-btn" onClick={handleDelete} aria-label="Delete task">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 4h10M5 4V2.5h4V4M5.5 6.5v4M8.5 6.5v4M3 4l.8 7.5h6.4L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Meta row */}
        <div className="card-meta">
          <span className="priority-badge" style={{ color: pMeta.color, background: pMeta.bg }}>
            {pMeta.label}
          </span>

          <span className="category-badge" style={{ color: catStyle.color, background: catStyle.bg }}>
            {task.category}
          </span>

          {task.dueDate && (
            <span className={`due-badge ${overdue ? 'overdue' : today ? 'today' : ''}`}>
              {overdue ? '🔥 ' : today ? '📅 ' : '🗓 '}
              {overdue ? 'Overdue' : today ? 'Today' : formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
