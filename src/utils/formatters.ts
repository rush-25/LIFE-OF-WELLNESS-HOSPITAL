export function formatPhoneLink(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits}`;
}

export function formatCounter(index: number, total: number): string {
  return `${index + 1} / ${total}`;
}
