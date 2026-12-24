const iconProps = (size = 20, className = '') => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  className: `yz-icon ${className}`.trim()
})

export function SearchIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <circle cx='11' cy='11' r='7' />
      <path d='m20 20-3.5-3.5' />
    </svg>
  )
}

export function RssIcon({ size = 16, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='M4 11a9 9 0 0 1 9 9' />
      <path d='M4 4a16 16 0 0 1 16 16' />
      <circle cx='5' cy='19' r='1.5' fill='currentColor' stroke='none' />
    </svg>
  )
}

export function SunIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <circle cx='12' cy='12' r='4' />
      <path d='M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56' />
    </svg>
  )
}

export function MoonIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='M20.2 14.4A8.5 8.5 0 0 1 9.6 3.8a8.5 8.5 0 1 0 10.6 10.6Z' />
    </svg>
  )
}

export function MenuIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='M4 7h16M4 12h16M4 17h16' />
    </svg>
  )
}

export function CloseIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='M6 6l12 12M18 6 6 18' />
    </svg>
  )
}

export function ArrowBackIcon({ size = 16, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='M19 12H5M11 6l-6 6 6 6' />
    </svg>
  )
}

export function ArrowEastIcon({ size = 16, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='M5 12h14M13 6l6 6-6 6' />
    </svg>
  )
}

export function ChevronRightIcon({ size = 16, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='m9 6 6 6-6 6' />
    </svg>
  )
}

export function MailIcon({ size = 16, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <rect x='3' y='5' width='18' height='14' rx='2' />
      <path d='m3 7 9 6 9-6' />
    </svg>
  )
}

export function EditNoteIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='M4 6h11M4 11h11M4 16h6' />
      <path d='m15.5 19.5 4.5-4.5-2-2-4.5 4.5V19.5h2Z' />
    </svg>
  )
}

export function ScheduleIcon({ size = 18, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <circle cx='12' cy='12' r='9' />
      <path d='M12 7v5l3.5 2' />
    </svg>
  )
}

export function LockIcon({ size = 15, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <rect x='5' y='11' width='14' height='10' rx='2' />
      <path d='M8 11V7a4 4 0 0 1 8 0v4' />
    </svg>
  )
}

export function LockOpenIcon({ size = 24, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <rect x='5' y='11' width='14' height='10' rx='2' />
      <path d='M8 11V7a4 4 0 0 1 7.6-1.7' />
    </svg>
  )
}

export function KeyIcon({ size = 16, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <circle cx='8' cy='12' r='3.5' />
      <path d='M11.5 12H21M18 12v3M15 12v2' />
    </svg>
  )
}

export function EyeIcon({ size = 17, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z' />
      <circle cx='12' cy='12' r='2.5' />
    </svg>
  )
}

export function EyeOffIcon({ size = 17, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='M3 3l18 18' />
      <path d='M10.6 10.7A2.5 2.5 0 0 0 13.3 13.4' />
      <path d='M9.4 5.3A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a16.8 16.8 0 0 1-3.3 4.3M6.3 6.4A16.8 16.8 0 0 0 2 12s3.5 7 10 7a10.4 10.4 0 0 0 4.3-.9' />
    </svg>
  )
}

export function HomeIcon({ size = 16, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='m3 10.5 9-7.5 9 7.5' />
      <path d='M5.5 9.5V20h13V9.5' />
    </svg>
  )
}

export function FolderOpenIcon({ size = 16, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <path d='M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3V7Z' />
      <path d='M3 10h18l-1.5 8a2 2 0 0 1-2 1.6H6.5a2 2 0 0 1-2-1.6L3 10Z' />
    </svg>
  )
}

export function SearchOffIcon({ size = 40, className = '' }) {
  return (
    <svg {...iconProps(size, className)}>
      <circle cx='11' cy='11' r='7' />
      <path d='m20 20-3.5-3.5' />
      <path d='m8.5 8.5 5 5M13.5 8.5l-5 5' />
    </svg>
  )
}
