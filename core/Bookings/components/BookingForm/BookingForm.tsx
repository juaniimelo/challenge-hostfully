"use client";

import { Save } from "lucide-react";
import { Controller } from "react-hook-form";
import {
  withInputText,
  withInputDate,
  withPrimaryButton,
  withSecondaryButton,
  BookingAlert,
} from "@/design-system";
import { useBookingForm } from "../../hooks/useBookingForm";

const GuestNameInput = withInputText({ placeholder: "e.g. Sarah Jenkins" });
const StartDateInput = withInputDate();
const EndDateInput = withInputDate();
const SaveBookingButton = withPrimaryButton({ iconLeft: <Save size={20} /> });
const CancelButton = withSecondaryButton();

export const BookingForm = () => {
  const {
    form,
    handleSubmit,
    handleCancel,
    isEditing,
    todayStr,
    endDateMin,
    canSave,
  } = useBookingForm();

  const {
    control,
    formState: { errors },
  } = form;

  const errorMessages = [
    errors.root?.message,
    errors.guestName?.message,
    errors.startDate?.message,
    errors.endDate?.message,
  ].filter(Boolean) as string[];

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {errorMessages.length > 0 && (
        <BookingAlert
          variant="error"
          title="Validation error"
          description={errorMessages.join("\n")}
        />
      )}
      <Controller
        name="guestName"
        control={control}
        render={({ field }) => (
          <GuestNameInput
            label="Guest Name"
            value={field.value}
            onChange={(e) => field.onChange(e.target.value)}
            status={errors.guestName ? "error" : "default"}
          />
        )}
      />
      <div className="flex flex-col sm:flex-row sm:items-center w-full gap-4">
        <Controller
          name="startDate"
          control={control}
          render={({ field }) => (
            <StartDateInput
              label="Start Date"
              value={field.value}
              min={todayStr}
              onChange={field.onChange}
              status={errors.startDate ? "error" : "default"}
            />
          )}
        />
        <Controller
          name="endDate"
          control={control}
          render={({ field }) => (
            <EndDateInput
              label="End Date"
              value={field.value}
              min={endDateMin}
              isDisabled={!form.watch("startDate")}
              onChange={field.onChange}
              status={errors.endDate ? "error" : "default"}
            />
          )}
        />
      </div>
      <div className="flex flex-col-reverse sm:flex-row gap-2">
        <SaveBookingButton type="submit" className="w-full" disabled={!canSave}>
          Save Booking
        </SaveBookingButton>
        {isEditing && (
          <CancelButton type="button" onClick={handleCancel}>
            Cancel
          </CancelButton>
        )}
      </div>
    </form>
  );
};
