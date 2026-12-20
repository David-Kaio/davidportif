import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import VideoPreview from "@/components/VideoPreview";
import { PreferencesProvider } from "@/lib/preferences";

const player = vi.hoisted(() => ({
  mute: vi.fn(), unMute: vi.fn(), playVideo: vi.fn(), pauseVideo: vi.fn(), setVolume: vi.fn(), destroy: vi.fn(),
}));
vi.mock("@/lib/youtubePlayer", () => ({
  loadYouTubeApi: async () => ({
    Player: class {
      constructor(_element: HTMLElement, options: { events: { onReady: (event: { target: typeof player }) => void } }) {
        queueMicrotask(() => options.events.onReady({ target: player }));
        return player;
      }
    },
  }),
}));

afterEach(() => { vi.unstubAllGlobals(); vi.clearAllMocks(); });

describe("video previews", () => {
  it("starts muted and enables sound after a click", async () => {
    vi.stubGlobal("IntersectionObserver", class {
      constructor(private callback: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() { this.callback([{ isIntersecting: true }]); }
      disconnect() {}
    });
    const activate = vi.fn();
    render(<PreferencesProvider><VideoPreview id="abcdefghijk" title="Projeto" index={0} active={false} onActivate={activate}/></PreferencesProvider>);
    await waitFor(() => expect(player.playVideo).toHaveBeenCalled());
    expect(player.mute).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Ativar áudio de Projeto" }));
    expect(activate).toHaveBeenCalled();
    expect(player.unMute).toHaveBeenCalled();
  });
});
