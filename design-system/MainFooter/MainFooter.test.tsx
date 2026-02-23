import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MainFooter } from "./MainFooter";

describe("MainFooter", () => {
  it("renders the version text", () => {
    render(<MainFooter />);
    expect(screen.getByText(/Booking Manager v1\.0\.0/)).toBeInTheDocument();
  });

  it("renders within a footer element", () => {
    const { container } = render(<MainFooter />);
    const footer = container.querySelector("footer");
    expect(footer).toBeInTheDocument();
  });
});
