import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'taskflow_tasks'

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

function generateId() {
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)
  const [toasts, setToasts] = useState([])

  // Persist on every change
  useEffect(() => { saveTasks(tasks) }, [tasks])

  // ── Toast helpers ──
  const addToast = useCallback((message, undoFn = null) => {
    const id = generateId()
    setToasts(prev => [...prev, { id, message, undoFn, removing: false }])
    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, removing: true } : t))
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 350)
    }, 3500)
    return id
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.map(t => t.id === id ? { ...t, removing: true } : t))
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 350)
  }, [])

  // ── CRUD ──
  const addTask = useCallback((taskData) => {
    const task = {
      id: generateId(),
      title: taskData.title.trim(),
      description: taskData.description?.trim() || '',
      priority: taskData.priority || 'medium',
      dueDate: taskData.dueDate || '',
      category: taskData.category || 'other',
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks(prev => [task, ...prev])
    addToast('✅ Task added')
    return task
  }, [addToast])

  const deleteTask = useCallback((id) => {
    setTasks(prev => {
      const deleted = prev.find(t => t.id === id)
      const next = prev.filter(t => t.id !== id)
      if (deleted) {
        addToast(`🗑️ "${deleted.title}" deleted`, () => {
          setTasks(cur => [deleted, ...cur])
        })
      }
      return next
    })
  }, [addToast])

  const toggleTask = useCallback((id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    )
  }, [])

  const updateTask = useCallback((id, updates) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, ...updates } : t)
    )
    addToast('✏️ Task updated')
  }, [addToast])

  // ── Stats ──
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
    overdue: tasks.filter(t => {
      if (!t.dueDate || t.completed) return false
      const today = new Date(); today.setHours(0,0,0,0)
      return new Date(t.dueDate + 'T00:00:00') < today
    }).length,
  }

  return { tasks, stats, toasts, addTask, deleteTask, toggleTask, updateTask, dismissToast }
}
