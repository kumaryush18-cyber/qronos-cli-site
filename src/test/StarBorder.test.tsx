import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { StarBorder } from "@/components/ui/StarBorder";

/** jsdom reports every box as 0x0, so the measurement is faked here. */
function withBox(width: number, height: number) {
  const spyWidth = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(width);
  const spyHeight = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(height);
  return () => {
    spyWidth.mockRestore();
    spyHeight.mockRestore();
  };
}

describe("StarBorder", () => {
  it("renders the children whether or not it can measure itself", () => {
    const { getByText } = render(
      <StarBorder>
        <p>inside</p>
      </StarBorder>,
    );
    expect(getByText("inside")).toBeInTheDocument();
  });

  it("draws the light without measuring anything", () => {
    const restore = withBox(320, 200);
    const { container } = render(
      <StarBorder duration={5} width={120}>
        <p>inside</p>
      </StarBorder>,
    );
    restore();

    const wrapper = container.firstElementChild as HTMLElement;
    // The sweep is a rotating cone clipped to the ring, so it needs no path and no
    // size: a card that is not measured yet still shows light.
    expect(wrapper.style.getPropertyValue("--star-duration")).toBe("5");
    expect(wrapper.querySelector(".star-light")).not.toBeNull();
    // The ring is what keeps the cone on the 1px edge; without it the light is a
    // disc painted over the card.
    expect(wrapper.className).toContain("star-border-ring");
  });

  it("says nothing to a screen reader", () => {
    const restore = withBox(100, 100);
    const { container } = render(
      <StarBorder>
        <p>inside</p>
      </StarBorder>,
    );
    restore();
    expect(container.querySelector(".star-light")?.getAttribute("aria-hidden")).toBeTruthy();
  });
});
