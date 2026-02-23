import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Title } from "./Title";

describe("Title", () => {
  it("renders the label as heading", () => {
    render(<Title label="Booking Manager" />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent("Booking Manager");
  });

  it("renders empty label without crashing", () => {
    render(<Title label="" />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("");
  });
});
