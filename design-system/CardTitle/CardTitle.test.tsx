import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CardTitle } from "./CardTitle";

describe("CardTitle", () => {
  it("renders the title as heading", () => {
    render(<CardTitle title="Booking Details" />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent("Booking Details");
  });

  it("renders empty title without crashing", () => {
    render(<CardTitle title="" />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("");
  });
});
