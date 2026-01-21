export const SolidHome = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3l9 7v11a1 1 0 0 1-1 1h-6v-7H10v7H4a1 1 0 0 1-1-1V10l9-7z" />
  </svg>
)

export const SolidBell = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2a6 6 0 0 0-6 6v4l-2 2v1h16v-1l-2-2V8a6 6 0 0 0-6-6zM7 21a3 3 0 0 0 6 0H7z" />
  </svg>
)

export const SolidHeart = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21s-7-4.35-9-6.43C1.27 11.95 2.11 7 6 5.35 8.04 4.43 10.5 5.13 12 6.7c1.5-1.57 3.96-2.27 6-1.35 3.89 1.65 4.73 6.6 3 9.22C19 16.65 12 21 12 21z" />
  </svg>
)

export default { SolidHome, SolidBell, SolidHeart }
