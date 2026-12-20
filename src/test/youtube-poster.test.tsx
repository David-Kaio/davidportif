import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import YouTubePoster from "@/components/YouTubePoster";

describe("YouTube poster", () => {
  it("tries the highest resolution first and falls back when unavailable", () => {
    const { container } = render(<YouTubePoster id="abcdefghijk"/>);
    const image = container.querySelector("img")!;
    expect(image.src).toContain("maxresdefault.jpg");
    fireEvent.error(image);
    expect(image.src).toContain("sddefault.jpg");
    Object.defineProperty(image, "naturalWidth", { value: 120, configurable: true });
    fireEvent.load(image);
    expect(image.src).toContain("hqdefault.jpg");
  });
});
