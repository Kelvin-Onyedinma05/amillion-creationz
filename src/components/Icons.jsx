const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  'aria-hidden': 'true',
}

export const IconSparkle = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" />
    <path d="M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
  </svg>
)

export const IconCard = (p) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="5" width="19" height="14" rx="3" />
    <path d="M2.5 10h19" />
    <path d="M6.5 14.5h3.5" />
  </svg>
)

export const IconAlert = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3.8l8.4 14.6a1.4 1.4 0 01-1.2 2.1H4.8a1.4 1.4 0 01-1.2-2.1z" />
    <path d="M12 9.2v4.4" />
    <path d="M12 16.9h.01" />
  </svg>
)

export const IconClock = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M12 7.4V12l3.2 1.9" />
  </svg>
)

export const IconPin = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s6.6-5.3 6.6-10.1A6.6 6.6 0 005.4 10.9C5.4 15.7 12 21 12 21z" />
    <circle cx="12" cy="10.6" r="2.4" />
  </svg>
)

export const IconCalendar = (p) => (
  <svg {...base} {...p}>
    <rect x="3.2" y="4.8" width="17.6" height="16" rx="3" />
    <path d="M3.2 9.6h17.6M8 2.9v3.4M16 2.9v3.4" />
  </svg>
)

export const IconCheck = (p) => (
  <svg {...base} {...p}>
    <path d="M4.8 12.6l4.6 4.6L19.4 7" />
  </svg>
)

export const IconArrow = (p) => (
  <svg {...base} {...p}>
    <path d="M4.5 12h15M13.5 6l6 6-6 6" />
  </svg>
)

export const IconInstagram = (p) => (
  <svg {...base} {...p}>
    <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.1 6.9h.01" />
  </svg>
)

export const IconGuest = (p) => (
  <svg {...base} {...p}>
    <circle cx="9.4" cy="8.2" r="3.4" />
    <path d="M3.4 20c0-3.2 2.7-5.6 6-5.6s6 2.4 6 5.6" />
    <path d="M18.6 8.4v6M15.6 11.4h6" />
  </svg>
)

export const IconDrop = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3.2s6 6.2 6 10.2a6 6 0 11-12 0c0-4 6-10.2 6-10.2z" />
    <path d="M9.6 14.4a2.6 2.6 0 002.4 2.6" />
  </svg>
)

export const IconLock = (p) => (
  <svg {...base} {...p}>
    <rect x="4.6" y="10.2" width="14.8" height="10" rx="2.8" />
    <path d="M8.4 10.2V7.8a3.6 3.6 0 017.2 0v2.4" />
  </svg>
)

export const IconCamera = (p) => (
  <svg {...base} {...p}>
    <path d="M3.4 8.8a2.6 2.6 0 012.6-2.6h1.8l1.3-2h5.8l1.3 2H18a2.6 2.6 0 012.6 2.6v8a2.6 2.6 0 01-2.6 2.6H6a2.6 2.6 0 01-2.6-2.6z" />
    <circle cx="12" cy="12.6" r="3.4" />
  </svg>
)
