import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { InputText, withInputText } from "./InputText";

describe("InputText", () => {
  it("renders label and placeholder", () => {
    render(
      <InputText
        label="Guest Name"
        placeholder="e.g. Sarah Jenkins"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByLabelText(/Guest Name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText("e.g. Sarah Jenkins")).toBeInTheDocument();
  });

  it("shows default icon (person)", () => {
    const { container } = render(
      <InputText label="Guest Name" value="" onChange={() => {}} />
    );
    const wrapper = container.querySelector('[aria-hidden="true"]');
    expect(wrapper).toBeInTheDocument();
  });

  it("propagates value and onChange", () => {
    const handleChange = vi.fn();
    render(
      <InputText
        label="Guest Name"
        value=""
        onChange={handleChange}
        placeholder="Type here"
      />
    );
    const input = screen.getByPlaceholderText("Type here");
    fireEvent.change(input, { target: { value: "Sarah" } });
    expect(handleChange).toHaveBeenCalled();
  });

  it("accepts error status and renders correctly", () => {
    render(
      <InputText
        label="Guest Name"
        value=""
        onChange={() => {}}
        status="error"
      />
    );
    expect(screen.getByLabelText(/Guest Name/i)).toBeInTheDocument();
  });
});

describe("withInputText (HOC)", () => {
  it("applies default placeholder from HOC", () => {
    const GuestNameInput = withInputText({ placeholder: "e.g. John Doe" });
    render(
      <GuestNameInput label="Guest Name" value="" onChange={() => {}} />
    );
    expect(screen.getByPlaceholderText("e.g. John Doe")).toBeInTheDocument();
  });

  it("allows overriding default props", () => {
    const GuestNameInput = withInputText({ placeholder: "Default" });
    render(
      <GuestNameInput
        label="Guest Name"
        placeholder="Overridden"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByPlaceholderText("Overridden")).toBeInTheDocument();
  });
});
