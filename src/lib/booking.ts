/**
 * Booking architecture.
 *
 * Today the site runs in "informational" mode: the CTA leads to a page that
 * explains the future flow and invites clients to book by phone or e-mail.
 * When a real calendar/booking backend is ready, implement the
 * BookingProvider interface below (e.g. Cal.com, a custom API, Sanity
 * scheduling) and swap the provider instance — the CTA, the page and the
 * multi-step UI skeleton stay untouched.
 */

export interface AvailableSlot {
  /** ISO date, yyyy-mm-dd */
  date: string;
  /** time, HH:mm */
  time: string;
}

export interface BookingRequest {
  slot: AvailableSlot;
  name: string;
  email: string;
  phone: string;
  message?: string;
}

export interface BookingProvider {
  /** Whether interactive online booking is currently enabled. */
  isEnabled(): Promise<boolean>;
  /** Available dates/times to offer in step 1–2 of the flow. */
  getAvailableSlots(): Promise<AvailableSlot[]>;
  /** Submit the client's request in the final step. */
  submitRequest(request: BookingRequest): Promise<{ ok: boolean }>;
}

export const infoBookingProvider: BookingProvider = {
  async isEnabled() {
    return false;
  },
  async getAvailableSlots() {
    return [];
  },
  async submitRequest() {
    return { ok: false };
  },
};
