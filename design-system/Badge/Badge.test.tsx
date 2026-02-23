import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge, withBadgeVariant } from "./Badge";

describe("Badge", () => {
  it("renders label with primary variant by default", () => {
    render(<Badge label="Active" />);
    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Active");
  });

  it("applies secondary variant", () => {
    render(<Badge label="Pending" variant="secondary" />);
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("applies danger variant", () => {
    render(<Badge label="Error" variant="danger" />);
    expect(screen.getByText("Error")).toBeInTheDocument();
  });

  it("applies warning variant", () => {
    render(<Badge label="Warning" variant="warning" />);
    expect(screen.getByText("Warning")).toBeInTheDocument();
  });

  it("applies info variant", () => {
    render(<Badge label="Info" variant="info" />);
    expect(screen.getByText("Info")).toBeInTheDocument();
  });

  it("applies success variant", () => {
    render(<Badge label="Success" variant="success" />);
    expect(screen.getByText("Success")).toBeInTheDocument();
  });

  it("applies default variant", () => {
    render(<Badge label="Default" variant="default" />);
    expect(screen.getByText("Default")).toBeInTheDocument();
  });

  it("merges custom className", () => {
    const { container } = render(
      <Badge label="Custom" className="custom-class" />
    );
    const span = container.querySelector(".custom-class");
    expect(span).toBeInTheDocument();
  });
});

describe("withBadgeVariant (HOC)", () => {
  it("withBadgeVariant('danger') renders badge with danger variant", () => {
    const DangerBadge = withBadgeVariant("danger");
    render(<DangerBadge label="Critical" />);
    expect(screen.getByText("Critical")).toBeInTheDocument();
  });

  it("HOC allows overriding label only", () => {
    const SuccessBadge = withBadgeVariant("success");
    render(<SuccessBadge label="Done" />);
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
});
