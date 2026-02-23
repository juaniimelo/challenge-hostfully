import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BookingAlert } from "./BookingAlert";

describe("BookingAlert", () => {
  it("renders title and description for info variant", () => {
    render(
      <BookingAlert
        variant="info"
        title="Information"
        description="This is an info message."
      />
    );
    expect(screen.getByText("Information")).toBeInTheDocument();
    expect(screen.getByText("This is an info message.")).toBeInTheDocument();
  });

  it("renders title and description for success variant", () => {
    render(
      <BookingAlert
        variant="success"
        title="Success"
        description="Booking confirmed."
      />
    );
    expect(screen.getByText("Success")).toBeInTheDocument();
    expect(screen.getByText("Booking confirmed.")).toBeInTheDocument();
  });

  it("renders title and description for error variant", () => {
    render(
      <BookingAlert
        variant="error"
        title="Error"
        description="Something went wrong."
      />
    );
    expect(screen.getByText("Error")).toBeInTheDocument();
    expect(screen.getByText("Something went wrong.")).toBeInTheDocument();
  });

  it("renders title and description for warning variant", () => {
    render(
      <BookingAlert
        variant="warning"
        title="Warning"
        description="Please check your input."
      />
    );
    expect(screen.getByText("Warning")).toBeInTheDocument();
    expect(screen.getByText("Please check your input.")).toBeInTheDocument();
  });

  it("renders multi-line description", () => {
    render(
      <BookingAlert
        variant="info"
        title="Multi-line"
        description={"Line 1\nLine 2"}
      />
    );
    const description = screen.getByText(/Line 1/);
    expect(description).toBeInTheDocument();
    expect(description.textContent).toMatch(/Line 1/);
    expect(description.textContent).toMatch(/Line 2/);
  });
});
