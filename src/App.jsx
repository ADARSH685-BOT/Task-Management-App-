import React, { useState } from 'react'
import Header from './components/Header'
import StatsBar from './components/StatsBar'
import TaskInput from './components/TaskInput'
import FilterBar from './components/FilterBar'
import TaskList from './components/TaskList'
import EditModal from './components/EditModal'
import { useTasks } from './hooks/useTasks'

const DEFAULT_FILTERS = {
  search: '', status: 'all', priority: 'all', category: 'all',
}

export default function App() {
  const { tasks, stats, toasts, addTask, deleteTask, toggleTask, updateTask, dismissToast } = useTasks()
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [editingTask, setEditingTask] = useState(null)

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <Header />
        <StatsBar stats={stats} />
        <TaskInput onAdd={addTask} />
        <FilterBar filters={filters} onChange={setFilters} />
        <TaskList
          tasks={tasks}
          filters={filters}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={setEditingTask}
        />
      </div>

      {editingTask && (
        <EditModal
          task={editingTask}
          onSave={updateTask}
          onClose={() => setEditingTask(null)}
        />
      )}

      {/* Toast notifications */}
      <div className="toast-container" role="status" aria-live="polite">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast ${toast.removing ? 'removing' : ''}`}>
            <span className="toast-icon">{toast.message.split(' ')[0]}</span>
            <span>{toast.message.slice(toast.message.indexOf(' ') + 1)}</span>
            {toast.undoFn && (
              <button
                className="toast-undo"
                onClick={() => { toast.undoFn(); dismissToast(toast.id) }}
              >
                Undo
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
