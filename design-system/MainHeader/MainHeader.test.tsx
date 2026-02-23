import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MainHeader } from "./MainHeader";

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) =>
    React.createElement("a", { href }, children),
}));

describe("MainHeader", () => {
  it("renders the app title Booking Manager", () => {
    render(<MainHeader />);
    expect(screen.getByText("Booking Manager")).toBeInTheDocument();
  });

  it("renders a link to home", () => {
    render(<MainHeader />);
    const link = screen.getByRole("link", { name: /Booking Manager/i });
    expect(link).toHaveAttribute("href", "/");
  });

  it("renders within a header element", () => {
    const { container } = render(<MainHeader />);
    const header = container.querySelector("header");
    expect(header).toBeInTheDocument();
  });
});
