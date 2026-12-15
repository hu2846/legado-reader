export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function formatDate(ts?: number): string {
  if (!ts) return '—'
  const d = new Date(ts)
  if (Number.isNaN(d.getTime())) return '—'
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function cleanText(text: string): string {
  return (text || '').replace(/\s+/g, ' ').trim()
}

export function isHttpUrl(raw: string): boolean {
  try {
    const u = new URL(raw)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

/** 将悬浮按钮位置限制在视口内（默认按钮尺寸 46px、边距 4px） */
export function clampFloatPosition(
  x: number,
  y: number,
  viewportWidth: number,
  viewportHeight: number,
  size = 46,
  margin = 4,
): { x: number; y: number } {
  const maxX = Math.max(margin, viewportWidth - size - margin)
  const maxY = Math.max(margin, viewportHeight - size - margin)
  return {
    x: clamp(x, margin, maxX),
    y: clamp(y, margin, maxY),
  }
}
