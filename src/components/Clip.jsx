import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { readVideo } from "../lib/video";

// A moving picture on the page. It plays silently while its page is open;
// pressing it opens the video with sound.
function Clip({ video, open, playing, caption }) {
  const reducedMotion = useReducedMotion();
  const player = useRef(null);
  const { kind, image } = readVideo(video.url);
  const still = video.image || image;

  useEffect(() => {
    if (!player.current) return;
    if (playing && !reducedMotion) player.current.play().catch(() => {});
    else player.current.pause();
  }, [playing, reducedMotion]);

  return (
    <figure className="clip">
      <button type="button" onClick={() => open(video)} aria-label={`Watch ${video.title}`}>
        {kind === "file" ? (
          <video ref={player} src={video.url} poster={still || undefined} muted loop playsInline preload="none" />
        ) : (
          still && <img src={still} alt="" />
        )}
        <span>Watch</span>
      </button>
      {caption !== false && (
        <figcaption>
          <b>{video.title}</b>
          {video.note && ` ${video.note}`}
        </figcaption>
      )}
    </figure>
  );
}

export default Clip;
