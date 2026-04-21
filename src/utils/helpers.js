// ── Date Helpers ──
export function formatDate(dateStr) {
  if (!dateStr) return null
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function isOverdue(dateStr, completed) {
  if (!dateStr || completed) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dateStr + 'T00:00:00')
  return due < today
}

export function isDueToday(dateStr) {
  if (!dateStr) return false
  const today = new Date()
  const due = new Date(dateStr + 'T00:00:00')
  return (
    due.getFullYear() === today.getFullYear() &&
    due.getMonth() === today.getMonth() &&
    due.getDate() === today.getDate()
  )
}

// ── Priority Sort Order ──
const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

export function sortByPriority(tasks) {
  return [...tasks].sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority])
}

// ── Category Colors ──
export const CATEGORY_COLORS = {
  work:     { bg: 'rgba(124, 58, 237, 0.15)', color: '#a78bfa' },
  personal: { bg: 'rgba(6, 182, 212, 0.15)',  color: '#22d3ee' },
  study:    { bg: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' },
  health:   { bg: 'rgba(16, 185, 129, 0.15)', color: '#34d399' },
  other:    { bg: 'rgba(148, 163, 184, 0.15)', color: '#94a3b8' },
}

export const CATEGORIES = ['work', 'personal', 'study', 'health', 'other']
export const PRIORITIES = ['low', 'medium', 'high']

// ── Generate today's date string for default ──
export function todayStr() {
  return new Date().toISOString().split('T')[0]
}
