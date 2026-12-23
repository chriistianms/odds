export default function Spinner() {
  return (
    <svg
      aria-hidden = 'true'
      className = 'animate-spin size-10'
      viewBox = '0 0 40 40'
    >
      <circle
        className = 'text-carbon-fibre'
        cx = '20'
        cy = '20'
        fill = 'none'
        r = '18'
        stroke = 'currentColor'
        strokeWidth = '3'
      />
      <path
        className = 'text-kiss-of-the-scorpion'
        d = 'M20 2a18 18 0 0 1 17.46 13.65'
        fill = 'none'
        stroke = 'currentColor'
        strokeLinecap = 'round'
        strokeWidth = '3'
      />
    </svg>
  )
}
