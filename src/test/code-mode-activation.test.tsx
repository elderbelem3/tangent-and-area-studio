import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CodeModeProvider, useCodeMode } from "@/components/CodeMode";

function ActivationFixture() {
  const { enabled, toggle } = useCodeMode();
  return <><button onClick={toggle}>Alternar</button>{enabled && <section className="code-inspector" tabIndex={-1} aria-label="Terminal" />}</>;
}
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
describe("code mode activation visibility", () => {
  it("brings the terminal into view on activation, not on disabling or unrelated updates", () => {
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => { frames.push(callback); return frames.length; });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
    const scroll = vi.fn();
    vi.stubGlobal("HTMLElement", HTMLElement);
    const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollIntoView");
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", { configurable: true, value: scroll });
    try {
      const view = render(<CodeModeProvider><ActivationFixture /></CodeModeProvider>);
      expect(frames).toHaveLength(0);
      fireEvent.click(screen.getByRole("button", { name: "Alternar" }));
      frames[0]?.(0);
      expect(scroll).toHaveBeenCalledWith({ block: "start", behavior: "instant" });
      expect(document.activeElement).toBe(screen.getByRole("region", { name: "Terminal" }));
      view.rerender(<CodeModeProvider><ActivationFixture /></CodeModeProvider>);
      expect(frames).toHaveLength(1);
      fireEvent.click(screen.getByRole("button", { name: "Alternar" }));
      expect(scroll).toHaveBeenCalledTimes(1);
    } finally {
      if (original) Object.defineProperty(HTMLElement.prototype, "scrollIntoView", original);
      else Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
    }
  });
});