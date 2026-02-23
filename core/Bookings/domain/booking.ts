/**
 * Domain entity and business rules for bookings.
 * No framework or UI dependencies — pure logic.
 */

export interface Booking {
  id: string;
  guestName: string;
  startDate: string;
  endDate: string;
}

export type ValidationResult =
  | { valid: true }
  | { valid: false; errors: string[] };

/**
 * Returns true if the date range [newStart, newEnd] overlaps with any existing booking.
 * Use ignoreId when editing to exclude the current booking from the check.
 */
export function isOverlapping(
  newStart: string,
  newEnd: string,
  bookings: Booking[],
  ignoreId?: string
): boolean {
  const start = new Date(newStart).getTime();
  const end = new Date(newEnd).getTime();

  return bookings.some((b) => {
    if (ignoreId && b.id === ignoreId) return false;
    const existingStart = new Date(b.startDate).getTime();
    const existingEnd = new Date(b.endDate).getTime();
    return start <= existingEnd && end >= existingStart;
  });
}

/**
 * Validates that the date range does not overlap with existing bookings.
 * Field-level validation (guest name, required dates, start <= end) is handled by the form schema (Zod).
 */
export function validateBookingOverlap(
  startDate: string,
  endDate: string,
  bookings: Booking[],
  ignoreId?: string
): ValidationResult {
  if (isOverlapping(startDate, endDate, bookings, ignoreId)) {
    return {
      valid: false,
      errors: ["This booking overlaps with an existing booking."],
    };
  }
  return { valid: true };
}
