'use client';
import { Title, Badge } from "@/design-system";
import { EmptyState } from "../EmptyState/EmptyState";
import { BookingContentCard } from "../BookingContentCard/BookingContentCard";
import { useBookingContent } from "../../hooks/useBookingContent";

export const BookingContent = () => {
  const { bookings, handleEdit, handleDelete } = useBookingContent();

  if (bookings.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="w-full min-w-0 flex-1 flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Title label="Current Bookings" />
        <Badge
          label={bookings.length.toString()}
          variant="primary"
          className="text-sm text-gray-dark font-bold"
        />
      </div>
      {bookings.map((booking) => (
        <BookingContentCard
          key={booking.id}
          booking={booking}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};
