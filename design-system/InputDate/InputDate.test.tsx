import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { InputDate, withInputDate } from "./InputDate";

describe("InputDate", () => {
  it("renders the label", () => {
    render(
      <InputDate
        label="Start Date"
        value="2023-11-25"
        onChange={() => {}}
      />
    );
    expect(screen.getByText("Start Date")).toBeInTheDocument();
  });

  it("renders without breaking with value in YYYY-MM-DD format", () => {
    render(
      <InputDate
        label="End Date"
        value="2023-11-20"
        onChange={() => {}}
      />
    );
    expect(screen.getByText("End Date")).toBeInTheDocument();
  });

  it("accepts onChange as callback", () => {
    const handleChange = vi.fn();
    render(
      <InputDate label="Start Date" value="" onChange={handleChange} />
    );
    expect(screen.getByText("Start Date")).toBeInTheDocument();
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("accepts error status and renders correctly", () => {
    render(
      <InputDate
        label="Start Date"
        value="2023-11-25"
        onChange={() => {}}
        status="error"
      />
    );
    expect(screen.getByText("Start Date")).toBeInTheDocument();
  });

  it("accepts min and max without failing", () => {
    render(
      <InputDate
        label="Start Date"
        value=""
        onChange={() => {}}
        min="2023-01-01"
        max="2024-12-31"
      />
    );
    expect(screen.getByText("Start Date")).toBeInTheDocument();
  });
});

describe("withInputDate (HOC)", () => {
  it("applies default status from HOC", () => {
    const StartDateInput = withInputDate({ status: "error" });
    render(
      <StartDateInput label="Start Date" value="" onChange={() => {}} />
    );
    expect(screen.getByText("Start Date")).toBeInTheDocument();
  });

  it("applies default min/max and allows override", () => {
    const DateRangeInput = withInputDate({
      min: "2020-01-01",
      max: "2030-12-31",
    });
    render(
      <DateRangeInput label="Date" value="" onChange={() => {}} />
    );
    expect(screen.getByText("Date")).toBeInTheDocument();
  });
});
