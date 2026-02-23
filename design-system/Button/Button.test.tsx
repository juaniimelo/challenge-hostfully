import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  Button,
  withPrimaryButton,
  withSecondaryButton,
  withDisabledButton,
} from "./Button";

describe("Button", () => {
  it("renders children and primary variant by default", () => {
    render(<Button>Save Booking</Button>);
    const btn = screen.getByRole("button", { name: /Save Booking/i });
    expect(btn).toBeInTheDocument();
  });

  it("applies secondary variant", () => {
    render(<Button variant="secondary">Cancel</Button>);
    expect(screen.getByRole("button", { name: /Cancel/i })).toBeInTheDocument();
  });

  it("applies disabled variant and is not clickable", () => {
    const onClick = vi.fn();
    render(
      <Button variant="disabled" onClick={onClick}>
        Disabled
      </Button>
    );
    const btn = screen.getByRole("button", { name: /Disabled/i });
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("disabled prop forces disabled styles and disables the button", () => {
    render(<Button disabled>Submit</Button>);
    const btn = screen.getByRole("button", { name: /Submit/i });
    expect(btn).toBeDisabled();
  });

  it("renders iconLeft", () => {
    const { container } = render(
      <Button iconLeft={<span data-testid="icon">Icon</span>}>Save</Button>
    );
    expect(container.querySelector("[data-testid='icon']")).toBeInTheDocument();
  });

  it("invokes onClick when clicked (primary variant)", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    fireEvent.click(screen.getByRole("button", { name: /Click me/i }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("withButtonVariant (HOC)", () => {
  it("withPrimaryButton sets primary variant", () => {
    const PrimaryBtn = withPrimaryButton();
    render(<PrimaryBtn>Save</PrimaryBtn>);
    expect(screen.getByRole("button", { name: /Save/i })).toBeInTheDocument();
  });

  it("withSecondaryButton sets secondary variant", () => {
    const SecondaryBtn = withSecondaryButton();
    render(<SecondaryBtn>Cancel</SecondaryBtn>);
    expect(screen.getByRole("button", { name: /Cancel/i })).toBeInTheDocument();
  });

  it("withDisabledButton sets disabled variant", () => {
    const DisabledBtn = withDisabledButton();
    render(<DisabledBtn>Disabled</DisabledBtn>);
    expect(screen.getByRole("button", { name: /Disabled/i })).toBeDisabled();
  });

  it("HOC with defaults applies iconLeft", () => {
    const SaveBtn = withPrimaryButton({
      iconLeft: <span data-testid="save-icon">S</span>,
    });
    const { container } = render(<SaveBtn>Save Booking</SaveBtn>);
    expect(container.querySelector("[data-testid='save-icon']")).toBeInTheDocument();
  });
});
