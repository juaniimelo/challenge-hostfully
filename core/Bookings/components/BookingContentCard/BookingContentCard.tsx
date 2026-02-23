"use client";

import { BookingCard, Avatar, Button } from "@/design-system";
import { CalendarDays, Minus, Edit, Trash2 } from "lucide-react";
import type { Booking } from "@/core/Bookings/domain";
import { DeleteModal } from "../DeleteModal/DeleteModal";
import { useBookingContentCard } from "../../hooks/useBookingContentCard";
import { formatDisplayDate } from "@/lib/utils";

interface BookingContentCardProps {
  booking: Booking;
  onEdit: (booking: Booking) => void;
  onDelete: (booking: Booking) => void;
}

export const BookingContentCard = ({ booking, onEdit, onDelete }: BookingContentCardProps) => {
  const { handleEdit, openDeleteModal, closeDeleteModal, handleConfirmDelete, isDeleteModalOpen } = useBookingContentCard(booking, onEdit, onDelete);
  return (
    <>
    <BookingCard>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar />
          <div className="flex flex-col min-w-0">
            <span className="text-md font-bold text-gray-dark truncate">{booking.guestName}</span>
            <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} strokeWidth={2} className="text-gray-medium shrink-0" />
                <span className="text-sm text-gray-medium">
                  {formatDisplayDate(booking.startDate)}
                </span>
              </div>
              <Minus size={14} strokeWidth={1.5} className="text-gray-medium shrink-0" />
              <div className="flex items-center gap-2">
                <CalendarDays size={16} strokeWidth={2} className="text-gray-medium shrink-0" />
                <span className="text-sm text-gray-medium">
                  {formatDisplayDate(booking.endDate)}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="secondary"
            type="button"
            isIconOnly
            onClick={handleEdit}
            aria-label="Edit booking"
            className="w-full sm:w-auto"
          >
            <Edit size={16} strokeWidth={2} />
          </Button>
          <Button
            variant="danger"
            type="button"
            isIconOnly
            onClick={openDeleteModal}
            aria-label="Delete booking"
            className="w-full sm:w-auto"
          >
            <Trash2 size={16} strokeWidth={2} />
          </Button>
        </div>
      </div>
    </BookingCard>
    <DeleteModal isOpen={isDeleteModalOpen} onClose={closeDeleteModal} booking={booking} onConfirm={handleConfirmDelete} />
    </>
  );
};
