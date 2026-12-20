import { useEffect, useRef, useState } from "react";
import { RotateCw, Volume2, VolumeX } from "lucide-react";
import { loadYouTubeApi, type YouTubePlayer } from "@/lib/youtubePlayer";
import { usePreferences } from "@/lib/preferences";
import YouTubePoster from "./YouTubePoster";

export default function VideoPreview({ id, title, active, onActivate, index }: {
  id: string; title: string; active: boolean; onActivate: () => void; index: number;
}) {
  const { language } = usePreferences();
  const frame = useRef<HTMLDivElement>(null);
  const player = useRef<YouTubePlayer | null>(null);
  const activeRef = useRef(active);
  activeRef.current = active;
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const english = language === "en-US";

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    if (window.location.protocol === "file:") return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || failed || !frame.current) return;
    let cancelled = false;
    let instance: YouTubePlayer | undefined;
    const timeout = window.setTimeout(() => { if (!cancelled) setFailed(true); }, 18000);
    const host = frame.current;
    const mount = document.createElement("iframe");
    const origin = window.location.origin;
    const params = new URLSearchParams({
      enablejsapi: "1", autoplay: "1", mute: "1", controls: "0", playsinline: "1",
      loop: "1", playlist: id, rel: "0", origin,
    });
    mount.title = title;
    mount.allow = "autoplay; encrypted-media; picture-in-picture";
    mount.referrerPolicy = "strict-origin-when-cross-origin";
    mount.src = `https://www.youtube-nocookie.com/embed/${id}?${params}`;
    host.appendChild(mount);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    void loadYouTubeApi().then((api) => {
      if (cancelled) return;
      instance = new api.Player(mount, {
        videoId: id, host: "https://www.youtube-nocookie.com",
        playerVars: {
          autoplay: 1, controls: 0, playsinline: 1, rel: 0, mute: 1, origin,
        },
        events: {
          onReady: ({ target }) => {
            if (cancelled) return;
            window.clearTimeout(timeout);
            setReady(true);
            player.current = target;
            if (activeRef.current) { target.unMute(); target.setVolume(80); target.playVideo(); }
            else { target.mute(); if (!reduced) target.playVideo(); }
          },
          onStateChange: ({ target, data }) => {
            if (cancelled) return;
            setPlaying(data === 1);
            if (data === 0 && !activeRef.current && !reduced) { target.mute(); target.playVideo(); }
          },
          onError: () => { window.clearTimeout(timeout); if (!cancelled) setFailed(true); },
          onAutoplayBlocked: () => { if (!cancelled) setBlocked(true); },
        },
      });
      player.current = instance;
    }).catch(() => { if (!cancelled) setFailed(true); });
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      instance?.destroy();
      player.current = null;
      host.replaceChildren();
      setPlaying(false);
      setReady(false);
    };
  }, [visible, id, title, failed]);

  useEffect(() => {
    if (active) return;
    player.current?.mute();
  }, [active]);

  const activate = () => {
    setBlocked(false);
    if (failed) setFailed(false);
    if (!active) onActivate();
    player.current?.unMute();
    player.current?.setVolume(80);
    player.current?.playVideo();
  };
  const mute = () => { player.current?.mute(); onActivate(); };

  return (
    <article className={`film-card film-card-${index % 3}`}>
      <div className="film-visual">
        <YouTubePoster key={id} id={id}/>
        <div ref={frame} className={`film-player ${!failed && (playing || active) ? "is-visible" : ""}`}/>
        {window.location.protocol === "file:" ? null : failed ? (
          <button type="button" className="film-overlay-action" onClick={activate} aria-label={english ? "Retry video preview" : "Tentar reproduzir prévia"}>
            <span><RotateCw size={18}/></span>
          </button>
        ) : !active || blocked ? (
          <button type="button" className="film-overlay-action" disabled={!ready} onClick={activate} aria-label={`${english ? "Enable sound for" : "Ativar áudio de"} ${title}`}>
            <span><Volume2 size={17}/> {english ? "Sound on" : "Ativar áudio"}</span>
          </button>
        ) : (
          <button type="button" className="film-mute" onClick={mute} aria-label={english ? "Mute video" : "Silenciar vídeo"}><VolumeX size={18}/></button>
        )}
      </div>
      <div className="film-caption"><span className="film-number">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3></div>
    </article>
  );
}
