const fallbackNumber = "2348000000000";

export function createWhatsAppUrl(message: string): string {
  const number = import.meta.env.PUBLIC_WHATSAPP_NUMBER || fallbackNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const defaultOrderMessage =
  "Hello Kiki's House! I'd like to place an order.";
