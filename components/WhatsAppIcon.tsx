/** Small chat-bubble glyph for WhatsApp buttons. Decorative: the button always carries a text label. */
export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9.1 8.4c-.4.9-.1 2 1.2 3.5 1.4 1.5 2.6 2.1 3.7 1.9l.9-.9-1.7-1.2-.8.6c-.7-.3-1.4-.9-1.8-1.7l.5-.8-1.2-1.7-.8.3Z" fill="currentColor" />
    </svg>
  );
}
