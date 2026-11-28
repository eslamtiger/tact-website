/**
 * Small line-icon set (24px grid, 1.6 stroke, currentColor) that replaces the emoji icons.
 * Directional icons are not used here, so nothing needs mirroring in RTL.
 */
export type IconName =
  | 'management'
  | 'research'
  | 'marketing'
  | 'automation'
  | 'products'
  | 'video'
  | 'gears'
  | 'check'
  | 'scope'
  | 'menu'
  | 'whatsapp'
  | 'mail';

const paths: Record<IconName, React.ReactNode> = {
  management: (
    <>
      <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
      <path d="M8 15.5v-3M12 15.5v-6M16 15.5v-8" />
    </>
  ),
  research: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5 5M8 10.5h5M10.5 8v5" />
    </>
  ),
  marketing: (
    <>
      <path d="M4 10v4h3l7 4V6L7 10H4z" />
      <path d="M17.5 9a4 4 0 0 1 0 6" />
    </>
  ),
  automation: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="12" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8.3 7.1l7.4 3.8M8.3 16.9l7.4-3.8" />
    </>
  ),
  products: (
    <>
      <rect x="3.5" y="5" width="17" height="12" rx="2" />
      <path d="M9 20h6M12 17v3M7 9h5" />
    </>
  ),
  video: (
    <>
      <rect x="3.5" y="6" width="12" height="12" rx="2" />
      <path d="M15.5 10.5l5-3v9l-5-3" />
    </>
  ),
  gears: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2L18 18M6 18l1.8-1.8M16.2 7.8L18 6" />
    </>
  ),
  check: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 12.5l2.7 2.7L16 9.5" />
    </>
  ),
  scope: (
    <>
      <path d="M6 3.5h9l3.5 3.5v13.5H6z" />
      <path d="M9 11h6M9 14.5h6M9 18h3.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  whatsapp: (
    <>
      <path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.6 18.6z" />
      <path d="M9.2 9.3c.3 2.2 2.4 4.4 4.9 5l1-1.2-1.8-.9-.7.8c-1-.4-1.8-1.2-2.2-2.2l.8-.7-.9-1.8z" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </>
  )
};

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
