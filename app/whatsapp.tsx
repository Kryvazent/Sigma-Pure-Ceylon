export function whatsappUrl(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="21" height="21" aria-hidden="true">
      <path fillRule="evenodd" d="M12 1a11 11 0 0 0-9.6 16.38L.9 23.1l5.85-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.97 16.51l-3.31.88.88-3.25A9 9 0 0 1 12 3Z"/>
      <path d="M8.4 6.6c-.5-.1-.9 0-1.3.5-1.1 1.2-1.3 2.6-.4 4.3 1.4 2.9 4.3 5.6 7.5 6.1 1.8.3 3.5-.9 3.5-2.5 0-.4-.1-.5-.6-.8l-2.3-1.1c-.4-.2-.7-.1-.9.2l-1 1.2c-.2.2-.4.2-.8 0a9 9 0 0 1-3.2-3.1c-.2-.4-.1-.5.2-.8l.7-.9c.2-.3.2-.6.1-.9L8.98 7c-.1-.3-.3-.4-.58-.4Z"/>
    </svg>
  );
}
