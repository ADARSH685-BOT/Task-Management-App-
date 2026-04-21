import React, { useState, useEffect } from 'react'
import { CATEGORIES, PRIORITIES } from '../utils/helpers'
import './EditModal.css'

export default function EditModal({ task, onSave, onClose }) {
  const [form, setForm] = useState({ ...task })
  const [error, setError] = useState('')

  // Close on Escape
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (e.target.name === 'title') setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.title.trim()) { setError('Title is required'); return }
    onSave(task.id, {
      title: form.title.trim(),
      description: form.description?.trim() || '',
      priority: form.priority,
      dueDate: form.dueDate,
      category: form.category,
    })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="edit-modal glass">
        <div className="modal-header">
          <h2 className="modal-title">Edit Task</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-field">
            <label>Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className={`modal-input ${error ? 'input-error' : ''}`}
              placeholder="Task title"
              autoFocus
            />
            {error && <span className="field-error">{error}</span>}
          </div>

          <div className="modal-field">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="modal-textarea"
              placeholder="Optional description..."
              rows={3}
            />
          </div>

          <div className="modal-row">
            <div className="modal-field">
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

            <div className="modal-field">
              <label>Due Date</label>
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                className="modal-input"
              />
            </div>
          </div>

          <div className="modal-field">
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange} className="modal-select">
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-save">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  )
}
