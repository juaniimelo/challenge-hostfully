"use client";

import { BookingCard, CardTitle, Badge, BookingAlert } from "@/design-system";
import { BookingForm } from "../BookingForm/BookingForm";
import { useBookingStore } from "@/store/useBookingStore";

export const BookingAside = () => {
  const editingBooking = useBookingStore((s) => s.editingBooking);
  const isEditMode = editingBooking !== null;

  return (
    <div className="w-full min-w-0 lg:max-w-md flex flex-col gap-5 shrink-0">
      <BookingCard>
        <div className="flex items-center justify-between">
          <CardTitle title="Add New Booking" />
          <Badge
            label={isEditMode ? "Edition Mode" : "Creation Mode"}
            variant="primary"
          />
        </div>
        <BookingForm />
      </BookingCard>
      <BookingAlert
        variant="info"
        title="What this app does"
        description={`This is a booking manager: guests make a reservation by selecting a start and end date and submitting their booking for a property.
        
          You can create new bookings, read the list of current bookings, edit any booking (guest name or dates), and delete one. All data is stored in a global state store so it stays consistent across the page.
        
          The app validates dates (start must not be after end) and prevents overlapping bookings. The interface is fully responsive for desktop and mobile.`}
      />
    </div>
  );
};
