export function vibrate() {
  if (typeof navigator !== 'undefined') {
    navigator.vibrate?.(10)
  }
}
