export type YouTubePlayer = {
  mute(): void; unMute(): void; playVideo(): void; pauseVideo(): void;
  setVolume(volume: number): void; destroy(): void;
};
type PlayerEvent = { target: YouTubePlayer; data?: number };
type PlayerOptions = {
  videoId: string;
  host?: string;
  playerVars: Record<string, string | number>;
  events: {
    onReady: (event: PlayerEvent) => void;
    onStateChange: (event: PlayerEvent) => void;
    onError: (event: PlayerEvent) => void;
    onAutoplayBlocked: (event: PlayerEvent) => void;
  };
};
type YouTubeApi = { Player: new (element: HTMLElement, options: PlayerOptions) => YouTubePlayer };
declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let loading: Promise<YouTubeApi> | undefined;
export function loadYouTubeApi(): Promise<YouTubeApi> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      const script = document.createElement("script");
      const fail = () => {
        window.clearTimeout(timer);
        script.remove();
        if (window.onYouTubeIframeAPIReady === onReady) window.onYouTubeIframeAPIReady = previous;
        loading = undefined;
        reject(new Error("YouTube unavailable"));
      };
      const onReady = () => {
        window.clearTimeout(timer);
        previous?.();
        if (window.YT?.Player) resolve(window.YT);
        else fail();
      };
      const timer = window.setTimeout(fail, 14000);
      window.onYouTubeIframeAPIReady = onReady;
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = fail;
      document.head.appendChild(script);
    });
  }
  return loading;
}
