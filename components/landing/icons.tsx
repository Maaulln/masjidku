// components/landing/icons.tsx

type IconProps = {
  className?: string
  size?: number
}

export const MosqueIcon = ({ size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="15" width="20" height="11" rx="2" fill="#92400e" />
    <rect x="8" y="19" width="5" height="7" rx="1" fill="#fde68a" />
    <rect x="15" y="19" width="5" height="7" rx="1" fill="#fde68a" />
    <path d="M10 15 Q14 9 18 15" fill="#d97706" />
    <rect x="13" y="4" width="2" height="7" fill="#d97706" />
    <circle cx="14" cy="3.5" r="1.5" fill="#d97706" />
    <path d="M7 15 Q14 11 21 15" stroke="#d97706" strokeWidth="0.5" fill="none" />
  </svg>
)

export const StarIcon = ({ size = 14, className }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" className={className}>
    <polygon points="7,1 8.8,5.2 13,5.6 10,8.4 10.8,13 7,10.8 3.2,13 4,8.4 1,5.6 5.2,5.2" />
  </svg>
)

export const PlusIcon = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export const PlayIcon = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
    <path d="M5.5 4.5l5 2.5-5 2.5V4.5z" fill="currentColor" />
  </svg>
)

export const ClockIcon = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="7" cy="7" r="5.5" />
    <path d="M7 4v3l2 1" strokeLinecap="round" />
  </svg>
)

export const CheckIcon = ({ size = 14 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2 7l3 3 7-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const MoneyIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <rect x="2" y="6" width="18" height="13" rx="2" stroke="#d97706" strokeWidth="1.5" />
    <path d="M2 10h18" stroke="#d97706" strokeWidth="1.5" />
    <circle cx="11" cy="14.5" r="2" fill="#d97706" />
    <path d="M6 6V4a5 5 0 0110 0v2" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const QrisIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <rect x="2" y="5" width="18" height="13" rx="2" stroke="#d97706" strokeWidth="1.5" />
    <path d="M2 10h18M6 5V3M16 5V3" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="11" cy="14" r="2" fill="#d97706" />
  </svg>
)

export const PrayerIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="8" stroke="#d97706" strokeWidth="1.5" />
    <path d="M11 7v4l3 1.5" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const PeopleIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <circle cx="9" cy="8" r="3.5" stroke="#d97706" strokeWidth="1.5" />
    <circle cx="15" cy="8" r="2.5" stroke="#d97706" strokeWidth="1.5" />
    <path d="M3 19c0-3.5 2.7-6 6-6s6 2.5 6 6" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M15 13c2 0.5 3.5 2 3.5 4.5" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const CalendarIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <rect x="3" y="4" width="16" height="15" rx="2" stroke="#d97706" strokeWidth="1.5" />
    <path d="M3 9h16M8 4V2M14 4V2" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="8" cy="13" r="1" fill="#d97706" />
    <circle cx="11" cy="13" r="1" fill="#d97706" />
    <circle cx="14" cy="13" r="1" fill="#d97706" />
  </svg>
)

export const KeyIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <rect x="3" y="7" width="16" height="11" rx="2" stroke="#d97706" strokeWidth="1.5" />
    <path d="M7 7V5a4 4 0 018 0v2" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="11" cy="13" r="2" fill="#d97706" />
  </svg>
)

export const ArrowRightIcon = ({ size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const RegisterIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <path d="M11 2l2 5h6l-4.5 3.5L16 17l-5-3.5L6 17l1.5-6.5L3 7h6z" stroke="#d97706" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)

export const SetupIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <rect x="4" y="4" width="14" height="14" rx="2" stroke="#d97706" strokeWidth="1.5" />
    <path d="M8 11h6M11 8v6" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const StartIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
    <path d="M5 11l4 4 8-8" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
