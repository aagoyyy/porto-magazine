import { useRef } from "react";
import { useAnimationFrame, useReducedMotion } from "framer-motion";

const levels = Array.from({ length: 34 }, (_, i) =>
  (0.16 + Math.abs(Math.sin(i * 0.7) * Math.sin(i * 0.23 + 1)) * 0.84).toFixed(2)
);
const pad = (n) => String(Math.floor(n)).padStart(2, "0");

// Bars that fill up as the clip in the viewfinder plays.
export function Meter({ playerRef }) {
  const bars = useRef(null);
  useAnimationFrame(() => {
    const video = playerRef.current;
    if (!video?.duration) return;
    bars.current.style.setProperty("--done", `${(video.currentTime / video.duration) * 100}%`);
  });
  const row = levels.map((level, i) => <i key={i} style={{ "--level": level }} />);
  return (
    <div className="meter" ref={bars} aria-hidden="true">
      <div>{row}</div>
      <div className="is-done">{row}</div>
    </div>
  );
}

// How long the visitor has been looking, as a recording timecode.
export function Timecode() {
  const reducedMotion = useReducedMotion();
  const text = useRef(null);
  useAnimationFrame((now) => {
    const t = now / 1000;
    const frames = reducedMotion ? "" : `:${pad((t % 1) * 25)}`;
    text.current.textContent = `${pad(t / 3600)}:${pad((t / 60) % 60)}:${pad(t % 60)}${frames}`;
  });
  return (
    <span className="timecode" aria-hidden="true">
      <i />
      <span ref={text}>00:00:00:00</span>
    </span>
  );
}
