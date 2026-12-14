/** Simple WhatsApp glyph (speech bubble with a handset), drawn in currentColor. */
export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.6a9.4 9.4 0 0 0-8.1 14.1L2.6 21.4l4.8-1.3A9.4 9.4 0 1 0 12 2.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path
        d="M8.6 7.6c.3-.3.8-.3 1 .1l.9 1.9c.1.3.1.6-.1.8l-.6.7c.6 1.3 1.7 2.4 3 3l.7-.6c.2-.2.5-.3.8-.1l1.9.9c.4.2.4.7.1 1-.6.7-1.5 1.1-2.4.9-3-.7-5.5-3.2-6.2-6.2-.2-.9.2-1.8.9-2.4Z"
        fill="currentColor"
      />
    </svg>
  );
}
