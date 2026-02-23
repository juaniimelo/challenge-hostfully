"use client";

import { ConfirmModal } from "@/design-system";
import type { Booking } from "@/core/Bookings/domain";

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking;
  onConfirm: () => void;
}

export const DeleteModal = ({
  isOpen,
  onClose,
  booking,
  onConfirm,
}: DeleteModalProps) => {
  return (
    <ConfirmModal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete booking"
      confirmLabel="Delete"
      confirmVariant="danger"
      onConfirm={onConfirm}
    >
      <p>
        Are you sure you want to delete the booking for{" "}
        <strong>{booking.guestName}</strong>? This action cannot be undone.
      </p>
    </ConfirmModal>
  );
};
