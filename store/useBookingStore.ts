import { create } from "zustand";
import type { Booking } from "@/core/Bookings/domain";

export type { Booking } from "@/core/Bookings/domain";

interface BookingState {
  bookings: Booking[];
  editingBooking: Booking | null;
  addBooking: (booking: Omit<Booking, "id">) => void;
  updateBooking: (updatedBooking: Booking) => void;
  deleteBooking: (id: string) => void;
  setEditingBooking: (booking: Booking | null) => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  bookings: [],
  editingBooking: null,

  addBooking: (booking) => {
    const newBooking: Booking = {
      ...booking,
      id: crypto.randomUUID(),
    };
    set((state) => ({
      bookings: [...state.bookings, newBooking],
    }));
  },

  updateBooking: (updatedBooking) => {
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === updatedBooking.id ? updatedBooking : b
      ),
      editingBooking: null,
    }));
  },

  deleteBooking: (id) => {
    set((state) => ({
      bookings: state.bookings.filter((b) => b.id !== id),
      editingBooking: state.editingBooking?.id === id ? null : state.editingBooking,
    }));
  },

  setEditingBooking: (booking) => {
    set({ editingBooking: booking });
  },
}));
