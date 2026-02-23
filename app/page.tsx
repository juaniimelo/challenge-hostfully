import { MainHeader, MainFooter } from "@/design-system";
import { BookingLayout } from "@/core/Bookings/layout/BookingLayout";

export default function Booking() {
  return (
    <div className="min-h-screen flex flex-col w-full bg-background">
      <MainHeader />
      <main className="flex-1 w-full min-h-0 px-4 sm:px-6 md:px-10 lg:px-20 py-6 md:py-10 overflow-auto">
        <BookingLayout />
      </main>
      <MainFooter />
    </div>
  );
}
