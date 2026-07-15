/** ESTADLY concierge — used in Footer + About page */
export const ESTADLY_WHATSAPP_E164 = '201121133485';

/**
 * Build a WhatsApp URL for a specific restaurant.
 * Uses the restaurant's own number, not ESTADLY's.
 */
export function buildWhatsAppOrderUrl(restaurantName: string, whatsappNumber: string): string {
    const message = `Hello, I would like to order from ${restaurantName} via ESTADLY`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Build a WhatsApp URL for ESTADLY concierge.
 * Used in Footer + About page.
 */
export function buildEstadlyWhatsAppUrl(customMessage?: string): string {
    const message = customMessage ?? "Hello, I'd like to explore ESTADLY's seafood recommendations";
    return `https://wa.me/${ESTADLY_WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}
