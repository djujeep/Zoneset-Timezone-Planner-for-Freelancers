export default function Logo({ size = 32, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="7" fill="#ffffff" stroke="none" />
      <path d="M8 9H22" stroke="#1b1b2f" />
      <path d="M10 23H24" stroke="#1b1b2f" />
      <path d="M22 9L10 23" stroke="#c2410c" />
    </svg>
  )
}
