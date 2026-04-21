import React, { useMemo } from 'react'
import TaskCard from './TaskCard'
import EmptyState from './EmptyState'
import { sortByPriority } from '../utils/helpers'
import './TaskList.css'

export default function TaskList({ tasks, filters, onToggle, onDelete, onEdit }) {
  const filtered = useMemo(() => {
    let result = [...tasks]

    // Search
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase()
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      )
    }

    // Status
    if (filters.status === 'active')    result = result.filter(t => !t.completed)
    if (filters.status === 'completed') result = result.filter(t => t.completed)

    // Priority
    if (filters.priority !== 'all') result = result.filter(t => t.priority === filters.priority)

    // Category
    if (filters.category !== 'all') result = result.filter(t => t.category === filters.category)

    return sortByPriority(result)
  }, [tasks, filters])

  const hasFilters = filters.search || filters.status !== 'all' ||
    filters.priority !== 'all' || filters.category !== 'all'

  if (filtered.length === 0) return <EmptyState hasFilters={hasFilters} />

  return (
    <div className="task-list">
      <div className="task-list-header">
        <span className="task-count">{filtered.length} task{filtered.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="task-grid">
        {filtered.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  )
}
