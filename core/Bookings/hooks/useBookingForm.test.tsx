import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useBookingForm } from "./useBookingForm";
import type { Booking } from "@/core/Bookings/domain";

const mockAddBooking = vi.fn();
const mockUpdateBooking = vi.fn();
const mockSetEditingBooking = vi.fn();

const mockBookings: Booking[] = [];
const mockEditingBooking: Booking | null = null;

vi.mock("@/store/useBookingStore", () => ({
  useBookingStore: (selector: (s: unknown) => unknown) => {
    const state = {
      get bookings() {
        return mockBookings;
      },
      get editingBooking() {
        return mockEditingBooking;
      },
      addBooking: mockAddBooking,
      updateBooking: mockUpdateBooking,
      setEditingBooking: mockSetEditingBooking,
    };
    return selector(state);
  },
}));

function TestForm() {
  const { form, handleSubmit, todayStr, endDateMin } = useBookingForm();
  const { register } = form;
  return (
    <form onSubmit={handleSubmit} data-testid="booking-form">
      <input {...register("guestName")} placeholder="Guest name" />
      <input {...register("startDate")} placeholder="Start" />
      <input {...register("endDate")} placeholder="End" />
      <button type="submit">Save</button>
      <span data-testid="today">{todayStr}</span>
      <span data-testid="endMin">{endDateMin}</span>
    </form>
  );
}

describe("useBookingForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockBookings.length = 0;
  });

  it("exposes todayStr and endDateMin for form constraints", () => {
    render(<TestForm />);
    expect(screen.getByTestId("booking-form")).toBeInTheDocument();
    expect(screen.getByTestId("today")).toHaveTextContent(/\d{4}-\d{2}-\d{2}/);
  });

  it("calls addBooking when submit is valid and store is empty", async () => {
    render(<TestForm />);
    fireEvent.change(screen.getByPlaceholderText("Guest name"), {
      target: { value: "John" },
    });
    fireEvent.change(screen.getByPlaceholderText("Start"), {
      target: { value: "2024-02-01" },
    });
    fireEvent.change(screen.getByPlaceholderText("End"), {
      target: { value: "2024-02-05" },
    });
    fireEvent.click(screen.getByRole("button", { name: /save/i }));

    await waitFor(() => {
      expect(mockAddBooking).toHaveBeenCalledWith({
        guestName: "Doe",
        startDate: "2024-02-01",
        endDate: "2024-02-05",
      });
    });
    expect(mockUpdateBooking).not.toHaveBeenCalled();
  });

  it("does not call addBooking when dates overlap with existing booking", async () => {
    mockBookings.push({
      id: "1",
      guestName: "Existing",
      startDate: "2024-02-10",
      endDate: "2024-02-15",
    });

    render(<TestForm />);
    fireEvent.change(screen.getByPlaceholderText("Guest name"), {
      target: { value: "New Guest" },
    });
    fireEvent.change(screen.getByPlaceholderText("Start"), {
      target: { value: "2024-02-12" },
    });
    fireEvent.change(screen.getByPlaceholderText("End"), {
      target: { value: "2024-02-18" },
    });
    fireEvent.click(screen.getByRole("button", { name: /save/i }));

    await waitFor(() => {
      expect(mockAddBooking).not.toHaveBeenCalled();
    });
  });
});
