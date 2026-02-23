import { BookingAside, BookingContent } from "../components";

export const BookingLayout = () => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10 w-full max-w-[1400px] mx-auto">
      <BookingAside />
      <BookingContent />
    </div>
  );
};
