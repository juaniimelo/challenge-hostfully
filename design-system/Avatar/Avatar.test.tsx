import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { Avatar } from "./Avatar";

describe("Avatar", () => {
  it("renders without crashing", () => {
    const { container } = render(<Avatar />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("renders a container with user icon", () => {
    const { container } = render(<Avatar />);
    const wrapper = container.querySelector(".rounded-full");
    expect(wrapper).toBeInTheDocument();
  });
});
