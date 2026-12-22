/**
 * Reads the loading state of a Godot web export from its own page (same origin).
 * Godot's page removes #status when the game starts and shows #status-notice when
 * it fails, so the exported files need no changes.
 */
export function godotStatus(doc) {
  const loading = { state: 'loading', percent: 0 }
  // Before the page is parsed (or on about:blank) a missing #status means nothing.
  if (!doc || doc.readyState === 'loading' || !doc.getElementById('canvas')) return loading
  if (!doc.getElementById('status')) return { state: 'ready', percent: 100 }
  const notice = doc.getElementById('status-notice')
  if (notice && notice.style.display === 'block') return { state: 'failed', percent: 0 }
  const bar = doc.getElementById('status-progress')
  const value = Number(bar && bar.getAttribute('value'))
  const max = Number(bar && bar.getAttribute('max'))
  if (value > 0 && max > 0) loading.percent = Math.min(100, Math.round((value / max) * 100))
  return loading
}
