import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Input } from "./Input";

describe("Input", () => {
  it("renders label and associates it with the input", () => {
    render(
      <Input
        label="Email"
        value=""
        onChange={() => {}}
        placeholder="Enter email"
      />
    );
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter email")).toBeInTheDocument();
  });

  it("renders with default status", () => {
    render(
      <Input label="Name" value="" onChange={() => {}} placeholder="Name" />
    );
    const input = screen.getByPlaceholderText("Name");
    expect(input).toBeInTheDocument();
  });

  it("propagates value and onChange", () => {
    const handleChange = vi.fn();
    render(
      <Input
        label="Search"
        value=""
        onChange={handleChange}
        placeholder="Search"
      />
    );
    const input = screen.getByPlaceholderText("Search");
    fireEvent.change(input, { target: { value: "test" } });
    expect(handleChange).toHaveBeenCalled();
  });

  it("accepts error status and renders correctly", () => {
    render(
      <Input
        label="Field"
        value=""
        onChange={() => {}}
        status="error"
        placeholder="Field"
      />
    );
    expect(screen.getByLabelText(/Field/i)).toBeInTheDocument();
  });

  it("renders as disabled when disabled prop is true", () => {
    render(
      <Input
        label="Disabled"
        value=""
        onChange={() => {}}
        disabled
        placeholder="Disabled"
      />
    );
    expect(screen.getByPlaceholderText("Disabled")).toBeDisabled();
  });

  it("renders iconLeft when provided", () => {
    const { container } = render(
      <Input
        label="With icon"
        value=""
        onChange={() => {}}
        iconLeft={<span data-testid="left-icon">L</span>}
        placeholder="With icon"
      />
    );
    expect(container.querySelector("[data-testid='left-icon']")).toBeInTheDocument();
  });

  it("renders iconRight when provided", () => {
    const { container } = render(
      <Input
        label="With icon"
        value=""
        onChange={() => {}}
        iconRight={<span data-testid="right-icon">R</span>}
        placeholder="With icon"
      />
    );
    expect(container.querySelector("[data-testid='right-icon']")).toBeInTheDocument();
  });
});
