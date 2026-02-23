import { describe, it, expect } from "vitest";
import {
  isOverlapping,
  validateBookingOverlap,
  type Booking,
} from "./booking";

const booking = (
  id: string,
  start: string,
  end: string,
  guestName = "Guest"
): Booking => ({ id, guestName, startDate: start, endDate: end });

describe("isOverlapping", () => {
  it("returns false when there are no existing bookings", () => {
    expect(isOverlapping("2024-01-10", "2024-01-15", [])).toBe(false);
  });

  it("returns false when new range is entirely before existing", () => {
    const bookings = [booking("1", "2024-01-20", "2024-01-25")];
    expect(isOverlapping("2024-01-05", "2024-01-09", bookings)).toBe(false);
  });

  it("returns false when new range is entirely after existing", () => {
    const bookings = [booking("1", "2024-01-05", "2024-01-10")];
    expect(isOverlapping("2024-01-15", "2024-01-20", bookings)).toBe(false);
  });

  it("returns true when new range overlaps at the start", () => {
    const bookings = [booking("1", "2024-01-10", "2024-01-20")];
    expect(isOverlapping("2024-01-05", "2024-01-12", bookings)).toBe(true);
  });

  it("returns true when new range overlaps at the end", () => {
    const bookings = [booking("1", "2024-01-10", "2024-01-20")];
    expect(isOverlapping("2024-01-18", "2024-01-25", bookings)).toBe(true);
  });

  it("returns true when new range contains existing", () => {
    const bookings = [booking("1", "2024-01-12", "2024-01-14")];
    expect(isOverlapping("2024-01-10", "2024-01-20", bookings)).toBe(true);
  });

  it("returns true when new range is contained by existing", () => {
    const bookings = [booking("1", "2024-01-10", "2024-01-20")];
    expect(isOverlapping("2024-01-12", "2024-01-15", bookings)).toBe(true);
  });

  it("returns false when ignoring an id (editing same booking)", () => {
    const bookings = [booking("1", "2024-01-10", "2024-01-20")];
    expect(isOverlapping("2024-01-10", "2024-01-20", bookings, "1")).toBe(false);
  });

  it("returns true when overlapping another booking even if one is ignored", () => {
    const bookings = [
      booking("1", "2024-01-10", "2024-01-15"),
      booking("2", "2024-01-20", "2024-01-25"),
    ];
    expect(isOverlapping("2024-01-18", "2024-01-22", bookings, "1")).toBe(true);
  });
});

describe("validateBookingOverlap", () => {
  it("returns valid: true when no overlap", () => {
    const bookings = [booking("1", "2024-01-10", "2024-01-15")];
    const result = validateBookingOverlap("2024-01-20", "2024-01-25", bookings);
    expect(result).toEqual({ valid: true });
  });

  it("returns valid: false with error message when overlap", () => {
    const bookings = [booking("1", "2024-01-10", "2024-01-20")];
    const result = validateBookingOverlap("2024-01-15", "2024-01-25", bookings);
    expect(result).toEqual({
      valid: false,
      errors: ["This booking overlaps with an existing booking."],
    });
  });

  it("returns valid: true when editing same booking (ignoreId)", () => {
    const bookings = [booking("1", "2024-01-10", "2024-01-20")];
    const result = validateBookingOverlap(
      "2024-01-10",
      "2024-01-20",
      bookings,
      "1"
    );
    expect(result).toEqual({ valid: true });
  });
});
