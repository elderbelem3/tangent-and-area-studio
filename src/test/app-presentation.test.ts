import { describe, expect, it } from "vitest";
import { APP_SLIDES, movePresentationSlide, presentationSlide } from "@/lib/app-presentation";

describe("presentation navigation", () => {
  it("keeps the seven-slide presentation sequence bounded", () => {
    expect(APP_SLIDES).toHaveLength(7);
    expect(movePresentationSlide(1, -1)).toBe(1);
    expect(movePresentationSlide(6, 1)).toBe(7);
    expect(movePresentationSlide(7, 1)).toBe(7);
  });
  it("restores valid URL coordinates and rejects invalid ones", () => {
    expect(presentationSlide("3")).toBe(3);
    expect(presentationSlide(7)).toBe(7);
    expect(presentationSlide(8)).toBeUndefined();
    expect(presentationSlide(1.5)).toBeUndefined();
    expect(presentationSlide(undefined)).toBeUndefined();
  });
});