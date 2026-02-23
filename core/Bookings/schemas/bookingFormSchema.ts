import { z } from "zod";

export const bookingFormSchema = z
  .object({
    guestName: z
      .string()
      .min(1, "Guest name is required.")
      .transform((s) => s.trim()),
    startDate: z.string().min(1, "Start date is required."),
    endDate: z.string().min(1, "End date is required."),
  })
  .refine(
    (data) => {
      if (!data.startDate || !data.endDate) return true;
      return new Date(data.startDate) <= new Date(data.endDate);
    },
    {
      message: "Start date must not be after end date.",
      path: ["endDate"],
    }
  );

export type BookingFormValues = z.infer<typeof bookingFormSchema>;
