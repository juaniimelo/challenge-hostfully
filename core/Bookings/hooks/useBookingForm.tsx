"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { today, getLocalTimeZone } from "@internationalized/date";
import { validateBookingOverlap } from "@/core/Bookings/domain";
import { useBookingStore } from "@/store/useBookingStore";
import {
  bookingFormSchema,
  type BookingFormValues,
} from "../schemas/bookingFormSchema";

const defaultValues: BookingFormValues = {
  guestName: "",
  startDate: "",
  endDate: "",
};

export const useBookingForm = () => {
  const bookings = useBookingStore((s) => s.bookings);
  const editingBooking = useBookingStore((s) => s.editingBooking);
  const addBooking = useBookingStore((s) => s.addBooking);
  const updateBooking = useBookingStore((s) => s.updateBooking);
  const setEditingBooking = useBookingStore((s) => s.setEditingBooking);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues,
  });

  const { reset, handleSubmit: rhfHandleSubmit, setError } = form;

  const resetForm = () => {
    reset(defaultValues);
    setEditingBooking(null);
  };

  const onSubmit = (data: BookingFormValues) => {
    const overlapResult = validateBookingOverlap(
      data.startDate,
      data.endDate,
      bookings,
      editingBooking?.id
    );

    if (!overlapResult.valid) {
      setError("root", {
        type: "manual",
        message: overlapResult.errors[0],
      });
      return;
    }

    if (editingBooking) {
      updateBooking({
        id: editingBooking.id,
        guestName: data.guestName,
        startDate: data.startDate,
        endDate: data.endDate,
      });
    } else {
      addBooking({
        guestName: data.guestName,
        startDate: data.startDate,
        endDate: data.endDate,
      });
    }

    resetForm();
  };

  const handleCancel = () => {
    resetForm();
  };

  useEffect(() => {
    if (editingBooking) {
      reset({
        guestName: editingBooking.guestName,
        startDate: editingBooking.startDate,
        endDate: editingBooking.endDate,
      });
    } else {
      reset(defaultValues);
    }
  }, [editingBooking, reset]);

  const isEditing = editingBooking !== null;
  const todayStr = today(getLocalTimeZone()).toString();
  /* eslint-disable-next-line react-hooks/incompatible-library */
  const watched = form.watch();
  const endDateMin = watched.startDate || todayStr;
  const canSave =
    watched.guestName?.trim() !== "" &&
    watched.startDate !== "" &&
    watched.endDate !== "";

  return {
    form,
    resetForm,
    handleSubmit: rhfHandleSubmit(onSubmit),
    handleCancel,
    isEditing,
    todayStr,
    endDateMin,
    canSave,
  };
};
