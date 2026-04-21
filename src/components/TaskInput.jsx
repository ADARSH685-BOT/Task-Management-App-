import React, { useState } from 'react'
import { CATEGORIES, PRIORITIES } from '../utils/helpers'
import './TaskInput.css'

const DEFAULT_FORM = {
  title: '', description: '', priority: 'medium',
  dueDate: '', category: 'work',
}

export default function TaskInput({ onAdd }) {
  const [form, setForm] = useState(DEFAULT_FORM)
  const [expanded, setExpanded] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (e.target.name === 'title') setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.title.trim()) { setError('Task title is required'); return }
    onAdd(form)
    setForm(DEFAULT_FORM)
    setExpanded(false)
    setError('')
  }

  return (
    <form className="task-input glass" onSubmit={handleSubmit}>
      <div className="task-input-main">
        <div className="input-icon">✦</div>
        <input
          className={`task-title-input ${error ? 'input-error' : ''}`}
          name="title"
          value={form.title}
          onChange={handleChange}
          onFocus={() => setExpanded(true)}
          placeholder="Add a new task..."
          autoComplete="off"
        />
        <button type="submit" className="add-btn" aria-label="Add task">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {error && <p className="input-error-msg">{error}</p>}

      {expanded && (
        <div className="task-input-expanded">
          <textarea
            className="task-desc-input"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description (optional)..."
            rows={2}
          />
          <div className="task-input-row">
            <div className="input-group">
              <label>Priority</label>
              <div className="priority-selector">
                {PRIORITIES.map(p => (
                  <button
                    key={p}
                    type="button"
                    className={`priority-btn priority-${p} ${form.priority === p ? 'active' : ''}`}
                    onClick={() => setForm(prev => ({ ...prev, priority: p }))}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="dueDate">Due Date</label>
              <input
                id="dueDate"
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                className="date-input"
              />
            </div>

            <div className="input-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="select-input"
              >
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </form>
  )
}
