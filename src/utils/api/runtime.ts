export function runtimeConverter(minutes: number): string | null {
  if (minutes <= 0) return null

  const days = Math.floor(minutes / 1440)
  const remainingMinutes = minutes % 1440
  const hours = Math.floor(remainingMinutes / 60)
  const extraMins = remainingMinutes % 60

  if (days > 0) {
    return `${days}d${hours !== 0 ? ` ${hours}h` : ''}${extraMins !== 0 ? ` ${extraMins}m` : ''}`
  }

  return `${hours}h${extraMins !== 0 ? ` ${extraMins}m` : ''}`
}
