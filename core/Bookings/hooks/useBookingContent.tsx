"use client";

import { useCallback } from "react";
import { useBookingStore } from "@/store/useBookingStore";

export const useBookingContent = () => {
    const bookings = useBookingStore((s) => s.bookings);
  const setEditingBooking = useBookingStore((s) => s.setEditingBooking);
  const deleteBooking = useBookingStore((s) => s.deleteBooking);

  const handleEdit = useCallback((booking: { id: string; guestName: string; startDate: string; endDate: string }) => {
    setEditingBooking(booking);
  }, [setEditingBooking]);

  const handleDelete = useCallback((booking: { id: string }) => {
    deleteBooking(booking.id);
  }, [deleteBooking]);



    return { handleEdit, handleDelete, bookings }
}