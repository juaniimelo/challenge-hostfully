import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BookingCard } from "./BookingCard";

describe("BookingCard", () => {
  it("renders children", () => {
    render(
      <BookingCard>
        <span>Card content</span>
      </BookingCard>
    );
    expect(screen.getByText("Card content")).toBeInTheDocument();
  });

  it("renders multiple children", () => {
    render(
      <BookingCard>
        <h2>Title</h2>
        <p>Description</p>
      </BookingCard>
    );
    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Description")).toBeInTheDocument();
  });
});
