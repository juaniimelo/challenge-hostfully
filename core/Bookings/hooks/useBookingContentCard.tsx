"use client";

import { useCallback, useState } from "react";
import type { Booking } from "@/core/Bookings/domain";

export const useBookingContentCard = (booking: Booking, onEdit: (booking: Booking) => void, onDelete: (booking: Booking) => void) => {
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleEdit = useCallback(() => onEdit(booking), [booking, onEdit]);
  const openDeleteModal = useCallback(() => setIsDeleteModalOpen(true), []);
  const closeDeleteModal = useCallback(() => setIsDeleteModalOpen(false), []);
  const handleConfirmDelete = useCallback(() => {
    onDelete(booking);
    closeDeleteModal();
  }, [booking, onDelete, closeDeleteModal]);

    
    return { handleEdit, openDeleteModal, closeDeleteModal, handleConfirmDelete, isDeleteModalOpen }
}