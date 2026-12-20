import { useEffect, useRef } from "react";
import { usePreferences } from "@/lib/preferences";

export default function InteractionEffects() {
  const { soundEnabled } = usePreferences();
  const audio = useRef<AudioContext | null>(null);
  const lastSound = useRef(0);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${range > 0 ? window.scrollY / range : 0})`;
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-sound]") : null;
      if (!target) return;
      const now = performance.now();
      if (!soundEnabled || now - lastSound.current < 300) return;
      lastSound.current = now;
      try {
        const context = audio.current ?? (audio.current = new AudioContext());
        if (context.state === "suspended") void context.resume().catch(() => {});
        const start = context.currentTime;
        const notes = Math.random() > .5 ? [440, 587] : [523, 659];
        notes.forEach((frequency, index) => {
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          const time = start + index * .045;
          oscillator.type = "sine";
          oscillator.frequency.value = frequency;
          gain.gain.setValueAtTime(0, time);
          gain.gain.linearRampToValueAtTime(.025, time + .012);
          gain.gain.exponentialRampToValueAtTime(.0001, time + .095);
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(time);
          oscillator.stop(time + .1);
        });
      } catch { /* Audio is optional when the browser does not support it. */ }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [soundEnabled]);

  useEffect(() => () => { if (audio.current) void audio.current.close().catch(() => {}); }, []);
  return <div ref={progress} className="reading-progress" aria-hidden="true"/>;
}
