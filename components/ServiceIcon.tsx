/** Monochrome line icons, one per service. Decorative: always aria-hidden.
 *  `tile` wraps the icon in a soft teal square (.icon-tile) for cards and chips. */
const paths: Record<string, string> = {
  marketing: 'M4 14v-4l11-5v14L4 14Zm0 0 2 6h3l-1.5-5.2M18 9.5a3 3 0 0 1 0 5',
  ads: 'M3 5h18v11H3zM8 20h8M12 16v4M7 12l3-3 3 2 4-4',
  'marketing-consulting': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
  video: 'M3 6h13v12H3zM16 10l5-3v10l-5-3',
  management: 'M10 3h4v4h-4zM3 17h4v4H3zM10 17h4v4h-4zM17 17h4v4h-4zM12 7v5M5 17v-5h14v5',
  research: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 21 21M8 12V10M10.5 12V8M13 12v-3',
  ai: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4M10 10h4v4h-4z',
  automation: 'M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4',
  products: 'M3 4h18v12H3zM8 20h8M12 16v4M7 8l-2 2 2 2M17 8l2 2-2 2M13 7l-2 6'
};

export function ServiceIcon({ id, size = 24, tile = false }: { id: string; size?: number; tile?: boolean }) {
  const svg = (
    <svg className="svc-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={paths[id] ?? paths.marketing} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (!tile) return svg;
  return (
    <span className="icon-tile" aria-hidden="true">
      {svg}
    </span>
  );
}
