import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ConfirmModal } from "./ConfirmModal";

describe("ConfirmModal", () => {
  it("renders title and body when open", () => {
    render(
      <ConfirmModal
        isOpen={true}
        onClose={() => {}}
        title="Confirm action"
        confirmLabel="Confirm"
        onConfirm={() => {}}
      >
        <p>Are you sure?</p>
      </ConfirmModal>
    );
    expect(screen.getByText("Confirm action")).toBeInTheDocument();
    expect(screen.getByText("Are you sure?")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /confirm/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cancel/i })).toBeInTheDocument();
  });

  it("uses custom cancel label when provided", () => {
    render(
      <ConfirmModal
        isOpen={true}
        onClose={() => {}}
        title="Title"
        cancelLabel="No, go back"
        confirmLabel="Yes"
        onConfirm={() => {}}
      >
        <span>Body</span>
      </ConfirmModal>
    );
    expect(screen.getByRole("button", { name: /no, go back/i })).toBeInTheDocument();
  });
});
